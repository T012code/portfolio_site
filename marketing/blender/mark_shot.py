"""Blender (bpy) render of the Layò mark assembling — mirrors the site's preloader fly-in.
Usage: python3 mark_shot.py <out_dir> [first_frame] [last_frame] [samples]
"""
import math
import sys

import bpy  # noqa: must load before addon_utils
import addon_utils
from mathutils import Euler, Vector

OUT = sys.argv[1]
F0 = int(sys.argv[2]) if len(sys.argv) > 2 else 1
F1 = int(sys.argv[3]) if len(sys.argv) > 3 else 96
SAMPLES = int(sys.argv[4]) if len(sys.argv) > 4 else 32
FPS = 30

addon_utils.enable("io_curve_svg", default_set=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_curve.svg(filepath="mark.svg")

# ── Geometry: extrude + bevel the curves, convert to mesh, split into the three pieces ──
# One object per spline (square, bar, bar), so each piece can fly in on its own.
for o in list(bpy.data.objects):
    n = len(o.data.splines)
    for keep in range(1, n):
        c = o.copy()
        c.data = o.data.copy()
        bpy.context.scene.collection.objects.link(c)
        for i in reversed(range(n)):
            if i != keep:
                c.data.splines.remove(c.data.splines[i])
    for i in reversed(range(1, n)):
        o.data.splines.remove(o.data.splines[i])

pieces = []
for o in list(bpy.data.objects):
    o.data.dimensions = "2D"
    o.data.fill_mode = "BOTH"
    o.data.extrude = 0.0018
    o.data.bevel_depth = 0.00045
    o.data.bevel_resolution = 5
    o.data.resolution_u = 28
    bpy.ops.object.select_all(action="DESELECT")
    o.select_set(True)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")
    bpy.ops.object.mode_set(mode="EDIT")
    bpy.ops.mesh.select_all(action="SELECT")
    bpy.ops.mesh.remove_doubles(threshold=0.000002)
    bpy.ops.mesh.normals_make_consistent(inside=False)
    bpy.ops.object.mode_set(mode="OBJECT")
    pieces.append(o)
bpy.ops.object.select_all(action="SELECT")
print("PIECES", len(pieces))
# Scale so the mark is ~2.85 units wide, stand it up facing the camera (-Y), centre it.
for o in pieces:
    o.scale = (100, 100, 100)
    o.rotation_euler = (math.radians(90), 0, 0)
bpy.context.view_layer.update()
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
bpy.ops.object.origin_set(type="ORIGIN_GEOMETRY", center="BOUNDS")
mins = Vector((min(o.location.x - o.dimensions.x / 2 for o in pieces), 0, min(o.location.z - o.dimensions.z / 2 for o in pieces)))
maxs = Vector((max(o.location.x + o.dimensions.x / 2 for o in pieces), 0, max(o.location.z + o.dimensions.z / 2 for o in pieces)))
centre = (mins + maxs) / 2
for o in pieces:
    o.location -= centre
    o.location.y = 0

# Order like markGeometry: square first (smallest), then the two bars.
pieces.sort(key=lambda o: o.dimensions.x * o.dimensions.z)
square, bars = pieces[0], pieces[1:]
# Higher bar = the right-hand one in the SVG; assign offsets the way the site does.
bars.sort(key=lambda o: -o.location.x)
ordered = [square] + bars

for o in ordered:
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(35))

# ── Materials: lime spark square, cool-white bars, clearcoat like the preloader ──
def mat(name, rgb, rough=0.28):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = 0.1
    b.inputs["Coat Weight"].default_value = 0.8
    b.inputs["Coat Roughness"].default_value = 0.08
    return m

def srgb(h):
    c = [int(h[i : i + 2], 16) / 255 for i in (1, 3, 5)]
    return tuple(x / 12.92 if x <= 0.04045 else ((x + 0.055) / 1.055) ** 2.4 for x in c)

square.data.materials.clear()
square.data.materials.append(mat("Lime", srgb("#C7F25A")))
white = mat("Ink", srgb("#EEF3FF"))
for b in bars:
    b.data.materials.clear()
    b.data.materials.append(white)

