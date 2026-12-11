"""Master v63 (Dec 11) = v62 + column J (approved photo recipes) + approved swaps (Kensy 10 Dec) + Fontazzi (Alejandro V9.20)."""
import sys, re, json, collections, openpyxl
from openpyxl.styles import PatternFill
sys.path.insert(0,'/home/user/work/v63'); import tok
src='/home/user/work/AU-Products-Recipes-Collections_Master-Ale-AUS_v62_2026-12-09.xlsx'
dst='/home/user/work/v63/AU-Products-Recipes-Collections_Master-Ale-AUS_v63_Dec 11.xlsx'
J={k.upper():v for k,v in tok.load().items()}
LINE=re.compile(r'^\s*(\d+)\s*×\s*(.+?)\s*$')
def parse(t): return [(m.group(2),int(m.group(1))) for l in str(t or '').split('\n') if (m:=LINE.match(l))]
def text(lines): return '\n'.join(f'{q} × {n}' for n,q in lines) if lines else None
PACK=re.compile(r'^(Small|Medium|Large) Basket$|^Red Bow$|Card$|^Cellophane$|^Shredded Paper$|^Gift Basket Box|^Square Box|Flower Box$|^Gold/Black Gift Box$|Wine$|^Wolf Blass|Teddy',re.I)
def units(lines): return sum(q for n,q in lines if not PACK.search(n))
def grow(std,extra):
    food=[i for i,(n,q) in enumerate(std) if not PACK.search(n)]
    out=[list(x) for x in std]
    k=0
    while extra>0 and food:
        out[food[k%len(food)]][1]+=1; extra-=1; k+=1
    return [tuple(x) for x in out]
SWAP={'Seafood':'Water crackers','Asiatic Lily White':'Roses White','Asiatic Lily Yellow':'Roses Yellow',
      'Asiatic Lily Pink':'Roses Pink','Asiatic Lily Orange':'Roses Orange','Oriental Lily Pink':'Roses Pink',
      'Oriental Lily White':'Roses White','Stargazer Lily pink':'Roses Hot Pink','Stock Purple':'Carnation Purple',
      'Milk Chocolate Seashells':'Sorini Chocolates'}
FONT='Fontazzi Pretzels'; toggle=[0]
def swap(lines):
    out=collections.OrderedDict(); hit=[]
    for n,q in lines:
        if n in SWAP:
            hit.append(f'{q} × {n} → {SWAP[n]}'); out[SWAP[n]]=out.get(SWAP[n],0)+q
        elif n==FONT:
            a,b=(q+1)//2,q//2
            if q%2: 
                if toggle[0]: a,b=b,a
                toggle[0]^=1
            hit.append(f'{q} × Fontazzi → {a} Sweet & Salty + {b} Honey Mustard')
            for nm,x in (('Gourmet : Sweet & Salty Pretzels',a),('Gourmet : Honey Mustard Pretzel',b)):
                if x: out[nm]=out.get(nm,0)+x
        else: out[n]=out.get(n,0)+q
    return list(out.items()),hit
N_SET={'AU31-60':'Phalaenopsis Orchid not held (Kensy 10 Dec)','COR-01':'Phalaenopsis Orchid not held (Kensy 10 Dec)',
       'COR-02':'Phalaenopsis Orchid not held (Kensy 10 Dec)','AU57-01':'Poinsettia N (Kensy 10-11 Dec)','AU57-31':'Poinsettia N (Kensy 10-11 Dec)'}
wb=openpyxl.load_workbook(src); ws=wb['Approved']; hdr=[c.value for c in ws[2]]
col=len([h for h in hdr if h])+1
ws.cell(2,col,'v63 Marker (11 Dec 2026)'); ws.cell(2,col)._style=ws.cell(2,col-1)._style
yel=PatternFill('solid',fgColor='FFFF00'); log={'colJ':[],'swap':[],'N':[]}; rep=[]
for r in range(3,ws.max_row+1):
    s=ws.cell(r,2).value
    if not s: continue
    notes=[]; old=[parse(ws.cell(r,c).value) for c in (5,6,7,8)]; new=[list(x) for x in old]
    if str(s).upper() in J:
        std=J[str(s).upper()]; du=units(std)
        new[1]=std
        for i in (2,3):
            if old[i]:
                ex=max(units(old[i])-units(old[1]), i-1)   # keep the v62 gap; at least +1 (Deluxe) / +2 (Supersize)
                new[i]=grow(std,ex)
        notes.append('Standard = column J (approved photo, images sheet 11 Dec); Deluxe/Supersize = same items + the v62 size gap')
        log['colJ'].append(s)
    hits=[]
    for i in range(4):
        new[i],h=swap(new[i]); hits+=[['P','S','D','X'][i]+': '+x for x in h]
    if hits: notes.append('Swaps: '+'; '.join(hits)); log['swap'].append(s)
    if s in N_SET: notes.append('Status N: '+N_SET[s]); log['N'].append(s)
    ch=False
    for i,c in enumerate((5,6,7,8)):
        if new[i]!=old[i]:
            ws.cell(r,c).value=text(new[i]); ws.cell(r,c).fill=yel; ch=True
    if notes:
        ws.cell(r,col).value='v63 (11 Dec 2026, Kensy): '+' | '.join(notes)
        rep.append((s,ch,' | '.join(notes)))
ws.cell(1,1).value=(f"MASTER v63 (11 Dec 2026) = v62 + column J approved photo recipes ({len(log['colJ'])} products) + approved swaps "
    f"({len(log['swap'])} products) + status N ({len(log['N'])}). | "+str(ws.cell(1,1).value))
lg=wb['log']; lg.insert_rows(1); lg.cell(1,1).value=(f"v63 (11 Dec 2026, Claude for Kensy; why: Kensy asked to use column J 'Recipe shown in approved photo' "
 f"of the lindt and Gift baskets tabs). Standard = column J for {len(log['colJ'])} products; Deluxe/Supersize rebuilt from the new Standard "
 f"(same items, v62 size gap kept). Swaps approved 10 Dec (Seafood → Water crackers, lilies → roses, Stock Purple → Carnation Purple, "
 f"Seashells → Sorini) and Fontazzi → Sweet & Salty / Honey Mustard (artifact V9.20) in {len(log['swap'])} products. Status N: {', '.join(log['N'])}.")
wb.save(dst)
json.dump(rep,open('/home/user/work/v63/master_changes.json','w'))
print({k:len(v) for k,v in log.items()}, 'N:',log['N'])
