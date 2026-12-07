#!/usr/bin/env python3
"""Bake Kenney GLB models into a compact binary pack for the custom WebGL engine.
Output: pack.bin (all vertex/index data) + pack.json (index, bounds, rig, animation frames) + tex_*.png"""
import json, struct, sys, os, base64, math
import numpy as np

K = '/tmp/claude-0/k3d/'
KITS = {'s': 'kenney_space-station-kit', 'f': 'kenney_factory-kit_3.0', 'c': 'kenney_mini-characters', 'v': 'kenney_survival-kit', 'k': 'kenney_car-kit'}
PKITS = {'n': 'kenney_nature-kit', 'x': 'kenney_space-kit', 'u': 'kenney_furniture-kit'}  # material-colour kits -> shared palette texture 'p'
PAL = []; PALN = []
REMAP = {'stone': (124, 116, 106), 'grass': (78, 142, 86), 'leafsGreen': (62, 132, 92), 'leafsDark': (44, 104, 80), 'woodBark': (124, 86, 62),
         'wood': (156, 108, 72), 'woodInner': (214, 180, 140), 'woodDark': (102, 72, 52), 'woodBarkDark': (92, 64, 48), 'plant': (60, 130, 92)}
MODELS = {
 's': ['wall','wall-window','wall-window-shutters','wall-detail','wall-pillar','wall-switch','wall-banner','wall-corner','wall-door-wide',
       'floor','floor-panel','floor-detail','computer','computer-screen','computer-system','computer-wide','container','container-tall','container-flat',
       'chair','table','table-large','table-display-planet','table-inset','display-wall','display-wall-wide','pipe','pipe-bend','rocks','skip-rocks',
       'structure-barrier','rail','bed-single','stairs-small-edge','pipe-ring-colored','pipe-end-colored','structure','structure-barrier-high','stairs','skip','table-display','balcony-rail','door-double-closed','chair-cushion'],
 'f': ['scanner-high','scanner-low','machine','machine-fortified','machine-window','machine-bed','cog-a','cog-b','cog-c','piston-round','piston-thin-round',
       'piston-square','lever-single','lever-double','button-floor-round','button-floor-square','robot-arm-a','robot-arm-b','box-large','box-small','box-long','box-wide','cone',
       'warning-orange','warning-traffic','hopper-round','oopi','pipe-large','pipe-large-long','pipe-large-bend','pipe-glass-large','screen-wide','screen-panel-wide',
       'screen-hanging-wide','screen-small','structure-doorway','structure-tall','structure-short','indicator-special-lines','indicator-special-area','crane-magnet',
       'conveyor-stripe','catwalk-straight','top-large','structure-yellow-tall','structure-yellow-medium','catwalk-stairs','crane','screen-hanging-small','structure-window','structure-high','warning-traffic'],
 'v': ['tent','tent-canvas','campfire-pit','tree-log','tree-log-small','barrel','box','box-large','signpost','workbench','bedroll','chest','bucket','resource-wood'],
 'k': ['delivery','truck','cone','box'],
 'n': ['stone_largeA','stone_largeC','stone_largeE','stone_smallA','stone_smallC','stone_smallFlatA','stone_tallB','plant_bush','plant_bushLarge','plant_bushDetailed','plant_bushSmall',
       'tree_palmTall','tree_palmDetailedShort','tree_palmBend','tent_detailedOpen','log_large','log_stack','campfire_stones','grass_large','grass','flower_redA','flower_yellowA','flower_purpleA',
       'mushroom_redGroup','lily_large','stump_round','fence_simple','sign','tree_pineTallA','tree_pineRoundC','tree_pineDefaultA','tree_oak','tree_detailed','tree_fat','tree_default','stone_smallE','pot_large'],
 'x': ['rover','craft_speederA','craft_cargoA','satelliteDish_detailed','machine_generator','machine_wireless','barrels','meteor_detailed','desk_computer','supports_low'],
 'u': ['tableRound','benchCushion','lampRoundFloor','pottedPlant','stoolBar','tableCross','plantSmall1'],
 'c': ['character-female-b','character-male-e','character-robot','character-female-e','character-male-a','character-female-a','character-female-d','character-alien','wheelchair-power'],
}
CLIPS = ['idle','walk','sprint','pick-up','interact-right','interact-left','emote-yes','emote-no','holding-both','holding-right','sit','jump','fall','die','crouch','wheelchair-sit','wheelchair-look-left','wheelchair-look-right','attack-kick-right','drive']
FPS = 30

