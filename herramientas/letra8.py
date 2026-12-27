# «Quinteto 8»: la letra de 8 bits del estilo Arcade, dibujada a mano para Quinteto en cuadros de 8 por 8. Uso: python herramientas/letra8.py (escribe letras/quinteto-8.woff)
import struct, zlib
G = {}
def g(s):
    for l in s.strip().splitlines():
        c, *h = l.split(); w = 7
        if h[0][0] == 'w': w = int(h[0][1]); h = h[1:]
        G[c] = (w, {i: int(x, 16) for i, x in enumerate(h)})
g('''
A 38 6C C6 C6 FE C6 C6
B FC C6 C6 FC C6 C6 FC
C 3C 66 C0 C0 C0 66 3C
D F8 CC C6 C6 C6 CC F8
E FE C0 C0 FC C0 C0 FE
F FE C0 C0 FC C0 C0 C0
G 3E 60 C0 CE C6 66 3E
H C6 C6 C6 FE C6 C6 C6
I w6 FC 30 30 30 30 30 FC
J 1E 06 06 06 C6 C6 7C
K C6 CC D8 F0 F8 DC CE
L w6 C0 C0 C0 C0 C0 C0 FC
M C6 EE FE FE D6 C6 C6
N C6 E6 F6 FE DE CE C6
O 7C C6 C6 C6 C6 C6 7C
P FC C6 C6 C6 FC C0 C0
Q 7C C6 C6 C6 DE CC 7A
R FC C6 C6 CE F8 DC CE
S 78 CC C0 7C 06 C6 7C
T w6 FC 30 30 30 30 30 30
U C6 C6 C6 C6 C6 C6 7C
V C6 C6 C6 EE 7C 38 10
W C6 C6 D6 FE FE EE C6
X C6 EE 7C 38 7C EE C6
Y w6 CC CC CC 78 30 30 30
Z FE 0E 1C 38 70 E0 FE
0 7C C6 CE D6 E6 C6 7C
1 w6 30 70 30 30 30 30 FC
2 7C C6 0E 3C 78 E0 FE
3 7E 0C 18 3C 06 C6 7C
4 1C 3C 6C CC FE 0C 0C
5 FC C0 FC 06 06 C6 7C
6 3C 60 C0 FC C6 C6 7C
7 FE C6 0C 18 30 30 30
8 7C C6 C6 7C C6 C6 7C
9 7C C6 C6 7E 06 0C 78
. w2 00 00 00 00 00 C0 C0
, w3 00 00 00 00 00 60 60 C0
: w2 00 C0 C0 00 C0 C0 00
; w3 00 60 60 00 60 60 C0
! w3 60 60 60 60 60 00 60
? 7C C6 06 1C 30 00 30
+ w6 00 30 30 FC 30 30 00
- w5 00 00 00 F8 00 00 00
/ 06 0C 18 30 60 C0 80
( w4 30 60 C0 C0 C0 60 30
) w4 C0 60 30 30 30 60 C0
% 62 A4 C8 10 26 4A 8C
' w2 C0 C0 80
" w5 D8 D8 90
= w6 00 00 FC 00 FC 00 00
* 00 6C 38 FE 38 6C 00
# 6C 6C FE 6C FE 6C 6C
& 78 CC 78 76 DC CC 76
_ 00 00 00 00 00 00 FE
< w5 18 30 60 C0 60 30 18
> w5 C0 60 30 18 30 60 C0
[ w4 F0 C0 C0 C0 C0 C0 F0
] w4 F0 30 30 30 30 30 F0
| w2 C0 C0 C0 C0 C0 C0 C0
× w6 00 CC 78 30 78 CC 00
· w2 00 00 00 C0 C0 00 00
… 00 00 00 00 00 DA DA
« 00 36 6C D8 6C 36 00
» 00 D8 6C 36 6C D8 00
° w4 60 90 90 60
→ 00 18 0C FE 0C 18 00
← 00 30 60 FE 60 30 00
''')
G['−'] = G['–'] = G['-']; G['—'] = (7, {3: 0xFE}); G['’'] = G['‘'] = G["'"]; G['“'] = G['”'] = G['"']
w, r = G['!']; G['¡'] = (w, {i: r[6 - i] for i in range(7)}); w, r = G['?']; G['¿'] = (w, {i: int(f'{r[6 - i]:08b}'[6::-1] + '0', 2) for i in range(7)})
AC = {'agudo': {-3: 0x0C, -2: 0x18}, 'grave': {-3: 0x60, -2: 0x30}, 'tilde': {-3: 0x76, -2: 0xDC}, 'dos': {-3: 0x6C, -2: 0x6C}, 'techo': {-3: 0x38, -2: 0x6C}}
for a, t in (('agudo', 'AÁEÉIÍOÓUÚYÝ'), ('grave', 'AÀEÈIÌOÒUÙ'), ('tilde', 'NÑAÃOÕ'), ('dos', 'UÜAÄOÖEËIÏ'), ('techo', 'AÂEÊIÎOÔUÛ')):
    for b, c in zip(t[::2], t[1::2]): w, r = G[b]; s = 1 if w == 6 else 0; G[c] = (w, {**r, **{k: v << s & 0xFF for k, v in AC[a].items()}})
