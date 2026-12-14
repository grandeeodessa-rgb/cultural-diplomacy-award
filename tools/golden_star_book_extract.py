import re,json,sys,os
S="anatolii-matviichuk andranik-oganisyan gregory-slayton ihor-sokolyk kamaliia larysa-bajus liubov-slavatynska nataliia-shelepnytska-cd oleh-pinchuk pavlo-zibrov stanislav-vasylyshyn taras-bahrii vasyl-vovkun yevheniia-holovachova".split()
def dic(t,lang):
    i=re.search(r'\b'+lang+r': ?\{',t)
    if not i: return {}
    seg=t[i.end():i.end()+60000]
    d={}
    for m in re.finditer(r'(\w+): ?(`(?:[^`\\]|\\.)*`|"(?:[^"\\]|\\.)*"|\[(?:[^\[\]]|\[[^\]]*\])*\])',seg):
        k=m.group(1)
        if k in d: break
        d[k]=m.group(2)
    return d
clean=lambda s:re.sub(r'\s+',' ',re.sub(r'\$\{\w+\("([^"]*)"\)\}',r' \1 ',re.sub(r'<[^>]+>',' ',s))).strip(' `"')
out={}
for s in S:
    t=open(s+'/index.html',encoding='utf-8').read()
    u=dic(t,'uk'); e=dic(t,'en')
    r={}
    for lang,d in (('uk',u),('en',e)):
        x={k:clean(d[k]) for k in ['title','countries','role1','role2','role3','role4','role5','o2P','o2Name','ordP','mNo','name','intro'] if k in d}
        if 'reasons' in d:
            try: x['reasons']=json.loads(d['reasons'])
            except Exception: x['reasons']=d['reasons'][:500]
        r[lang]=x
    r['imgs']=sorted(set(re.findall(r'(?:src|href)="([^"]+\.(?:jpg|png|webp))"',t)))
    r['files']=os.listdir(s)
    out[s]=r
json.dump(out,open('/home/claude/gs/raw.json','w'),ensure_ascii=False,indent=1)
