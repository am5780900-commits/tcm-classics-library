"""Inventory upstream metadata, never download or publish book text."""
import json, pathlib, urllib.request, urllib.parse, os, datetime, re
ROOT=pathlib.Path(__file__).resolve().parents[1]
repo='xiaopangxia/TCM-Ancient-Books'
url=f'https://api.github.com/repos/{repo}/git/trees/master?recursive=1'
headers={'Accept':'application/vnd.github+json','User-Agent':'tcm-classics-inventory'}
with urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=45) as r:
    obj=json.load(r)
if obj.get('truncated') is not False or not isinstance(obj.get('tree'),list):
    raise SystemExit('Incomplete tree; refusing to replace catalog.')
target=ROOT/'data'/'catalog.json'
old=json.loads(target.read_text(encoding='utf-8'))
prior={b['path']:b for b in old['items']}
items=[]
for v in sorted(obj['tree'],key=lambda v:v['path']):
    path=v['path']
    if v['type']!='blob' or not path.lower().endswith('.txt'): continue
    stem=pathlib.PurePosixPath(path).stem
    match=re.match(r'^(\d+)[-_－](.+)$',stem)
    title=match[2] if match else stem
    b=prior.get(path,{})
    checked=b.get('header_sample_checked',False) and b.get('blob_sha')==v['sha']
    items.append(dict(id=match[1] if match else path,title=title,path=path,
        category_provisional=b.get('category_provisional','待分类'),
        source_url=f'https://github.com/{repo}/blob/master/'+urllib.parse.quote(path),
        blob_sha=v['sha'],bytes=v.get('size'),rights='unverified',
        publish_text=False,header_sample_checked=bool(checked)))
# UI IDs must be unique even if filenames share numeric prefixes.
from collections import Counter
counts=Counter(b['id'] for b in items)
for b in items:
    if counts[b['id']]>1: b['id']=b['path']
if len(items)<len(prior) or len({b['id'] for b in items})!=len(items):
    raise SystemExit('Unexpected catalog shrink or duplicate ID.')
result=dict(source=repo,tree_sha=obj['sha'],complete=True,
    scope='complete upstream TXT file tree; metadata only',
    txt_count=len(items),items=items)
target.write_text(json.dumps(result,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print('TXT files:',len(items),'Tree:',obj['sha'])