w, r = G['C']; G['Ç'] = (w, {**r, 7: 0x18, 8: 0x30})
U = 128  # un cuadro
def contornos(r):
    P = {(x, -y) for y, b in r.items() for x in range(8) if b >> (7 - x) & 1}; E = {}
    for x, y in P:  # y es el borde de arriba, el relleno queda a la derecha
        for n, a, b in (((x, y + 1), (x, y), (x + 1, y)), ((x + 1, y), (x + 1, y), (x + 1, y - 1)), ((x, y - 1), (x + 1, y - 1), (x, y - 1)), ((x - 1, y), (x, y - 1), (x, y))):
            if n not in P: E.setdefault(a, []).append(b)
    C = []
    while E:
        i = p = next(iter(E)); d = None; c = []
        while True:
            l = E[p]; q = l[0] if len(l) == 1 or d is None else min(l, key=lambda q: 0 if (q[0] - p[0], q[1] - p[1]) == (d[1], -d[0]) else 1); l.remove(q)
            if not l: del E[p]
            n = (q[0] - p[0], q[1] - p[1])
            if n != d: c.append(p)
            d = n; p = q
            if p == i: break
        C.append(c)
    return C
def glifo(r):
    C = contornos(r)
    if not C: return b''
    T = [(x * U, (y + 6) * U + U) for c in C for x, y in c]; X, Y = [p[0] for p in T], [p[1] for p in T]; n = -1; F = []
    for c in C: n += len(c); F.append(n)
    d = lambda l: [b - a for a, b in zip([0] + l, l)]
    s = struct.pack('>5h', len(C), min(X), min(Y), max(X), max(Y)) + struct.pack(f'>{len(F)}H', *F) + b'\0\0' + b'\1' * len(T) + struct.pack(f'>{len(X)}h', *d(X)) + struct.pack(f'>{len(Y)}h', *d(Y)); return s + b'\0' * (-len(s) % 4)
