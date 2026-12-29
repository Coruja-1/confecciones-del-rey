import bpy
import math

def get_or_create_collection(name, parent=None):
    if name in bpy.data.collections:
        return bpy.data.collections[name]
    col = bpy.data.collections.new(name)
    if parent is None:
        bpy.context.scene.collection.children.link(col)
    else:
        parent.children.link(col)
    return col

def create_mesh_object(name, collection, location=(0, 0, 0)):
    mesh = bpy.data.meshes.new(f"{name}_Mesh")
    obj = bpy.data.objects.new(name, mesh)
    obj.location = location
    collection.objects.link(obj)
    return obj

def build_upper_material():
    mat_name = "Mat_Upper_Knit_PBR"
    if mat_name in bpy.data.materials:
        return bpy.data.materials[mat_name]

    mat = bpy.data.materials.new(mat_name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    tex_coord = nt.nodes.new("ShaderNodeTexCoord")

    # Knit procedural micro-pattern
    mapping_knit = nt.nodes.new("ShaderNodeMapping")
    mapping_knit.inputs["Scale"].default_value = (120.0, 120.0, 120.0)

    wave_knit = nt.nodes.new("ShaderNodeTexWave")
    wave_knit.wave_type = 'BANDS'
    wave_knit.bands_direction = 'DIAGONAL'
    wave_knit.inputs["Scale"].default_value = 8.0
    wave_knit.inputs["Distortion"].default_value = 1.5

    # Base color (dark charcoal/black) + subtle graphic slot
    mix_color = nt.nodes.new("ShaderNodeMix")
    mix_color.data_type = 'RGBA'
    mix_color.inputs["A"].default_value = (0.025, 0.028, 0.032, 1.0)
    mix_color.inputs["B"].default_value = (0.55, 0.58, 0.62, 1.0)
    mix_color.inputs["Factor"].default_value = 0.0  # Ligar máscara UV do gráfico "X"

    # Roughness variation
    map_rough = nt.nodes.new("ShaderNodeMapRange")
    map_rough.inputs["To Min"].default_value = 0.72
    map_rough.inputs["To Max"].default_value = 0.92

    # Bump for knit
    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.22
    bump.inputs["Distance"].default_value = 0.002

    nt.links.new(tex_coord.outputs["UV"], mapping_knit.inputs["Vector"])
    nt.links.new(mapping_knit.outputs["Vector"], wave_knit.inputs["Vector"])
    nt.links.new(wave_knit.outputs["Fac"], map_rough.inputs["Value"])
    nt.links.new(wave_knit.outputs["Fac"], bump.inputs["Height"])

    nt.links.new(mix_color.outputs["Result"], bsdf.inputs["Base Color"])
    nt.links.new(map_rough.outputs["Result"], bsdf.inputs["Roughness"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    # Frame para lembrar onde plugar as imagens externas
    frame = nt.nodes.new("NodeFrame")
    frame.label = "Plug UV Graphic Masks (image_3bd3a5)"
    mix_color.parent = frame

    return mat

def build_midsole_diamond_material():
    mat_name = "Mat_Midsole_Diamond_PBR"
    if mat_name in bpy.data.materials:
        return bpy.data.materials[mat_name]

    mat = bpy.data.materials.new(mat_name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.03, 0.032, 0.036, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.62

    tex_coord = nt.nodes.new("ShaderNodeTexCoord")
    mapping = nt.nodes.new("ShaderNodeMapping")
    mapping.inputs["Rotation"].default_value = (0.0, math.radians(45.0), 0.0)
    mapping.inputs["Scale"].default_value = (45.0, 45.0, 45.0)

    brick = nt.nodes.new("ShaderNodeTexBrick")
    brick.offset = 0.5
    brick.inputs["Scale"].default_value = 2.0
    brick.inputs["Mortar Size"].default_value = 0.08

    bump = nt.nodes.new("ShaderNodeBump")
    bump.inputs["Strength"].default_value = 0.45
    bump.inputs["Distance"].default_value = 0.004

    nt.links.new(tex_coord.outputs["Object"], mapping.inputs["Vector"])
    nt.links.new(mapping.outputs["Vector"], brick.inputs["Vector"])
    nt.links.new(brick.outputs["Fac"], bump.inputs["Height"])
    nt.links.new(bump.outputs["Normal"], bsdf.inputs["Normal"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    return mat

def build_outsole_material():
    mat_name = "Mat_Outsole_Rubber_PBR"
    if mat_name in bpy.data.materials:
        return bpy.data.materials[mat_name]

    mat = bpy.data.materials.new(mat_name)
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()

    out = nt.nodes.new("ShaderNodeOutputMaterial")
    bsdf = nt.nodes.new("ShaderNodeBsdfPrincipled")
    bsdf.inputs["Base Color"].default_value = (0.14, 0.145, 0.155, 1.0)
    bsdf.inputs["Roughness"].default_value = 0.78

    geom = nt.nodes.new("ShaderNodeNewGeometry")
    ao = nt.nodes.new("ShaderNodeAmbientOcclusion")
    ao.inputs["Distance"].default_value = 0.02

    mix_ao = nt.nodes.new("ShaderNodeMix")
    mix_ao.data_type = 'RGBA'
    mix_ao.blend_type = 'MULTIPLY'
    mix_ao.inputs["Factor"].default_value = 0.5
    mix_ao.inputs["A"].default_value = (0.14, 0.145, 0.155, 1.0)

    nt.links.new(ao.outputs["Color"], mix_ao.inputs["B"])
    nt.links.new(mix_ao.outputs["Result"], bsdf.inputs["Base Color"])
    nt.links.new(bsdf.outputs["BSDF"], out.inputs["Surface"])

    return mat

def main():
    bpy.context.scene.unit_settings.system = 'METRIC'
    bpy.context.scene.unit_settings.scale_length = 1.0

    master = get_or_create_collection("Shoe_Master")
    col_upper = get_or_create_collection("01_Upper_Mesh", master)
    col_sole = get_or_create_collection("02_Sole_Unit", master)
    col_hw = get_or_create_collection("03_Hardware_Laces", master)

    upper_parts = ["Upper_Knit", "Toe_Cap", "Heel_Counter", "Collar_Lining", "Tongue", "Pull_Tab"]
    sole_parts = ["Midsole", "Outsole_Tread", "Foxing_Rim"]
    hw_parts = ["Eyelets", "Laces_Curve", "Lace_Tips"]

    mat_upper = build_upper_material()
    mat_midsole = build_midsole_diamond_material()
    mat_outsole = build_outsole_material()

    for name in upper_parts:
        obj = create_mesh_object(name, col_upper)
        obj.data.materials.append(mat_upper)

    for name in sole_parts:
        obj = create_mesh_object(name, col_sole)
        obj.data.materials.append(mat_outsole if "Outsole" in name else mat_midsole)

    for name in hw_parts:
        create_mesh_object(name, col_hw)

    print("Shoe_Master scene structure and PBR materials initialized.")

if __name__ == "__main__":
    main()