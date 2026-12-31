import glob,hashlib,base64,re
page=open('src/page.html').read()
js='\n'.join(open(f).read() for f in sorted(glob.glob('src/0*.js')))
out=page.replace('/*JS*/',js)
# v1.5: lock script-src to the exact inline script via its SHA-256 hash (no 'unsafe-inline')
m=re.search(r'<script>(.*?)</script>',out,re.S)
h=base64.b64encode(hashlib.sha256(m.group(1).encode('utf-8')).digest()).decode()
assert "script-src 'unsafe-inline'" in out
out=out.replace("script-src 'unsafe-inline'",f"script-src 'sha256-{h}'",1)
open('index.html','w').write(out)
# Send the same policy as an HTTP header too: vercel.json must always carry the hash of this build
policy=re.search(r'<meta http-equiv="Content-Security-Policy" content="([^"]*)"',out).group(1)
assert "script-src 'sha256-" in policy
cfg=open('vercel.json').read()
cfg,n=re.subn(r'("key": "Content-Security-Policy", "value": ")[^"]*',lambda k:k.group(1)+policy+"; frame-ancestors 'none'",cfg)
assert n==1
open('vercel.json','w').write(cfg)
