"""Makes the test pages from the built game: test/q0.html to q5.html play it through, test/map.html lets a test ask questions with T('...')."""
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
h=open('../../src/index2.html',encoding='utf8').read();play=open('play-in-page.js',encoding='utf8').read()
def out(n,a,b):
    assert h.count(a)==1 and h.count('let sound=true')==1,a;b=b.replace('window.T','/* tests run without sound, so nothing waits for a line to be read */window.T');open(f'../{n}.html','w',encoding='utf8',newline='\n').write(h.replace('let sound=true','let sound=false').replace(a,b))
A='start(hot?.data);\n'
for k,(a,b) in enumerate([(0,2),(2,4),(4,6),(6,8),(8,10),(10,11)]):out(f'q{k}',A,f'{A}const FROM={a},TO={b};\n{play}\n')
A='let geo=0,gturn=0';out('map',A,'window.T=q=>eval(q);'+A)
