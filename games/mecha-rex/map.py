"""Convert OSM XML for the Gangnam intersection to local X/south coordinates in metres."""
import math, json, random, sys, re
import xml.etree.ElementTree as ET

xml=ET.parse(sys.argv[1])
random.seed(41)
nodes={n.get('id'):[round((float(n.get("lon"))-127.0276)*88430,1),round((37.49795-float(n.get("lat")))*110990,1)] for n in xml.iter('node')}
buildings=[]
streets=[]
def number(s):
 m=re.search(r'\d+(?:\.\d+)?',s)
 return float(m.group()) if m else 0
for w in xml.iter('way'):
 t={k.get("k"):k.get("v") for k in w.iter('tag')}
 p=[nodes[n.get('ref')] for n in w.iter('nd')]
 if 'building' in t and p[0]==p[-1] and t['building']!='roof' and t.get('location')!='underground':
  area=abs(sum(x*b-z*a for (x,z),(a,b) in zip(p,p[1:]))*.5)
  if area<8 or any(abs(x)>650 or abs(z)>660 for x,z in p): continue
  h=number(t.get('height','')) or number(t.get('building:levels',''))*3.6
  if not h: h= random.randint(2,5)*3.5 if area<220 else random.randint(4,8)*3.6 if area<600 else random.randint(8,17)*3.8
  buildings.append([p[:-1],round(max(3,min(210,h)),1)])
 kind=t.get('highway')
 if kind in ['primary','trunk','secondary','primary_link','tertiary','service','residential','busway','pedestrian'] and t.get('tunnel')!='yes' and t.get('location')!='underground':
  width={'primary':16,'trunk':14,'secondary':13,'primary_link':5,'tertiary':10,'service':4,'residential':6,'busway':4,'pedestrian':6}[kind]
  streets.append([p,width])
print(len(buildings),len(streets))
with open("src/map.json","w") as f:json.dump([buildings,streets],f,separators=(',',':'))
