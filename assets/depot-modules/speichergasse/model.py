"""Speichergasse V. Build real solids in a single orthographic scene.
blender -b -P model.py -- OUTPUT_DIRECTORY PIXELS_PER_WE SAMPLES
The right-handed axes of the yard are u, -v, z. v runs towards the viewer.
Dimensions are in WE with heights specified as projected vertical distances.
"""

import json
import math
import random
import sys
from math import atan2, cos, pi, radians, sin, sqrt
from pathlib import Path

import bmesh
import bpy
from mathutils import Vector

dest, scale, samples = sys.argv[sys.argv.index("--") + 1 :]
out = Path(dest)
out.mkdir(parents=True, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene
rand = random.Random(243)
yaw = radians(35)
elev = radians(20)
C, S, K = cos(yaw), sin(yaw), sin(elev)
DOOR = 19.5
STOREY = 28
BASE = 44
bounds = (-280, -320, 560, 560)
footprints = []


def pos(x, y, z):
    return (x, -y / K, z / cos(elev))


def project(u, v, z=0):
    return (round(ox + C * u + S * v, 4), round(oy + K * (C * v - S * u) - z, 4))


def world(u, v, z):
    return pos(*project(u, v), z)


def part(name, x, y, width, depth):
    global ox, oy, group
    ox, oy, group = x, y, name
    footprints.append(
        {
            "name": name,
            "corners": [
                project(a, b)
                for a, b in [(0, 0), (width, 0), (width, -depth), (0, -depth)]
            ],
        }
    )


# Each finish has a low contrast range for joints, edges and adjacent boards.
colors = {
    "ashlar": "c5a584",
    "trim": "eed2ad",
    "basalt": "7c695f",
    "cap": "e4bd91",
    "oak": "7c4224",
    "pale": "c8874e",
    "plank": "b5743a",
    "dark": "4b291b",
    "iron": "383136",
    "glass": "313442",
    "lead": "8b7970",
    "brass": "cd9654",
    "render": "f5ddba",
    "red": "b86043",
    "mortar": "d8a788",
    "inner": "624131",
    "tile": "ad773b",
    "ridge": "e5b16b",
    "roof": "784421",
    "lining": "957156",
    "joint": "856048",
}
mats = []


def channel(a):
    s = a / 255
    return ((s + 0.055) / 1.055) ** 2.4 if s > 0.04045 else s / 12.92


for key, rgb in colors.items():
    for gain in (0.78, 0.9, 1, 1.1, 1.22):
        m = bpy.data.materials.new(key)
        m.use_nodes = True
        nodes = m.node_tree.nodes
        links = m.node_tree.links
        bs = nodes.get("Principled BSDF")
        bs.inputs["Roughness"].default_value = 0.79
        bs.inputs["Specular IOR Level"].default_value = 0.16
        tc = nodes.new("ShaderNodeTexCoord")
        noise = nodes.new("ShaderNodeTexNoise")
        noise.inputs["Scale"].default_value = 0.46
        noise.inputs["Detail"].default_value = 2
        links.new(tc.outputs["Object"], noise.inputs["Vector"])
        # painted material mottling
        ramp = nodes.new("ShaderNodeValToRGB")
        for pt, value in zip(ramp.color_ramp.elements, [0.62, 1.38]):
            pt.color = (
                *[gain * value * channel(int(rgb[i : i + 2], 16)) for i in [0, 2, 4]],
                1,
            )
        links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
        links.new(ramp.outputs["Color"], bs.inputs["Base Color"])
        mats.append(m)


def idx(material, vary=False):
    return list(colors).index(material) * 5 + (rand.randrange(5) if vary else 2)


meshes = {}


def solid(points, faces, m, b=0.26, var=False):
    verts, polys, ids = meshes.setdefault((group, b), ([], [], []))
    i = len(verts)
    verts.extend(world(*p) for p in points)
    polys.extend([[i + j for j in f] for f in faces])
    ids.extend([idx(m, var)] * len(faces))


def prism(poly, vec, m, b=0.26, var=False):
    n = len(poly)
    points = poly + [(x + vec[0], y + vec[1], z + vec[2]) for x, y, z in poly]
    faces = [list(range(n)), list(reversed(range(n, 2 * n)))]
    for i in range(n):
        j = (i + 1) % n
        faces.append([i, n + i, n + j, j])
    solid(points, faces, m, b, var)


def box(x, y, z, w, d, h, m, b=0.26, var=False):
    prism(
        [(x, y, z), (x + w, y, z), (x + w, y + d, z), (x, y + d, z)],
        (0, 0, h),
        m,
        b,
        var,
    )


# Local facade plane. Positive q goes outwards. s runs from left to right.
def face(x=0, y=0, left=False):
    global P, F, R, beam

    def P(s, q, z):
        return (x - q, y + s, z) if left else (x + s, y + q, z)

    def F(s, q, z, w, d, h, m, b=0.26, var=False):
        if left:
            box(x - q - d, y + s, z, d, w, h, m, b, var)
        else:
            box(x + s, y + q, z, w, d, h, m, b, var)

    def R(poly, q, d, m, b=0.26, var=False):
        prism(
            [P(s, q, z) for s, z in poly], (-d, 0, 0) if left else (0, d, 0), m, b, var
        )

    def beam(s, z, t, k, q, d, w, m):
        a = atan2(k - z, t - s)
        dx = -sin(a) * w / 2
        dz = cos(a) * w / 2
        R(
            [(s + dx, z + dz), (t + dx, k + dz), (t - dx, k - dz), (s - dx, z - dz)],
            q,
            d,
            m,
        )


def stone_wall(w, base, h, brick=False):
    F(0, -3, base, w, 2.9, h, "mortar" if brick else "joint")
    count = round(h / (2.65 if brick else 5.3))
    step = h / count
    size = w / round(w / (7 if brick else 11))
    for j in range(count):
        x = 0
        while x < w - 0.1:
            a = min(w - x, size * (0.5 if x == 0 and j % 2 else 1))
            F(
                x,
                -0.25,
                base + j * step,
                a - 0.1,
                0.42,
                step - 0.12,
                "red" if brick else "ashlar",
                0.084 if brick else 0.17,
                True,
            )
            x += a


def pier(s, w, h, top=0):
    F(s - w / 2, -w, top, w, w, h, "joint")
    for j in range(1, math.ceil(h / 5)):
        F(
            s - w / 2 - 0.16,
            -w - 0.22,
            top + j * 5,
            w + 0.32,
            w + 0.44,
            min(4.93, h - j * 5),
            "ashlar",
            0.24,
            True,
        )
    F(s - w / 2 - 1, -w - 1, top, w + 2, w + 2, 4.9, "basalt")
    F(s - w / 2 - 0.72, -w - 0.72, top + 4, w + 1.44, w + 1.44, 2, "cap")
    F(s - w / 2 - 0.9, -w - 0.9, top + h - 3, w + 1.8, w + 1.8, 3, "trim")


def arch(s, z, r, t, q, depth, mat, n=9):
    for j in range(n):
        a = (j + 0.012) * pi / n
        b = (j + 0.988) * pi / n
        k = j == n // 2
        R(
            [
                (s + cos(i) * l, z + sin(i) * l)
                for i, l in [(a, r), (a, r + t + k * 0.4), (b, r + t + k * 0.4), (b, r)]
            ],
            q,
            depth + k * 0.48,
            mat,
            min(t / 9, 0.24),
            True,
        )


def spandrel(s, z, r, top, d, mat):
    for j in range(14):
        a = j * pi / 14
        b = (j + 1) * pi / 14
        R(
            [
                (s + cos(a) * r, z + sin(a) * r),
                (s + cos(b) * r, z + sin(b) * r),
                (s + cos(b) * r, top),
                (s + cos(a) * r, top),
            ],
            -d,
            d,
            mat,
            0,
        )


def opening(s, z, w, h, door=False, shutters=False, frame="trim"):
    r = w / 2
    spring = z + h - r
    curve = [
        (s + r * cos(i * pi / 16), spring + r * sin(i * pi / 16)) for i in range(17)
    ]
    R([(s - r, z), (s + r, z)] + curve, 0.2, 0.55, "dark" if door else "glass", 0.07)
    t = 2.1 if door else 1.65
    for x in [s - r - t, s + r]:
        F(x, 0.12, z, t, 1.65, spring - z, frame, 0.16)
    arch(s, spring, r, t, 0.12, 1.65, frame)
    F(s - r - t - 0.55, 0.08, z - 1.3, w + 2 * t + 1.1, 2.65, 1.36, "cap")
    if door:
        for i in range(6):
            a = s - r + i * w / 6
            b = a + w / 6 - 0.16
            R(
                [
                    (a, z),
                    (b, z),
                    (b, spring + sqrt(max(0, r * r - (b - s) ** 2))),
                    (a, spring + sqrt(max(0, r * r - (a - s) ** 2))),
                ],
                0.75,
                0.48,
                "plank",
                0.12,
                True,
            )
        for k in (z + 4, z + 13):
            F(s - r, 1.25, k, 7.6, 0.62, 1.25, "iron", 0.16)
        F(s + r - 2.5, 1.3, z + 7, 1.65, 0.85, 2.25, "brass")
        F(s - r - t, 0, 0, w + 2 * t, 4, z - 0.15, "ashlar")
    else:
        F(s - 0.4, 0.78, z, 0.8, 0.42, h, "lead", 0.07)
        F(s - r, 0.78, spring - 0.75, w, 0.42, 0.8, "lead", 0.07)
        F(s - r, 0.78, z + 4, w, 0.42, 0.68, "lead", 0.07)
    if shutters:
        for x in [s - r - t - r - 0.3, s + r + t + 0.3]:
            F(x, 0.27, z, r, 1.3, h - 1, "plank", 0.16, True)
            for k in [z + 2, z + h - 4]:
                F(x, 1.55, k, r, 0.5, 0.95, "iron", 0.12)


def arcade(length, bays, h, wide=6, rounded=True):
    step = (length - wide) / bays
    radius = (step - wide) / 2
    z = h - radius - 5 if rounded else h - 5
    for i in range(bays + 1):
        a = wide * 0.5 + step * i
        pier(a, wide, z + 1)
        if i == bays:
            break
        if rounded:
            F(a - wide / 2, -wide, z, wide, wide, h - z, "ashlar")
            F(a + step - wide / 2, -wide, z, wide, wide, h - z, "ashlar")
            spandrel(a + step / 2, z, radius, h, wide, "ashlar")
            arch(a + step / 2, z, radius, wide * 0.48, -0.4, 1.3, "trim")
    F(-0.8, -wide - 0.5, h - 3, length + 1.6, wide + 1.5, 3, "cap")


def panel(w, z, n, brace=True):
    F(0, -3, z, w, 3, STOREY, "render")
    dx = (w - 3) / n
    for j in range(n + 1):
        a = dx * j
        F(a, 0, z, 3, 1.55, STOREY, "oak")
        if j == n:
            break
        if brace:
            beam(a + 2, z + 2, a + dx + 1, z + 9, 0.04, 1.2, 2, "oak")
            beam(a + 2, z + 9, a + dx + 1, z + 2, 0.04, 1.2, 2, "oak")
        opening(a + dx / 2 + 1.5, z + (11 if brace else 7), 9, 12, frame="oak")
    F(0, 0, z + (8 if brace else 4), w, 1.45, 2, "oak")
    F(-1, -0.4, z, w + 2, 2.5, 2.6, "oak")
    F(-1, -0.4, z + STOREY - 2, w + 2, 2.5, 2, "oak")


def roof(w, d, z, rise, along_x=True, over=4):
    # Shingle courses overlap. Each ridge follows one of the common yard axes.
    span, run = (d, w) if along_x else (w, d)

    def T(a, u, k):
        return (a, u - d, k) if along_x else (u, -a, k)

    def slab(a, u, v, z1, z2, l, h, m, b=0.24, var=False):
        prism(
            [T(a, u, z1), T(a + l, u, z1), T(a + l, v, z2), T(a, v, z2)],
            (0, 0, -h),
            m,
            b,
            var,
        )

    peak = z + rise
    for side in (-1, 1):
        reach = span / 2 + over
        end = span / 2 + side * reach
        low = z - over * rise / (span / 2)
        slab(-over, span / 2, end, peak, low, run + 2 * over, 3, "dark")
        courses = round(reach / 5.9)
        count = round((run + 2 * over) / 5.5)
        step = (run + over * 2) / count
        for j in range(courses):
            u, v = j / courses, (j + 1) / courses
            a = -over
            while a < run + over - 0.1:
                size = min(run + over - a, step * (0.5 if a == -over and j % 2 else 1))
                slab(
                    a,
                    span / 2 + side * u * reach,
                    span / 2 + side * v * reach,
                    peak + (low - peak) * u + 0.05,
                    peak + (low - peak) * v + 2.35,
                    size - 0.19,
                    2,
                    "tile",
                    0.51,
                    True,
                )
                a += size
        for a in [-over - 1, run + over - 2]:
            slab(a, span / 2, end, peak + 1.72, low + 1.72, 3, 5, "oak")
            slab(a - 0.3, span / 2, end, peak + 2.7, low + 2.7, 3.6, 1.4, "pale")
        slab(
            -over,
            end - 1.1,
            end + 1.1,
            low + 0.4,
            low + 0.4,
            run + over * 2,
            4.2,
            "oak",
        )
        slab(-over, end - 1.4, end + 1.4, low + 1, low + 1, run + over * 2, 1.4, "pale")
    for j in range(0, run + 2 * over, 7):
        slab(
            j - over,
            span / 2 - 2,
            span / 2 + 2,
            peak + 3.7,
            peak + 3.1,
            min(7, run + over * 2 - j) - 0.12,
            3.8,
            "ridge",
            0.8,
            True,
        )


def timber_peak(w, z, rise):
    R([(0, z), (w, z), (w / 2, z + rise)], -3, 3, "render")
    F(0, 0, z - 1, w, 1.8, 3, "oak")
    F(w / 2 - 1.6, 0, z, 3.2, 1.8, rise, "oak")
    for sign in (-1, 1):
        a = w / 2 + sign * w / 4
        F(a - 1, 0, z, 2, 1.6, rise / 2, "oak")
        beam(a, z, w / 2, z + rise * 0.56, 0.2, 1.25, 2.1, "oak")
        beam(w / 2, z + rise, w / 2 + sign * w / 2, z, 0, 1.65, 3, "oak")


def floor(w, d):
    box(0, -d, 0, w, d, 2, "basalt")
    n = round(w / 7)
    for i in range(n):
        box(w * i / n, -d, 1, w / n - 0.12, d, 1.6, "lining", 0.2, True)


def cornerbands(w, z, h):
    for x in [-0.4, w - 5.8]:
        for i in range(round(h / 5.6)):
            F(x, -0.3, z + 5.6 * i, 6.2, 1.4, 5.48, "ashlar", 0.17, True)


def granary():
    w, d = 126, 122
    part("Kornspeicher", 27, -73, w, d)
    floor(w, d)
    box(5, -d, 1, w - 5, 4, BASE, "inner")
    box(w - 4, -d, 1, 4, d, BASE, "inner")
    box(5, -47, 0, w - 10, 3, BASE, "inner")
    box(1, -d, BASE - 1, w - 1, d - 1, 86, "red")
    for side, length, bays, windows in [(False, w, 4, 5), (True, d, 5, 6)]:
        face(0, -d if side else 0, side)
        arcade(length, bays, BASE)
        stone_wall(length, BASE, 84, True)
        cornerbands(length, BASE, 84)
        for i in range(3):
            z = BASE + STOREY * i
            F(-0.6, -0.2, z, length + 1.2, 2, 2.25, "trim")
            for j in range(windows):
                center = (j + 0.5) * (length - 10) / windows + 5
                if side and j >= 4 and i <= 1:
                    continue
                opening(center, z + 6, 9, 14, shutters=not side)
        F(-1, -1, 128, length + 2, 3, 2, "cap")
    roof(w, d, 130, 54, False, 0)
    face()
    # Solid masonry crow steps, capstones above the pitch.
    for i in range(-5, 6):
        h = 62 - abs(i) * 10.8
        a = w / 2 - 6 + i * 12
        F(a, -4, 129, 12, 4, h, "red")
        for j in range(1, int(h / 3)):
            F(a, 0, 129 + j * 3, 11.98, 0.32, 2.88, "red", 0.11, True)
        F(a - 1, -5, 129 + h, 14, 7, 3.25, "trim", 0.4)
        F(a if i <= 0 else a + 8.8, 0.4, 129 + h - 11, 3.2, 1.45, 11, "cap")
    face(0, 1)
    for a in [37, 89]:
        opening(a, 137, 8.5, 15)
    F(53, 0.5, 130, 20, 2, 24, "dark")
    for i in range(8):
        F(54 + 2.25 * i, 2.5, 131, 2.1, 0.8, 21, "plank", 0.12, True)
    for z in [135, 149]:
        for a in [54, 65]:
            F(a, 3.25, z, 7, 0.6, 1.3, "iron")
    F(50, 1, 129, 26, 6, 2.3, "oak")
    F(60.5, 0, 161, 5, 25, 4, "oak")
    F(58, 0, 165, 10, 26, 1.6, "pale")
    F(61.5, -1, 154, 3, 5, 9, "oak")
    face(64, 0, True)
    beam(2, 154, 15, 162, 0, 2.2, 2.8, "oak")
    face()
    F(60.5, 20, 160, 5, 4.5, 5, "iron")
    F(59, 20, 158, 8, 4, 2.4, "brass")
    F(62.15, 22, 133, 1.7, 1.7, 28, "dark", 0.1)
    for i in range(7):
        a, b = i * pi / 7, (i + 1) * pi / 7
        beam(
            66 - 3 * cos(a),
            133 - 3 * sin(a),
            66 - 3 * cos(b),
            133 - 3 * sin(b),
            21.8,
            1.4,
            1.8,
            "iron",
        )
    face(0, 1)
    opening(63, 172, 6, 10)


def timber():
    w, d = 150, 87
    part("Holzlager", *project(-280, 36), w, d)
    floor(w, d)
    box(0, -d, 1, w, 5, BASE, "inner")
    box(w - 3, -d, 1, 3, d, BASE, "inner")
    box(0, -28, 1, w, 3, BASE, "inner")
    box(1, -d, BASE - 1, w - 1, d - 1, 57, "render")
    face()
    for i in range(6):
        a = (w - 6) * i / 5
        F(a, -7, 4, 6, 7, BASE - 4, "oak")
        F(a - 0.45, -7.2, 8, 6.9, 7.6, 1.6, "iron")
        F(a - 0.45, -7.2, 36, 6.9, 7.6, 2, "pale")
        F(a - 1, -8, 0, 8, 9, 5, "ashlar")
        F(a - 0.5, -7, 5, 7, 8, 2, "cap")
        for sign in (-1, 1):
            if 0 <= i + sign <= 5:
                beam(a + 3, 33, a + sign * 10 + 3, 43, -5, 4.5, 3.1, "oak")
    for z in [14, 26]:
        F(1, -26, z, w - 2, 20, 2.1, "pale")
    F(-1, -8, 40, w + 2, 9, 4, "oak")
    face(0, -d, True)
    stone_wall(d, 0, BASE)
    cornerbands(d, 0, BASE)
    F(0, 0, 32, d, 1, 2.1, "cap")
    opening(d * 0.5, 2, 13, DOOR, True)
    for s in (22, d - 22):
        opening(s, 12, 9, 14)
    for side, length in [(False, w), (True, d)]:
        face(0, -d if side else 0, side)
        for i in range(2):
            panel(length, BASE + i * STOREY, 6 if not side else 4, i == 0)
        for j in range(1, round(length / 12)):
            F(12 * j, -1, BASE - 5, 2.8, 3, 5, "pale")
        F(-1, 0, BASE + 2, length + 2, 2.8, 1.35, "pale")
        F(-1, -0.5, BASE + 26, length + 2, 3.7, 2.8, "oak")
    timber_peak(d, 100, 38)
    for a in [32, 75, 118]:
        box(a - 11, -25, 108, 22, 17, 14, "render")
        face(a - 11, -7)
        opening(11, 110, 7, 10, frame="oak")
        timber_peak(22, 122, 9)
        for k in [0, 22]:
            beam(11, 131, k, 122, -28, 30, 3, "tile")
            for i in [3, 6, 9]:
                offset = i if k == 0 else -i
                F(
                    11 + offset - 0.35,
                    -21,
                    131 - i * 0.82 + 0.65,
                    0.7,
                    23,
                    0.82,
                    "ridge",
                    0.16,
                )
            beam(11, 131, k, 122, 2, 1.8, 3, "pale")
    roof(w, d, 100, 38)


def bridge(x, y):
    part("Durchfahrt", x, y, 130, 36)
    face()
    # Broad segmental arch under an enclosed upper gallery.
    for a in [5, 125]:
        pier(a, 10, 19)
    for i in range(24):
        a, b = pi * i / 24, pi * (i + 1) / 24

        def arc(t, r):
            return (65 + r * cos(t), 16 + (r - 33) * sin(t))

        R(
            [arc(a, 55), arc(b, 55), (arc(b, 55)[0], 44), (arc(a, 55)[0], 44)],
            -36,
            36,
            "ashlar",
            0,
        )
        R(
            [arc(a, 55), arc(b, 55), arc(b, 60), arc(a, 60)],
            -0.1,
            1.4,
            "trim",
            0.16,
            True,
        )
    for a in [0, 120]:
        F(a, -36, 0, 10, 26, 44, "ashlar")
        F(a, -10, 18, 10, 10, 26, "ashlar")
    F(0, -36, 42, 130, 35, 30, "render")
    F(-0.5, -2, 41, 131, 5, 3, "oak")
    F(-0.5, 0, 43.5, 131, 3.8, 1.4, "pale")
    F(61, 1.3, 37.5, 8, 1.8, 6, "cap")
    panel(130, 44, 5, False)
    roof(130, 36, 72, 16, True, 2)


def side_store(east):
    w, d = (170, 78) if east else (174, 83)
    x, y = (96, 24) if east else (-69, 136)
    part("Steinlager" if east else "Eisenmagazin", x, y, w, d)
    floor(w, d)
    h = 40 if east else 38
    box(0, -d, 1, w, 4, h, "inner")
    box(w - 5, -d, 1, 5, d, h, "ashlar")
    box(1, -32, 1, w, 3, h, "inner")
    if not east:
        box(1, -32, 1, 40, 31, h - 1, "joint")
    face(0, -d, True)
    stone_wall(d, 0, h)
    cornerbands(d, 0, h - 2)
    if east:
        opening(d * 0.55, 2, 13, DOOR, True)
        for a in [16, 63]:
            opening(a, 10, 7, 13)
    else:
        for a in [18, 41, 64]:
            opening(a, 8, 9, 14)
    timber_peak(d, h, 31)
    if east:
        face()
        arcade(w, 4, h, 8, False)
        for i in range(5):
            F(i * 40.5 - 0.6, -9, 6.6, 9.2, 10, 1.9, "cap")
            F(i * 40.5 - 0.8, -9, 27, 9.6, 10.5, 2, "cap")
        F(0, -6, h - 6, w, 7, 4, "ashlar")
        for i in range(15):
            F(i * 11.3, -1, h - 8, 3, 3, 5, "oak")
    else:
        face()
        stone_wall(41, 0, h)
        opening(21, 2, 13, DOOR, True)
        face(41, 0)
        arcade(w - 41, 3, h, 8)
        for i in range(4):
            x = 4 + i * (w - 49) / 3
            F(x - 4.3, 0.14, 10, 8.6, 1.2, 1.9, "iron")
            F(x - 1, 0.34, 9, 2, 1.5, 4.4, "iron")
            for k in range(12):
                a, b = k * pi / 6, (k + 1) * pi / 6
                beam(
                    x + 2.35 * cos(a),
                    8.3 + 2.35 * sin(a),
                    x + 2.35 * cos(b),
                    8.3 + 2.35 * sin(b),
                    2,
                    1.6,
                    1.25,
                    "iron",
                )
    roof(w, d, h + 1, 31)
    if east:
        for x in [43, 127]:
            box(x - 11, -23, h + 8, 22, 16, 14, "render")
            face(x - 11, -6)
            opening(11, h + 10, 7, 10, frame="oak")
            timber_peak(22, h + 22, 9)
            # Slate cheeks and miniature pitched caps.
            for a in [0, 22]:
                beam(11, h + 31, a, h + 22, -25, 27, 3, "tile")
                for i in [3, 6, 9]:
                    offset = i if a == 0 else -i
                    F(
                        11 + offset - 0.35,
                        -20,
                        h + 31 - i * 0.82 + 0.65,
                        0.7,
                        22,
                        0.82,
                        "ridge",
                        0.16,
                    )
                beam(11, h + 31, a, h + 22, 2, 1.8, 3, "pale")


granary()
link = project(-130, 0)
timber()
bridge(*link)
side_store(True)
side_store(False)
for (name, bevel), (verts, faces, ids) in meshes.items():
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    for m in mats:
        me.materials.append(m)
    me.polygons.foreach_set("material_index", ids)
    bm = bmesh.new()
    bm.from_mesh(me)
    bmesh.ops.recalc_face_normals(bm, faces=list(bm.faces))
    bm.to_mesh(me)
    bm.free()
    ob = bpy.data.objects.new(name, me)
    sc.collection.objects.link(ob)
    if bevel:
        mod = ob.modifiers.new("Edges", "BEVEL")
        mod.width = bevel
        mod.segments = 1
        mod.use_clamp_overlap = False
        mod.limit_method = "ANGLE"
cam = bpy.data.cameras.new("Orthographic")
obj = bpy.data.objects.new("Camera", cam)
sc.collection.objects.link(obj)
sc.camera = obj
cam.type = "ORTHO"
cam.ortho_scale = bounds[2]
cam.clip_end = 4000
obj.location = (0, -1500 * cos(elev), 1500 * K + 40 / cos(elev))
obj.rotation_euler = (pi / 2 - elev, 0, 0)
sc.world = bpy.data.worlds.new("Fill")
sc.world.use_nodes = True
worldbg = sc.world.node_tree.nodes.get("Background")
worldbg.inputs["Color"].default_value = (0.85, 0.88, 1, 1)
worldbg.inputs["Strength"].default_value = 1.1
light = bpy.data.lights.new("Sun", "SUN")
light.energy = 2.35
light.angle = 0.17
light.color = (1, 0.88, 0.76)
sun = bpy.data.objects.new("Sun", light)
sun.rotation_euler = Vector((-1, 0.38, -1.15)).to_track_quat("-Z", "Y").to_euler()
sc.collection.objects.link(sun)
sc.render.engine = "CYCLES"
sc.cycles.samples = int(samples)
sc.cycles.use_denoising = False
sc.cycles.max_bounces = 2
sc.render.film_transparent = True
sc.render.image_settings.file_format = "PNG"
sc.render.image_settings.color_mode = "RGBA"
sc.render.resolution_x = sc.render.resolution_y = int(bounds[2] * float(scale))
sc.render.resolution_percentage = 100
sc.view_settings.view_transform = "Standard"
sc.view_settings.look = "Medium High Contrast"
sc.view_settings.exposure = -0.56
sc.render.filepath = str(out / "speichergasse.png")
(out / "construction.json").write_text(
    json.dumps(
        {
            "bounds": bounds,
            "pads": footprints,
            "door": DOOR,
            "storey": STOREY,
            "slope": [-S * K / C, C * K / S],
            "elevation": 20,
            "yaw": 35,
        },
        indent=2,
    )
    + "\n"
)
bpy.ops.render.render(write_still=True)
