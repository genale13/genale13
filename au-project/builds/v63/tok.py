TOK = {
'CR':'Gourmet : Coffee Regular - 15g','DC':'Gourmet - Coffee Decaf - 15g','MO':'Gourmet : Double Mocha Hot Chocolate',
'TR':'Gourmet - Truffle Cocoa','SR':'Gourmet : Shortbread - Regular','SC':'Gourmet - Shortbread - Cinnamon',
'SG':'Gourmet - Shortbread - Ginger','SL':'Gourmet - Shortbread - Lemon','TB':'Gourmet - Tea Biscuit',
'PR':'Gourmet : Sweet & Salty Pretzels','CC':'Gourmet - Cream Crackers','CF':'Gourmet : Candy Fruit Slices - 40g',
'MM':'Gourmet - Marshmallows - 50g','BM':'Bridge Mix 35g','RA':'Gourmet - Milk Chocolate Raisins - 40g',
'OL':'Gourmet - Pitted Olives - 30g','OS':'Gourmet - Pitted Olives with Spice - 30g','CH':'Gourmet : Chai Tea',
'LSC':'Gourmet - Lindt - Salted Caramel - 123g','LGB':'Gourmet - Lindt - Gold Box - 150g',
'LBS':'Gourmet - Lindt Bar - Salted Caramel - 100g','WW':'Wolf Blass White','WR':'Wolf Blass Red','BE':'Beer : Lager',
'GC':'Greeting Card','XC':'Christmas Card','MB':'Medium Basket','SB':'Small Basket','RB':'Red Bow','TD':'Teddy Bear',
'APL':'Fruit : Apple','ORG':'Fruit : Orange','GRP':'Fruit : Grape','BAN':'Fruit : Banana','KIW':'Fruit : Kiwi'}
def load(p='/home/user/repo/au-project/inputs/images-colJ-recipes_Dec 11.txt'):
    out={}
    for l in open(p):
        s,r=l.split(':',1); lines=[]
        for t in r.split():
            q,k=(t.split('*') if '*' in t else ('1',t)); lines.append((TOK[k],int(q)))
        out[s.strip()]=lines
    return out
