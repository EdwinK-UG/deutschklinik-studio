import json,sys
d=json.load(open(sys.argv[1]))
def r(x,ind=0):
    p='  '*ind
    if isinstance(x,dict):
        for k,v in x.items():
            if k in('alt',): continue
            if isinstance(v,(dict,list)):
                print(p+k+':'); r(v,ind+1)
            else: print(p+k+': '+str(v))
    elif isinstance(x,list):
        if all(not isinstance(i,(dict,list)) for i in x):
            print(p+' | '.join(map(str,x)))
        else:
            for i in x:
                print(p+'-'); r(i,ind+1)
    else: print(p+str(x))
for k in ['title','kicker','intro','hero','scene','understand','examples','exercises','speak']:
    print('##',k); r(d.get(k),1)
