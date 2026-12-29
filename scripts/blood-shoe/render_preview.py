import bpy
import math
import os
import sys
import mathutils

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
glb_path = argv[0] if len(argv) > 0 else r"D:\Projetos\AI\OpenCode\site-reform-confecciones\site\assets\3d\zapato-ax2-blood.glb"
out_dir = argv[1] if len(argv) > 1 else r"C:\Users\Corujao\AppData\Local\Temp\opencode\shoe_previews"
os.makedirs(out_dir, exist_ok=True)

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0

bpy.ops.import_scene.gltf(filepath=glb_path)

mesh_objs = [o for o in scene.objects if o.type == 'MESH']
print(f"Imported meshes: {len(mesh_objs)}")
for o in mesh_objs:
    nverts = len(o.data.vertices)
    ntris = sum(len(p.vertices) - 2 for p in o.data.polygons)
    dims = tuple(round(d, 4) for d in o.dimensions)
    mats = [m.name if m else "None" for m in o.data.materials]
    print(f"  {o.name}: v={nverts} tris={ntris} dims={dims} mats={mats}")

for im in bpy.data.images:
    if im.size[0] > 0:
        print(f"  Image {im.name}: {tuple(im.size)} packed={bool(im.packed_file)}")

# Studio world
world = bpy.data.worlds.new("StudioWorld")
world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.22, 0.23, 0.25, 1.0)
bg.inputs[1].default_value = 0.45
scene.world = world

def point_at(obj, target):
    direction = mathutils.Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()

def add_area(name, loc, energy, size, color=(1.0, 1.0, 1.0)):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.energy = energy
    ld.size = size
    ld.color = color
    ob = bpy.data.objects.new(name, ld)
    ob.location = loc
    scene.collection.objects.link(ob)
    point_at(ob, (0.0, 0.0, 0.05))
    return ob

add_area("Key", (0.32, -0.28, 0.42), 4.2, 0.32, (1.0, 0.97, 0.93))
add_area("Fill", (-0.38, -0.18, 0.22), 1.8, 0.40, (0.92, 0.96, 1.0))
add_area("Rim", (0.10, 0.36, 0.32), 5.0, 0.28, (1.0, 1.0, 1.0))
add_area("Top", (0.0, 0.0, 0.55), 1.6, 0.40, (1.0, 1.0, 1.0))
add_area("UnderFill", (0.0, -0.2, -0.35), 2.4, 0.40, (1.0, 1.0, 1.0))

cam_data = bpy.data.cameras.new("Cam")
cam_data.lens = 65
cam = bpy.data.objects.new("Cam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam

scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 48
scene.cycles.use_denoising = True
try:
    scene.cycles.denoiser = 'OPENIMAGEDENOISE'
except Exception as e:
    print("Denoiser enum:", e)
scene.render.resolution_x = 700
scene.render.resolution_y = 700
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
try:
    scene.view_settings.view_transform = 'AgX'
    scene.view_settings.look = 'AgX - Medium High Contrast'
except Exception as e:
    print("view look:", e)

views = [
    ("side_lat", (0.52, 0.0, 0.085), (0.0, 0.0, 0.052)),
    ("hero_3q", (0.34, -0.38, 0.24), (0.0, 0.0, 0.052)),
    ("heel_3q", (-0.32, 0.38, 0.24), (0.0, 0.0, 0.055)),
    ("top", (0.001, 0.0, 0.58), (0.0, 0.0, 0.0)),
    ("front", (0.0, -0.52, 0.085), (0.0, 0.0, 0.055)),
    ("bottom", (0.06, -0.04, -0.56), (0.0, 0.0, 0.01)),
]

for name, loc, tgt in views:
    cam.location = loc
    point_at(cam, tgt)
    scene.render.filepath = os.path.join(out_dir, f"{name}.png")
    bpy.ops.render.render(write_still=True)
    print("Rendered", name)

print("ALL_RENDERS_DONE")
