"""Run with Python 3; no dependencies."""
from pathlib import Path
import re, json, xml.etree.ElementTree as ET
from html.parser import HTMLParser
root=Path(__file__).resolve().parents[1]
class Parser(HTMLParser):
 def __init__(self): super().__init__();self.ids=[];self.paths=[];self.anchors=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if 'id' in a:self.ids.append(a['id'])
  for k in ('src','href'):
   v=a.get(k,'')
   if v.startswith('#'):self.anchors.append(v[1:])
   elif v and not v.startswith(('https:','http:','mailto:','data:')):self.paths.append(v)
p=Parser();p.feed((root/'index.html').read_text());assert len(set(p.ids))==len(p.ids)
for v in p.paths: assert (root/v).is_file(),v
for a in p.anchors:assert a in p.ids,a
for v in re.findall(r"url\('([^']+)'\)",(root/'styles.css').read_text()):assert (root/v).is_file(),v
for svg in (root/'assets').rglob('*.svg'):ET.parse(svg)
counts=[len(list((root/'assets'/d).iterdir())) for d in ['01_Brand','02_Backgrounds','03_Illustrations','04_Icons','05_Effects','06_Typography','07_UI_Components']]
assert counts==[3,6,9,14,5,2,7],counts
print('PASS: all 46 production assets, local HTML/CSS references, section anchors and SVG XML.')
