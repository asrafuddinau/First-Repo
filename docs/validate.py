from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit
import json,re
root=Path('dist');errors=[];counts={};titles=set()
class Check(HTMLParser):
 def __init__(self):super().__init__();self.h=0;self.ids=set();self.links=[];self.alts=[];self.main=False;self.words=[];self.schema=False;self.json=[]
 def handle_starttag(self,t,attrs):
  a=dict(attrs)
  if 'id' in a:
   if a['id'] in self.ids:errors.append(('duplicate id',a['id']))
   self.ids.add(a['id'])
  if t=='main':self.main=True
  if t=='h1':self.h+=1
  if t=='a' and 'href' in a:self.links.append(a['href'])
  if t=='img':self.alts.append((a.get('alt'),a.get('src')));self.links.append(a['src'])
  if t=='script' and a.get('type')=='application/ld+json':self.schema=True
 def handle_endtag(self,t):
  if t=='main':self.main=False
  if t=='script':self.schema=False
 def handle_data(self,d):
  if self.main:self.words.append(d)
  if self.schema:self.json.append(json.loads(d))
routes=json.loads(Path('docs/routes.json').read_text())
for route in routes:
 p=route['path'];f=root/p.strip('/')/'index.html';c=Check();c.feed(f.read_text());counts[p]=len(re.findall(r"\b[\w]+(?:[’'-][\w]+)*\b",' '.join(c.words)))
 if c.h!=1 or not c.json:errors.append((p,'structure'))
 if route['meta'] in titles:errors.append((p,'duplicate title'))
 titles.add(route['meta'])
 if any(not alt or not src.endswith('.webp') for alt,src in c.alts):errors.append((p,'image'))
 for x in c.links:
  u=urlsplit(x)
  if x.startswith('#') and x[1:] not in c.ids:errors.append((p,x))
  if u.path.startswith('/') and not u.netloc:
   a=root/u.path.lstrip('/')
   if not a.is_file() and not (a/'index.html').is_file():errors.append((p,x))
 if len(route['meta'])>55 or len(route['description'])>155:errors.append(('meta length',p,len(route['meta']),len(route['description'])))
priority=[p for p in counts if p.startswith('/services/') or p=='/' or p in ['/industries/restaurants/','/industries/food-ordering/','/industries/travel/','/industries/ecommerce/']]
for p in priority:
 if counts[p]<800:errors.append(('wordcount',p,counts[p]))
print(json.dumps({p:counts[p] for p in priority},indent=2));print('Errors:',errors);assert not errors
Path('docs/content-audit.json').write_text(json.dumps({'visible_main_word_counts':counts,'priority_pages':priority,'status':'build checks passed; preview noindex; human review pending'},indent=2)+'\n')
print('Validated',len(routes),'pages;',len(priority),'priority pages')
