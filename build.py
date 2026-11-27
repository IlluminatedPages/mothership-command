import glob
page=open('src/page.html').read()
js='\n'.join(open(f).read() for f in sorted(glob.glob('src/0*.js')))
open('index.html','w').write(page.replace('/*JS*/',js))
