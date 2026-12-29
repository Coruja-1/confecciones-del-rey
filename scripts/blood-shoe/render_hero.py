import bpy
import os
import sys
import mathutils

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
glb_path = argv[0]
out_png = argv[1]

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = 'METRIC'
scene.unit_settings.scale_length = 1.0

bpy.ops.import_scene.gltf(filepath=glb_path)

world = bpy.data.worlds.new("StudioHeroWorld")
world.use_nodes = True
bg = next(n for n in world.node_tree.nodes if n.type == "BACKGROUND")
bg.inputs[0].default_value = (0.55, 0.57, 0.60, 1.0)
bg.inputs[1].default_value = 0.55
scene.world = world

# Matte studio floor for contact shadow (glTF imported toe points -Y in Blender; floor at Z=0)
bpy.ops.mesh.primitive_plane_add(size=40.0, location=(0.0, 0.0, -0.0002))
floor = bpy.context.active_object
floor.name = "StudioFloor"
mat = bpy.data.materials.new("FloorMat")
mat.use_nodes = True
bsdf = next(n for n in mat.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
bsdf.inputs["Base Color"].default_value = (0.24, 0.25, 0.27, 1.0)
bsdf.inputs["Roughness"].default_value = 0.85
floor.data.materials.append(mat)

def point_at(obj, target):
    direction = mathutils.Vector(target) - obj.location
    obj.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()

def add_area(name, loc, energy, size, target=(0.0, 0.0, 0.05)):
    ld = bpy.data.lights.new(name, 'AREA')
    ld.energy = energy
    ld.size = size
    ob = bpy.data.objects.new(name, ld)
    ob.location = loc
    scene.collection.objects.link(ob)
    point_at(ob, target)
    return ob

add_area("Key", (0.32, -0.30, 0.42), 4.8, 0.32)
add_area("Fill", (-0.36, -0.18, 0.24), 2.2, 0.40)
add_area("Rim", (0.08, 0.36, 0.34), 5.5, 0.26)

cam_data = bpy.data.cameras.new("HeroCam")
cam_data.lens = 62
cam = bpy.data.objects.new("HeroCam", cam_data)
scene.collection.objects.link(cam)
scene.camera = cam
cam.location = (0.34, -0.36, 0.235)
point_at(cam, (0.0, -0.004, 0.052))

scene.render.engine = 'CYCLES'
scene.cycles.device = 'CPU'
scene.cycles.samples = 96
scene.cycles.use_denoising = True
try:
    scene.cycles.denoiser = 'OPENIMAGEDENOISE'
except Exception:
    pass
scene.render.resolution_x = 1200
scene.render.resolution_y = 1200
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = 'PNG'
scene.view_settings.view_transform = 'AgX'
try:
    scene.view_settings.look = 'AgX - Medium High Contrast'
except Exception:
    pass
scene.render.filepath = out_png
bpy.ops.render.render(write_still=True)
print("HERO_SAVED", out_png)