CT = {5120: 'b', 5121: 'B', 5122: 'h', 5123: 'H', 5125: 'I', 5126: 'f'}
NC = {'SCALAR': 1, 'VEC2': 2, 'VEC3': 3, 'VEC4': 4, 'MAT4': 16}

def load(path):
    b = open(path, 'rb').read()
    off = 12; j = None; bin_ = None
    while off < len(b):
        l, t = struct.unpack('<II', b[off:off+8]); d = b[off+8:off+8+l]
        if t == 0x4E4F534A: j = json.loads(d)
        else: bin_ = d
        off += 8 + l
    return j, bin_

def acc(j, bin_, i):
    a = j['accessors'][i]; bv = j['bufferViews'][a['bufferView']]
    dt = np.dtype(CT[a['componentType']]).newbyteorder('<'); n = NC[a['type']]
    off = bv.get('byteOffset', 0) + a.get('byteOffset', 0)
    stride = bv.get('byteStride', 0); cnt = a['count']; isz = dt.itemsize * n
    if stride and stride != isz:
        raw = b''.join(bin_[off + k*stride: off + k*stride + isz] for k in range(cnt))
        arr = np.frombuffer(raw, dtype=dt)
    else:
        arr = np.frombuffer(bin_, dtype=dt, count=cnt*n, offset=off)
    arr = arr.reshape(cnt, n) if n > 1 else arr.copy()
    if a.get('normalized') and dt.kind in 'iu':
        arr = arr.astype(np.float32) / np.iinfo(dt).max
    return arr

def qmat(q):
    x, y, z, w = q
    return np.array([[1-2*(y*y+z*z), 2*(x*y-z*w), 2*(x*z+y*w)],[2*(x*y+z*w), 1-2*(x*x+z*z), 2*(y*z-x*w)],[2*(x*z-y*w), 2*(y*z+x*w), 1-2*(x*x+y*y)]])

def nodemat(nd):
    if 'matrix' in nd: return np.array(nd['matrix']).reshape(4, 4).T
    M = np.eye(4)
    s = nd.get('scale', [1,1,1]); r = nd.get('rotation', [0,0,0,1]); t = nd.get('translation', [0,0,0])
    M[:3,:3] = qmat(r) @ np.diag(s); M[:3,3] = t
    return M

blob = bytearray()
def put(arr):
    global blob
    while len(blob) % 4: blob.append(0)
    o = len(blob); blob += arr.tobytes(); return o