M = {ord(c): c for c in G}; M |= {ord(c.lower()): c for c in G if len(c.lower()) == 1 and ord(c.lower()) not in M}; N = [None, ' '] + list(G); I = {c: i for i, c in enumerate(N)}
datos = [glifo({0: 0xFE, 1: 0x82, 2: 0x82, 3: 0x82, 4: 0x82, 5: 0x82, 6: 0xFE}), b''] + [glifo(G[c][1]) for c in G]; ancho = [8, 5] + [G[c][0] + 1 for c in G]
loca = [0]
for b in datos: loca.append(loca[-1] + len(b))
cm = sorted([(32, 1), (160, 1)] + [(k, I[c]) for k, c in M.items()]); seg = [(k, k, (i - k) & 0xFFFF) for k, i in cm] + [(0xFFFF, 0xFFFF, 1)]; sc = len(seg); lg = sc.bit_length() - 1
sub = struct.pack('>4H', sc * 2, 2 << lg, lg, sc * 2 - (2 << lg)) + b''.join(struct.pack('>H', s[1]) for s in seg) + b'\0\0' + b''.join(struct.pack('>H', s[0]) for s in seg) + b''.join(struct.pack('>H', s[2]) for s in seg) + b'\0\0' * sc
cmap = struct.pack('>2H2HI', 0, 1, 3, 1, 12) + struct.pack('>3H', 4, len(sub) + 6, 0) + sub
nom = [(1, 'Quinteto 8'), (2, 'Regular'), (3, 'Quinteto 8 1.0'), (4, 'Quinteto 8'), (5, 'Version 1.0'), (6, 'Quinteto8-Regular')]; tx = b''; reg = b''
for k, v in nom: b = v.encode('utf-16-be'); reg += struct.pack('>6H', 3, 1, 0x409, k, len(b), len(tx)); tx += b
AS, DE, n = 10 * U, 3 * U, len(N)
puntos = [struct.unpack('>h', b[:2])[0] if b else 0 for b in datos]; mp = max(struct.unpack('>H', b[8 + 2 * c:10 + 2 * c])[0] + 1 for b, c in zip(datos, puntos) if b)
tab = {b'OS/2': struct.pack('>HhHHH11h10s4I4s3H3h2H2I2h3H', 4, 7 * U, 400, 5, 0, 650, 600, 0, 75, 650, 600, 0, 350, 50, 400, 0, b'\0' * 10, 3, 0, 0, 0, b'QNTO', 0x40, 32, 0xFFFF & max(M), AS, -DE, 0, AS, DE, 1, 0, 7 * U, 7 * U, 0, 32, 1),
 b'cmap': cmap, b'glyf': b''.join(datos), b'head': struct.pack('>4I2H2q4h2H3h', 0x10000, 0x10000, 0, 0x5F0F3CF5, 11, 8 * U, 3870000000, 3870000000, 0, -2 * U, 8 * U, 10 * U, 0, 8, 2, 1, 0),
 b'hhea': struct.pack('>I3hH11hH', 0x10000, AS, -DE, 0, 8 * U, 0, 0, 8 * U, 1, 0, 0, 0, 0, 0, 0, 0, n), b'hmtx': b''.join(struct.pack('>Hh', w * U, 0) for w in ancho), b'loca': struct.pack(f'>{len(loca)}I', *loca),
 b'maxp': struct.pack('>I14H', 0x10000, n, mp, max(puntos), 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0), b'name': struct.pack('>3H', 0, len(nom), 6 + len(reg)) + reg + tx, b'post': struct.pack('>IIhhIIIII', 0x30000, 0, 0, 0, 0, 0, 0, 0, 0)}
rel = lambda b: b + b'\0' * (-len(b) % 4); suma = lambda b: sum(struct.unpack(f'>{len(rel(b)) // 4}I', rel(b))) & 0xFFFFFFFF
k = len(tab); lg = k.bit_length() - 1; cab = struct.pack('>I4H', 0x10000, k, 16 << lg, lg, k * 16 - (16 << lg)); off = 12 + 16 * k; dr = b''
for t in sorted(tab): dr += struct.pack('>4s3I', t, suma(tab[t]), off, len(tab[t])); off += len(rel(tab[t]))
aj = (0xB1B0AFBA - suma(cab + dr + b''.join(rel(tab[t]) for t in sorted(tab)))) & 0xFFFFFFFF; h = tab[b'head']; ch = suma(h); tab[b'head'] = h[:8] + struct.pack('>I', aj) + h[12:]
off = 44 + 20 * k; dw = b''; cu = b''
for t in sorted(tab):
    b = tab[t]; z = zlib.compress(b, 9); z = z if len(z) < len(b) else b; dw += struct.pack('>4s4I', t, off, len(z), len(b), ch if t == b'head' else suma(b)); cu += rel(z); off += len(rel(z))
open('letras/quinteto-8.woff', 'wb').write(struct.pack('>4sIIHHIHHIIIII', b'wOFF', 0x10000, off, k, 0, 12 + 16 * k + sum(len(rel(b)) for b in tab.values()), 1, 0, 0, 0, 0, 0, 0) + dw + cu); print(n, 'signos,', off, 'bytes')
