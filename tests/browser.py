"""Optional browser checks. Run from repo root with Playwright Chrome, pymupdf, python-docx and openpyxl installed."""
from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import tempfile,threading,sys
class Silent(SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
server=ThreadingHTTPServer(("127.0.0.1",0),Silent)
threading.Thread(target=server.serve_forever,daemon=True).start()
url=sys.argv[1] if len(sys.argv)>1 else f"http://127.0.0.1:{server.server_port}/"
temp=tempfile.TemporaryDirectory()
folder=Path(temp.name)
import docx,openpyxl,json
import pymupdf as fitz
phrase="Decision: delay report for alex@example.org"
doc=docx.Document();doc.add_paragraph(phrase);doc.save(str(folder)+"/work.docx")
book=openpyxl.Workbook();book.active.append([phrase]);book.save(str(folder)+"/work.xlsx")
pdf=fitz.open();page=pdf.new_page();page.insert_text((30,30),phrase);pdf.save(str(folder)+"/work.pdf");pdf.close()
for ext in ['txt','json','md','csv']:Path(folder,"work."+ext).write_text(json.dumps([phrase]) if ext=='json' else phrase,encoding="utf8")
with sync_playwright() as p:
 b=p.chromium.launch(channel="chrome")
 for lang in ["zh","en"]:
  pg=b.new_page(viewport=dict(width=1280,height=950),permissions=['clipboard-read','clipboard-write'])
  errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.on('console',lambda m:print(m.text[:140]) if m.type=='error' else None)
  pg.set_default_timeout(14000)
  pg.goto(url+'studio.html#'+lang)
  pg.wait_for_selector('#example')
  for w in [320,390,800,1200]:
   pg.set_viewport_size({'width':w,'height':820})
   assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth'),w
  assert pg.locator('#role option').count()==18
  pg.select_option('#mode','rules')
  pg.click('#example');pg.click('#send');pg.click('#thread button')
  pg.fill('#trigger','urgent');pg.fill('#action','move weekly report')
  pg.select_option('#outcome','success');pg.check('#keep');pg.click('#save')
  pg.reload();pg.click('#wrong');pg.click('#thread button')
  pg.fill('#note','overdue');pg.click('#save')
  pg.click('#growthTab')
  assert 'overdue' in pg.inner_text('#timeline')
  with pg.expect_download() as card:pg.click('#card')
  png=card.value.path().read_bytes()
  assert png[:4]==b"\x89PNG" and b"overdue" not in png
  pg.click('#share');assert 'overdue' not in pg.evaluate('navigator.clipboard.readText()')
  with pg.expect_download() as event:pg.click('#export')
  assert len(json.loads(event.value.path().read_text('utf8'))['events'])==2
  pg.click('#chatTab');pg.select_option('#mode','rules');pg.fill('#message','urgent request');pg.click('#send')
  assert 'overdue' in pg.locator('.advice').last.inner_text()
  pg.click('#fileTab')
  for ext in ['txt','md','csv','json','docx','xlsx','pdf']:
   pg.set_input_files('#upload',str(folder/('work.'+ext)))
   pg.wait_for_selector('#rows button')
   s=pg.inner_text('#rows')
   assert 'delay report' in s and 'alex@' not in s,(ext,s)
  pg.click('#rows button');pg.fill('#trigger','imported');pg.click('#save')
  pg.click('#growthTab');assert 'imported' in pg.inner_text('#timeline')
  pg.select_option('#role','cto');pg.click('#growthTab')
  assert 'overdue' not in pg.inner_text('#timeline')
  assert not errs,errs
  print(lang,'PASS 7 formats, chat, storage, corrections, export, privacy')
  pg.close()
 b.close()
server.shutdown()
temp.cleanup()
