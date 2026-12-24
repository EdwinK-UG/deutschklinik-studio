"""Refine Liv's fitted VRM, before or after vrm_pack. Takes the fitted model, never the VRoid source.

    python3 tools/liv3d/liv_detail.py fitted.vrm grammatik/liv/liv.vrm

All positions below are in the fitted mesh's bind space, before the scale on the head bone.
"""
import argparse
import numpy as np
from vrm_fit import GLB


def material(g, name, rgb, transparent=False):
    # Use unlit ink so the line also reads against the bright side of the face.
    mat = {'name': name, 'doubleSided': True,
           'pbrMetallicRoughness': {'baseColorFactor': [*rgb, 1], 'metallicFactor': 0},
           'extensions': {'KHR_materials_unlit': {}}}
    if transparent:
        mat['alphaMode'] = 'BLEND'
        # Render after the transparent iris (MToon offset -2).
        mat['extensions']['VRMC_materials_mtoon'] = {
            'specVersion': '1.0', 'shadeColorFactor': [1, 1, 1], 'renderQueueOffsetNumber': 0}
    g.j['materials'].append(mat)
    return len(g.j['materials']) - 1


def indices(g, triangles):
    idx = g.new_acc(np.asarray(triangles, np.uint16).ravel(), 'SCALAR')
    g.j['bufferViews'][g.j['accessors'][idx]['bufferView']]['target'] = 34963
    return idx


def lip_line(g, mesh, skin):
    # The aperture is a boundary loop in the skin primitive. Give its first ring of
    # triangles a separate material, keeping the EXACT skin weights and shape keys.
    v = g.acc(skin['attributes']['POSITION'])
    faces = g.acc(skin['indices']).reshape(-1, 3)
    edges = np.concatenate([faces[:, [0, 1]], faces[:, [1, 2]], faces[:, [2, 0]]])
    edges, count = np.unique(np.sort(edges, axis=1), axis=0, return_counts=True)
    boundary = np.unique(edges[count == 1])
    x, y, z = v[boundary].T
    mouth = boundary[(abs(x) < .055) & (y > .80) & (y < .855) & (z > .15)]
    ink = np.isin(faces, mouth).any(axis=1)
    if len(mouth) != 32 or ink.sum() != 64:
        raise ValueError('Expected the 32-vertex mouth of fitted Liv')
    # A second row keeps the seam visible in wider shots.
    ink = np.isin(faces, faces[ink]).any(axis=1)
    attrs = {k: v for k, v in skin['attributes'].items() if k != 'TEXCOORD_0'}
    mesh['primitives'].append(dict(skin, attributes=attrs, indices=indices(g, faces[ink]),
                                   material=material(g, 'Liv_Face_Lip', [.123, .026, .019])))
    # Reuse the original index view (a dedicated, tightly packed array).
    acc = g.j['accessors'][skin['indices']]
    if acc.get('byteOffset', 0) or len(g.views[acc['bufferView']]) != faces.nbytes:
        raise ValueError('Expected a dedicated index buffer for the face')
    g.views[acc['bufferView']] = faces[~ink].tobytes()
    acc['count'] = faces[~ink].size


