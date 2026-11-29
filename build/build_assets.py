import json, base64, io, subprocess, os
from PIL import Image
K='./kenney/'  # zip de Kenney descomprimidos aquí (kenney_top-down-shooter/, kenney_sci-fi-rts/, ...)
TDS=K+'kenney_top-down-shooter/'
OUT='./'
sprites={}
# personajes desde el vector a 3x
subprocess.run(['rsvg-convert','-z','3',TDS+'Vector/vector_characters.svg','-o',K+'chars3x.png'],check=True)
ch=Image.open(K+'chars3x.png').convert('RGBA')
rows={'manBlue':1,'womanGreen':2,'manOld':3,'robot1':7}
cols={'stand':0,'hold':1}
for nm,r in rows.items():
    for pose,c in cols.items():
        cell=ch.crop((c*180,r*180,c*180+180,r*180+180)); bb=cell.getbbox(); sprites[f'{nm}_{pose}']=cell.crop(bb)
# baldosas 128px desde la hoja 2X
sh=Image.open(TDS+'Tilesheet/tilesheet_complete_2X.png').convert('RGBA')
tiles=[7,8,9,10,11,12,13,15,100,101,272,298,299,129,130,156,157,134,159,160,181,182,183,184,209,236,316,317,318,321,322,323,324,346,347,348,480,481,482,483,529,530,531,132,133,269,270,243]
for n in tiles:
    c=(n-1)%27; r=(n-1)//27
    sprites[f't{n}']=sh.crop((c*128,r*128,c*128+128,r*128+128))
# estructuras sci-fi RTS (retina)
RB=K+'kenney_sci-fi-rts/PNG/Retina/Structure/'
for n in [1,4,5,6,7,11,12,14,15,16]:
    im=Image.open(RB+f'scifiStructure_{n:02d}.png').convert('RGBA'); sprites[f's{n}']=im.crop(im.getbbox())
# empaquetado en estantes
items=sorted(sprites.items(),key=lambda kv:-kv[1].height)
W=2048;x=y=0;rowh=0;pos={}
for k,im in items:
    if x+im.width+2>W: x=0;y+=rowh+2;rowh=0
    pos[k]=(x,y,im.width,im.height);x+=im.width+2;rowh=max(rowh,im.height)
H=y+rowh
atlas=Image.new('RGBA',(W,H))
for k,im in sprites.items():
    x,y,w,h=pos[k];atlas.paste(im,(x,y))
atlas.save(OUT+'atlas.png',optimize=True)
json.dump(pos,open(OUT+'atlas.json','w'))
print('atlas',atlas.size,os.path.getsize(OUT+'atlas.png'))
# sonidos -> mp3 mono 64k
S={'click':'kenney_interfaceSounds/Audio/click_002.ogg','select':'kenney_interfaceSounds/Audio/select_002.ogg','ok':'kenney_interfaceSounds/Audio/confirmation_002.ogg',
 'big':'kenney_interfaceSounds/Audio/confirmation_004.ogg','err':'kenney_interfaceSounds/Audio/error_006.ogg','drop':'kenney_interfaceSounds/Audio/drop_002.ogg',
 'pick':'kenney_interfaceSounds/Audio/maximize_006.ogg','open':'kenney_interfaceSounds/Audio/open_002.ogg','close':'kenney_interfaceSounds/Audio/close_002.ogg',
 'toggle':'kenney_interfaceSounds/Audio/toggle_002.ogg','tick':'kenney_interfaceSounds/Audio/tick_002.ogg','switch':'kenney_interfaceSounds/Audio/switch_003.ogg',
 'question':'kenney_interfaceSounds/Audio/question_002.ogg','glitch':'kenney_interfaceSounds/Audio/glitch_002.ogg','bong':'kenney_interfaceSounds/Audio/bong_001.ogg',
 'doorOpen':'kenney_sci-fi-sounds/Audio/doorOpen_001.ogg','doorClose':'kenney_sci-fi-sounds/Audio/doorClose_001.ogg','computer':'kenney_sci-fi-sounds/Audio/computerNoise_001.ogg',
 'force':'kenney_sci-fi-sounds/Audio/forceField_001.ogg','engine':'kenney_sci-fi-sounds/Audio/engineCircular_001.ogg','laser':'kenney_sci-fi-sounds/Audio/laserSmall_001.ogg',
 'metal':'kenney_sci-fi-sounds/Audio/impactMetal_002.ogg','retro':'kenney_sci-fi-sounds/Audio/laserRetro_002.ogg','hum':'kenney_sci-fi-sounds/Audio/spaceEngineLow_001.ogg',
 'step0':'kenney_impact-sounds/Audio/footstep_concrete_000.ogg','step1':'kenney_impact-sounds/Audio/footstep_concrete_001.ogg','step2':'kenney_impact-sounds/Audio/footstep_concrete_002.ogg',
 'plate':'kenney_impact-sounds/Audio/impactMetal_light_001.ogg','glass':'kenney_impact-sounds/Audio/impactGlass_light_001.ogg','bell':'kenney_impact-sounds/Audio/impactBell_heavy_001.ogg',
 'thud':'kenney_impact-sounds/Audio/impactGeneric_light_002.ogg','plank':'kenney_impact-sounds/Audio/impactPlank_medium_000.ogg'}
sfx={};tot=0
for k,f in S.items():
    p=K+f
    if not os.path.exists(p): print('missing',f);continue
    r=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','1','-ar','32000','-b:a','56k','-f','mp3','-'],capture_output=True,check=True)
    sfx[k]='data:audio/mpeg;base64,'+base64.b64encode(r.stdout).decode();tot+=len(r.stdout)
json.dump(sfx,open(OUT+'sfx.json','w'));print('sfx',len(sfx),tot)