index = {'models': {}, 'rig': None, 'clips': {}}
for kit, names in MODELS.items():
    for name in names:
        pk = kit in PKITS
        j, bin_ = load(f'{K}{PKITS[kit]}/Models/GLTF format/{name}.glb' if pk else f'{K}{KITS[kit]}/Models/GLB format/{name}.glb')
        # world transforms of nodes (static scene)
        par = {}
        for i, nd in enumerate(j['nodes']):
            for c in nd.get('children', []): par[c] = i
        def world(i):
            M = nodemat(j['nodes'][i])
            while i in par: i = par[i]; M = nodemat(j['nodes'][i]) @ M
            return M
        prims = []
        off3 = np.zeros(3, np.float32)
        if pk:
            l0 = np.array([1e9]*3); h0 = -l0
            for ni, nd in enumerate(j['nodes']):
                if 'mesh' not in nd: continue
                M = world(ni)
                for pr in j['meshes'][nd['mesh']]['primitives']:
                    P = acc(j, bin_, pr['attributes']['POSITION']).astype(np.float32); P = (np.c_[P, np.ones(len(P))] @ M.T)[:, :3]
                    l0 = np.minimum(l0, P.min(0)); h0 = np.maximum(h0, P.max(0))
            off3 = np.array([-(l0[0]+h0[0])/2, -l0[1], -(l0[2]+h0[2])/2], np.float32)
        lo = np.array([1e9]*3); hi = -lo
        for ni, nd in enumerate(j['nodes']):
            if 'mesh' not in nd: continue
            skinned = 'skin' in nd
            M = np.eye(4) if skinned else world(ni)
            for pr in j['meshes'][nd['mesh']]['primitives']:
                at = pr['attributes']
                P = acc(j, bin_, at['POSITION']).astype(np.float32)
                N = acc(j, bin_, at['NORMAL']).astype(np.float32)
                UV = acc(j, bin_, at['TEXCOORD_0']).astype(np.float32) if 'TEXCOORD_0' in at else np.zeros((len(P), 2), np.float32)
                if pk:
                    mt = j['materials'][pr['material']] if 'material' in pr else {}
                    cf = tuple(int(round(min(1, max(0, c)) * 255)) for c in mt.get('pbrMetallicRoughness', {}).get('baseColorFactor', [1, 1, 1, 1])[:3])
                    cf = REMAP.get(mt.get('name'), cf)
                    if cf not in PAL: PAL.append(cf); PALN.append(mt.get('name'))
                    ci = PAL.index(cf); UV = np.tile(np.array([[((ci % 16) * 4 + 2) / 64, ((ci // 16) * 4 + 2) / 64]], np.float32), (len(P), 1))
                P = ((np.c_[P, np.ones(len(P))] @ M.T)[:, :3] + off3).astype(np.float32)
                N = (N @ M[:3,:3].T); N /= np.linalg.norm(N, axis=1, keepdims=True) + 1e-9
                I = acc(j, bin_, pr['indices']).astype(np.uint16) if 'indices' in pr else np.arange(len(P), dtype=np.uint16)
                lo = np.minimum(lo, P.min(0)); hi = np.maximum(hi, P.max(0))
                # interleave: pos f32x3, nrm i8x4, uv u16x2 (unorm) => 12+4+4 = 20 bytes ; skin: joints u8x4 weights u8x4 => +8
                nrm = np.clip(np.round(N * 127), -127, 127).astype(np.int8)
                uvq = np.clip(np.round(UV * 65535), 0, 65535).astype(np.uint16)
                rec = [('p', '<f4', 3), ('n', 'i1', 4), ('t', '<u2', 2)]
                if skinned: rec += [('j', 'u1', 4), ('w', 'u1', 4)]
                V = np.zeros(len(P), dtype=[(a, b, (c,)) for a, b, c in rec])
                V['p'] = P; V['n'][:, :3] = nrm; V['t'] = uvq
                if skinned:
                    V['j'] = acc(j, bin_, at['JOINTS_0']).astype(np.uint8)
                    Wt = acc(j, bin_, at['WEIGHTS_0']).astype(np.float32)
                    Wt /= Wt.sum(1, keepdims=True) + 1e-9
                    Wq = np.round(Wt * 255).astype(np.int32); Wq[:, 0] += 255 - Wq.sum(1)
                    V['w'] = np.clip(Wq, 0, 255).astype(np.uint8)
                prims.append({'vo': put(V), 'vc': len(P), 'io': put(I), 'ic': len(I), 'sk': 1 if skinned else 0})
        index['models'][kit + ':' + name] = {'tex': 'p' if pk else kit, 'prims': prims, 'min': lo.round(4).tolist(), 'max': hi.round(4).tolist()}
        # rig + animation (shared by all mini characters)
        if kit == 'c' and index['rig'] is None:
            sk = j['skins'][0]; joints = sk['joints']
            ibm = acc(j, bin_, sk['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1)
            jparent = [joints.index(par[n]) if par.get(n) in joints else -1 for n in joints]
            rest = [j['nodes'][n].get('translation', [0,0,0]) for n in joints]
            index['rig'] = {'names': [j['nodes'][n]['name'] for n in joints], 'parent': jparent, 'rest': rest,
                            'ibm': [m.T.flatten().round(6).tolist() for m in ibm]}
            for an in j['animations']:
                if an['name'] not in CLIPS: continue
                dur = max(j['accessors'][s['input']]['max'][0] for s in an['samplers'])
                nf = max(2, int(round(dur * FPS)) + 1)
                tr = np.tile(np.array(rest, np.float32)[None], (nf, 1, 1))
                rot = np.tile(np.array([0,0,0,1], np.float32)[None, None], (nf, len(joints), 1))
                for ch in an['channels']:
                    nid = ch['target']['node']
                    if nid not in joints: continue
                    ji = joints.index(nid); smp = an['samplers'][ch['sampler']]
                    ti = acc(j, bin_, smp['input']).reshape(-1); vo = acc(j, bin_, smp['output'])
                    for f in range(nf):
                        t = min(dur, f / FPS); k = np.searchsorted(ti, t, side='right') - 1; k = max(0, min(k, len(ti) - 1))
                        if k + 1 < len(ti) and smp.get('interpolation', 'LINEAR') != 'STEP':
                            u = (t - ti[k]) / max(1e-6, ti[k+1] - ti[k]); a, b = vo[k], vo[k+1]
                            if ch['target']['path'] == 'rotation':
                                if np.dot(a, b) < 0: b = -b
                                v = a * (1 - u) + b * u; v = v / np.linalg.norm(v)
                            else: v = a * (1 - u) + b * u
                        else: v = vo[k]
                        if ch['target']['path'] == 'rotation': rot[f, ji] = v
                        elif ch['target']['path'] == 'translation': tr[f, ji] = v
                data = np.concatenate([tr, rot], axis=2).astype(np.float32)  # nf x J x 7
                index['clips'][an['name']] = {'o': put(data), 'nf': nf, 'dur': round(dur, 4)}

out = sys.argv[1] if len(sys.argv) > 1 else '.'
open(os.path.join(out, 'pack.bin'), 'wb').write(blob)
json.dump(index, open(os.path.join(out, 'pack.json'), 'w'), separators=(',', ':'))
from PIL import Image
for kit, d in KITS.items():
    im = Image.open(f'{K}{d}/Models/GLB format/Textures/colormap.png').convert('RGBA')
    im.save(os.path.join(out, f'tex_{kit}.png'), optimize=True)
pim = Image.new('RGBA', (64, 64), (255, 255, 255, 255))
for ci, c in enumerate(PAL):
    for dx in range(4):
        for dy in range(4): pim.putpixel(((ci % 16) * 4 + dx, (ci // 16) * 4 + dy), c + (255,))
pim.save(os.path.join(out, 'tex_p.png')); print('palette', len(PAL), list(zip(PALN, PAL)))
print('bin', len(blob), 'models', len(index['models']), 'clips', list(index['clips']))
for k in ['x:satelliteDish_detailed','x:machine_generator','u:benchCushion','u:lampRoundFloor','n:stone_largeA','n:plant_bush','n:tree_palmTall','v:tent','k:delivery','x:rover','x:craft_speederA','u:tableRound','n:log_large','s:wall','s:floor','s:wall-door-wide','f:scanner-high','f:machine','c:character-robot','f:cog-a','s:computer-wide','f:structure-doorway']:
    m = index['models'][k]; print(k, m['min'], m['max'])