def catchlights(g, mesh, iris):
    # A small glint above each pupil. Skin to the same eye as the iris and follow its
    # morphs. The lids occlude the glint naturally, including during one-sided blinks.
    attrs = iris['attributes']
    pos = g.acc(attrs['POSITION'])
    ids = np.unique(g.acc(iris['indices']))
    points, sources, triangles = [], [], []
    for sign in (-1, 1):
        eye = ids[pos[ids, 0] * sign > 0]
        xy = pos[eye, :2]
        center = (xy.min(axis=0) + xy.max(axis=0)) / 2 + [-.009, .007]
        near = eye[np.argsort(np.linalg.norm(xy - center, axis=1))[:12]]
        # Fit the local tangent plane, with a small clearance from the curved iris.
        a, b, c = np.linalg.lstsq(np.c_[pos[near, :2], np.ones(len(near))], pos[near, 2], rcond=None)[0]
        start = len(points)
        for k in range(16):
            t = k * np.pi / 8
            x, y = center + [.0056 * np.cos(t), .0061 * np.sin(t)]
            points.append([x, y, a*x + b*y + c + .0016])
            sources.append(near[0])
            if k >= 2:
                triangles.append([start, start + k - 1, start + k])
    joints = g.acc(attrs['JOINTS_0'])[sources]
    weights = g.acc(attrs['WEIGHTS_0'])[sources].astype(np.float32)
    weights /= weights.sum(axis=1, keepdims=True)
    data = {'POSITION': g.new_acc(np.array(points, np.float32), 'VEC3', True),
            'NORMAL': g.new_acc(g.acc(attrs['NORMAL'])[sources], 'VEC3'),
            'JOINTS_0': g.new_acc(joints, 'VEC4'), 'WEIGHTS_0': g.new_acc(weights, 'VEC4')}
    targets = [{'POSITION': g.new_acc(g.acc(key['POSITION'])[sources], 'VEC3', True)}
               for key in iris['targets']]
    mesh['primitives'].append({'attributes': data, 'indices': indices(g, triangles), 'targets': targets,
                               'material': material(g, 'Liv_Eye_Glint', [1, .965, .86], True)})


def clean_joints(g):
    # Quantization can leave references with zero influence. Clear just these
    # unused slots, preserving every nonzero skin weight and its joint.
    seen = set()
    for mesh in g.j['meshes']:
        for pr in mesh['primitives']:
            attrs = pr['attributes']
            idx = attrs.get('JOINTS_0')
            if idx is None or idx in seen:
                continue
            seen.add(idx)
            joints = g.acc(idx)
            weights = g.acc(attrs['WEIGHTS_0'])
            acc = g.j['accessors'][idx]
            view = acc['bufferView']
            if acc.get('byteOffset', 0) or joints.nbytes != len(g.views[view]):
                raise ValueError('Expected a dedicated joint buffer')
            joints[weights == 0] = 0
            g.views[view] = joints.tobytes()


def refine(g):
    vrm = g.j['extensions']['VRMC_vrm']
    if vrm['meta']['name'] != 'Liv' or any(m['name'] == 'Liv_Face_Lip' for m in g.j['materials']):
        raise ValueError('Expected the original fitted Liv')
    expressions = vrm['expressions']
    node = expressions['preset']['blink']['morphTargetBinds'][0]['node']
    mesh = g.j['meshes'][g.j['nodes'][node]['mesh']]
    mats = g.j['materials']

    def part(name):
        return next(p for p in mesh['primitives'] if name in mats[p['material']]['name'])

    skin = part('Face_00_SKIN')
    clean_joints(g)
    lip_line(g, mesh, skin)
    catchlights(g, mesh, part('EyeIris'))
    toon = mats[skin['material']]['extensions']['VRMC_materials_mtoon']
    toon.update(shadingShiftFactor=.22, shadingToonyFactor=.45, shadeColorFactor=[.91, .70, .61])
    mats[part('FaceMouth')['material']]['pbrMetallicRoughness']['baseColorFactor'] = [.87, .59, .56, 1]
    mats[part('FaceBrow')['material']]['pbrMetallicRoughness']['baseColorFactor'] = [.74, .65, .61, 1]
    # Expose independent controls for smiles, blinks and dialogue.
    custom = expressions.setdefault('custom', {})
    names = mesh['extras']['targetNames']
    for idx, target in enumerate(names):
        if target in ('Fcl_MTH_Large', 'Fcl_MTH_Close') or (
                target.startswith(('Fcl_BRW_', 'Fcl_MTH_', 'Fcl_EYE_')) and
                target.endswith(('_Joy', '_Fun', '_Sorrow', '_Angry', '_Surprised'))):
            custom[target] = {'morphTargetBinds': [{'node': node, 'index': idx, 'weight': 1}]}
    for direction, limit in [('HorizontalInner', 14), ('HorizontalOuter', 18), ('VerticalUp', 14), ('VerticalDown', 16)]:
        vrm['lookAt']['rangeMap' + direction].update(inputMaxValue=48, outputScale=limit)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('src')
    parser.add_argument('dst')
    args = parser.parse_args()
    model = GLB(args.src)
    refine(model)
    model.save(args.dst)
