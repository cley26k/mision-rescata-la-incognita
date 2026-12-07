#!/usr/bin/env python3
"""Genera ../index.html a partir de src3d.html + motor + modelos + texturas + sonidos (cd build && python3 build.py)."""
import base64
b=lambda p: base64.b64encode(open(p,'rb').read()).decode()
s=open('src3d.html').read()
s=s.replace('__PACK__',open('pack.json').read()).replace('__BIN__',b('pack.bin'))
for k in 'sfcvkp': s=s.replace(f'__TEX{k.upper()}__','data:image/png;base64,'+b(f'tex_{k}.png'))
s=s.replace('__SFX_JSON__',open('sfx.json').read()).replace('__ENGINE__',open('engine.js').read())
open('../index.html','w').write(s); print('index.html', len(s), 'bytes')
