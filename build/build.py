import base64,json
s=open('src.html').read()
png=base64.b64encode(open('atlas.png','rb').read()).decode()
s=s.replace("'__ATLAS_PNG__'","'data:image/png;base64,"+png+"'").replace('__ATLAS_JSON__',open('atlas.json').read()).replace('__SFX_JSON__',open('sfx.json').read())
open('../index.html','w').write(s);print(len(s))
