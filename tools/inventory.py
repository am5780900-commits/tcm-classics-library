"""Fetch upstream tree metadata only; no book text is downloaded."""
import json, pathlib, urllib.request, os, datetime
ROOT=pathlib.Path(__file__).resolve().parents[1]
repo='xiaopangxia/TCM-Ancient-Books'
url=f'https://api.github.com/repos/{repo}/git/trees/master?recursive=1'
headers={'Accept':'application/vnd.github+json','User-Agent':'tcm-classics-inventory'}
if os.getenv('GITHUB_TOKEN'): headers['Authorization']='Bearer '+os.environ['GITHUB_TOKEN']
with urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=45) as r: obj=json.load(r)
if obj.get('truncated'): raise SystemExit('Tree truncated: do not treat as a complete inventory.')
files=[{'path':v['path'],'bytes':v.get('size'),'blob_sha':v.get('sha'),'rights':'unverified','publish_text':False} for v in obj['tree'] if v['type']=='blob']
result={'source':repo,'tree_sha':obj['sha'],'retrieved_utc':datetime.datetime.now(datetime.timezone.utc).isoformat(),'file_count':len(files),'txt_count':sum(v['path'].lower().endswith('.txt') for v in files),'files':files}
(ROOT/'data'/'inventory.json').write_text(json.dumps(result,ensure_ascii=False,indent=2),encoding='utf-8')
print('Files:',result['file_count'],'TXT:',result['txt_count'])
