import sys, csv, json, collections
sys.path.insert(0,'/home/user/repo/au-project/pipeline')
import joomla_xml_writer as W, lib, config as C
from build_joomla import build, write
MASTER='/home/user/work/v63/AU-Products-Recipes-Collections_Master-Ale-AUS_v63_Dec 11.xlsx'
BASE='/home/user/work/Joomla_AU-Recipes-Prices_v37.xlsx'
OUT='/home/user/work/v63/Joomla_AU-Recipes-Prices_v38.xlsx'
M=lib.load_master(MASTER); Mu={k.upper():k for k in M}
P=W.read_products(BASE); inJ={str(p['sku']).upper() for p in P}
Y=open(C.INPUTS/'images-list-Y_Dec 10.txt').read().split(); YU={s.upper() for s in Y}
N_SET={'AU31-60','COR-01','COR-02','AU57-01','AU57-31'} | {r['sku'].upper() for r in csv.DictReader(open(C.KEEP_N))}
CATS={'Gift Basket':'Gift Hampers','Wine Hamper':'Wine & Champagne Gift Hampers,Wine Hampers','Fruit Hamper':'Fruit Hampers,Gift Hampers',
      'Christmas':'Christmas Flowers & Gifts','Add-Ons':'Added Value Menu - GB'}
sib={p['sku']:p for p in P}
created,nocreate=[],[]
for s in Y:
    if s.upper() in inJ: continue
    k=Mu.get(s.upper())
    if not k or not any(M[k]['rec']): nocreate.append(s); continue
    m=M[k]
    cats=sib['RBC-02A']['cats'] if k.startswith('RBC-02') else CATS.get(m['cat'])
    P.append(dict(sku=k,name=m['title'],desc=None,status='Y',discount=0,cats=cats,sizes=[(z,0,0,[]) for z in C.SIZES]))
    created.append((k,m['title'],m['cat'],cats))
tmp='/home/user/work/v63/_base38.xlsx'; W.write(P,tmp,str(C.JOOMLA_TEMPLATE))
products,log=build(MASTER,tmp,keep_n=None)
st=collections.Counter(); chg=[]
old={str(p['sku']):p['status'] for p in W.read_products(BASE)}
for p in products:
    s=str(p['sku']); new='N' if s.upper() in N_SET else ('Y' if s.upper() in YU else 'N')
    if s in old and old[s]!=new: chg.append((s,old[s],new))
    p['status']=new; st[new]+=1
files=write(products,OUT,split=True)
newset={c[0] for c in created}
live=sum(1 for x in log['price'] if x[1]=='Y' and x[0] not in newset)
json.dump(dict(created=created,nocreate=nocreate,status=st,chg=chg,price=[x for x in log['price'] if x[0] not in newset],
   recipe=[x for x in log['recipe'] if x[0] not in newset]),open('/home/user/work/v63/j38_log.json','w'),default=str)
print('products',len(products),'created',len(created),'not created',nocreate,'status',dict(st))
print('status changes',collections.Counter((a,b) for _,a,b in chg))
print('price changes (old products)',len([x for x in log['price'] if x[0] not in newset]),'live',live,'recipe changes',len([x for x in log['recipe'] if x[0] not in newset]))
for f in files: print(f)
