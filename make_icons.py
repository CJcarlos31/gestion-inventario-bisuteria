"""Genera los iconos PNG de la PWA (sin dependencias). Uso: python make_icons.py"""
import zlib, struct, os

TEAL = (31, 184, 148)
DARK = (22, 140, 112)
WHITE = (255, 255, 255)

GEM = [(0.29, 0.31), (0.71, 0.31), (0.85, 0.47), (0.5, 0.80), (0.15, 0.47)]
FACETS = [((0.15, 0.47), (0.85, 0.47)), ((0.29, 0.31), (0.38, 0.47)), ((0.38, 0.47), (0.5, 0.80)),
          ((0.71, 0.31), (0.62, 0.47)), ((0.62, 0.47), (0.5, 0.80)), ((0.38, 0.47), (0.5, 0.31)),
          ((0.62, 0.47), (0.5, 0.31))]


def inside(px, py, poly):
    c = False
    n = len(poly)
    for i in range(n):
        x1, y1 = poly[i]
        x2, y2 = poly[(i + 1) % n]
        if (y1 > py) != (y2 > py) and px < (x2 - x1) * (py - y1) / (y2 - y1) + x1:
            c = not c
    return c


def dist_seg(px, py, a, b):
    ax, ay = a
    bx, by = b
    dx, dy = bx - ax, by - ay
    t = max(0, min(1, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return ((px - ax - t * dx) ** 2 + (py - ay - t * dy) ** 2) ** 0.5


def rounded(px, py, r):
    # px,py in 0..1 ; esquina redondeada de radio r
    cx = min(max(px, r), 1 - r)
    cy = min(max(py, r), 1 - r)
    return (px - cx) ** 2 + (py - cy) ** 2 <= r * r


def render(size, maskable):
    scale = 0.78 if maskable else 1.0  # zona segura para maskable
    rows = []
    ss = 3
    for y in range(size):
        row = bytearray([0])
        for x in range(size):
            r = g = b = a = 0
            for sy in range(ss):
                for sx in range(ss):
                    u = (x + (sx + .5) / ss) / size
                    v = (y + (sy + .5) / ss) / size
                    if not maskable and not rounded(u, v, 0.22):
                        continue
                    # coordenadas del dibujo, escaladas desde el centro
                    gu = (u - 0.5) / scale + 0.5
                    gv = (v - 0.5) / scale + 0.5
                    col = TEAL
                    if inside(gu, gv, GEM):
                        col = WHITE
                        for s in FACETS:
                            if dist_seg(gu, gv, *s) < 0.011:
                                col = (170, 230, 214)
                                break
                    r += col[0]; g += col[1]; b += col[2]; a += 255
            n = ss * ss
            if a == 0:
                row += bytes([0, 0, 0, 0])
            else:
                cnt = a // 255
                row += bytes([r // cnt, g // cnt, b // cnt, a // n])
        rows.append(bytes(row))
    raw = b''.join(rows)

    def chunk(t, d):
        c = struct.pack('>I', len(d)) + t + d
        return c + struct.pack('>I', zlib.crc32(t + d) & 0xffffffff)

    return (b'\x89PNG\r\n\x1a\n' + chunk(b'IHDR', struct.pack('>IIBBBBB', size, size, 8, 6, 0, 0, 0)) +
            chunk(b'IDAT', zlib.compress(raw, 9)) + chunk(b'IEND', b''))


if __name__ == '__main__':
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'icons')
    os.makedirs(out, exist_ok=True)
    for name, size, mk in (('icon-192.png', 192, False), ('icon-512.png', 512, False), ('maskable-512.png', 512, True)):
        with open(os.path.join(out, name), 'wb') as f:
            f.write(render(size, mk))
        print('ok', name)