# ── Group pivot for the slow turn + float ──
rig = bpy.data.objects.new("Rig", None)
bpy.context.scene.collection.objects.link(rig)
for o in ordered:
    o.parent = rig

# ── Lighting: cobalt world for reflections, soft key + rim strips ──
world = bpy.data.worlds.new("W")
world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (*srgb("#2747C9"), 1)
world.node_tree.nodes["Background"].inputs["Strength"].default_value = 0.9
bpy.context.scene.world = world

def area(name, loc, size, energy, color=(1, 1, 1), shape=("RECTANGLE", 1, 1)):
    l = bpy.data.lights.new(name, "AREA")
    l.energy = energy
    l.color = color
    l.shape = shape[0]
    l.size, l.size_y = shape[1] * size, shape[2] * size
    o = bpy.data.objects.new(name, l)
    o.location = loc
    bpy.context.scene.collection.objects.link(o)
    d = Vector((0, 0, 0)) - Vector(loc)
    o.rotation_euler = d.to_track_quat("-Z", "Y").to_euler()

area("Key", (3, -6, 5), 4, 900, shape=("RECTANGLE", 2.5, 0.8))
area("Fill", (-6, -3, 0.5), 4, 260, color=(0.75, 0.88, 1.0))
area("Rim", (1.5, 5, 3), 3, 700, color=(0.62, 0.82, 1.0))

# ── Camera (matches the site's fov 32, z=9) ──
cam_data = bpy.data.cameras.new("Cam")
cam_data.lens_unit = "FOV"
cam_data.angle = math.radians(30)
cam = bpy.data.objects.new("Cam", cam_data)
cam.location = (0, -11, 0.2)
cam.rotation_euler = (math.radians(90), 0, 0)
bpy.context.scene.collection.objects.link(cam)
bpy.context.scene.camera = cam

# ── Animation: per-frame keys computed the same way as the site (easeOutExpo) ──
def ease_out_expo(t):
    return 1 if t >= 1 else 1 - 2 ** (-10 * max(t, 0))

# three.js offsets (x right, y up, z to camera) → Blender (x, -z, y); scaled 1.6 like the preloader
OFFS = [
    ((2.6, 2.2, 2.5), (0.9, -1.2, 0.6), 0.32),
    ((2.2, -2.4, -1.5), (-0.8, 0.9, -0.5), 0.12),
    ((-2.6, 1.6, -2.0), (0.7, 1.1, 0.4), 0.0),
]
rest = [o.location.copy() for o in ordered]
DUR = 1.5
for f in range(1, 97):
    t = (f - 1) / FPS
    for o, r, (frm, spin, delay) in zip(ordered, rest, OFFS):
        p = ease_out_expo((t - delay) / DUR)
        k = 1 - p
        off = Vector((frm[0], -frm[2], frm[1])) * 1.6
        o.location = r + off * k
        o.rotation_euler = Euler((spin[0] * 2.2 * k, -spin[2] * 2.2 * k, spin[1] * 2.2 * k))
        o.keyframe_insert("location", frame=f)
        o.keyframe_insert("rotation_euler", frame=f)
    turn = ease_out_expo(t / 3.2)
    rig.rotation_euler = (math.radians(6 - 6 * turn), 0, math.radians(-38 + 50 * turn))
    rig.location = (0, 0, math.sin(t * 1.6) * 0.04)
    rig.keyframe_insert("rotation_euler", frame=f)
    rig.keyframe_insert("location", frame=f)

# ── Render settings ──
s = bpy.context.scene
s.render.engine = "CYCLES"
s.cycles.device = "CPU"
s.cycles.samples = SAMPLES
s.cycles.use_denoising = True
s.render.film_transparent = True
s.render.resolution_x = 1200
s.render.resolution_y = 1000
s.render.fps = FPS
s.view_settings.view_transform = "Standard"
s.view_settings.look = "Medium High Contrast"
s.render.motion_blur_shutter = 0.5
s.render.use_motion_blur = True
s.render.image_settings.file_format = "PNG"
s.render.image_settings.color_mode = "RGBA"
s.render.filepath = f"{OUT}/mark_"
s.frame_start, s.frame_end = F0, F1
bpy.ops.render.render(animation=True)
