from pathlib import Path
import base64, re, mimetypes
from playwright.sync_api import sync_playwright
r=Path(__file__).resolve().parents[1]
out=r/'test-output';out.mkdir(exist_ok=True)
def uri(p):
 return 'data:'+ (mimetypes.guess_type(str(p))[0] or 'application/octet-stream')+';base64,'+base64.b64encode(p.read_bytes()).decode()
css=(r/'styles.css').read_text();css=re.sub(r"@import url\('([^']+)'\);",lambda m:(r/m[1]).read_text(),css);css=re.sub(r"url\('([^']+)'\)",lambda m:'url("'+uri(r/m[1])+'")',css)
html=(r/'index.html').read_text();html=re.sub(r'<link rel="(?:icon|preload)"[^>]+>', '',html);html=html.replace('<link rel="stylesheet" href="styles.css">','<style>'+css+'</style>');html=re.sub(r'<script defer src="[^"]+"></script>','',html);html=re.sub(r'src="(assets/[^\"]+)"',lambda m:'src="'+uri(r/m[1])+'"',html)
html=html.replace('</body>','<script>'+(r/'config.js').read_text()+'</script><script>'+(r/'app.js').read_text()+'</script></body>')
with sync_playwright() as p:
 import os
 executable=os.environ.get('CHROMIUM_PATH')
 b=p.chromium.launch(**({'executable_path':executable} if executable else {}),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':1440,'height':900},reduced_motion='reduce')
 errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 def render(content):
  page.set_content(content,wait_until='load')
  page.wait_for_function("[...document.images].every(x=>x.complete&&x.naturalWidth>0)")
  assert page.evaluate('document.documentElement.scrollWidth===innerWidth')
 render(html)
 assert page.locator('#copy-ca').is_enabled()
 assert page.locator('#contract-address').inner_text()=='0xb232fb…b2ec07'
 assert page.locator('#etherscan-link').get_attribute('href')=='https://etherscan.io/token/0xb232fb7e8e46b5ed75808b49dc7e3f2b6bb2ec07'
 assert page.locator('[data-essay]').count()==4
 assert page.locator('[data-network]').inner_text()=='Ethereum'
 assert page.locator('[data-supply]').inner_text()=='1B'
 assert page.locator('[data-tax]').inner_text()=='0%'
 page.screenshot(path=str(out/'desktop.png'),full_page=True)
 page.screenshot(path=str(out/'hero.png'))
 for name in ['Origin','Philosophy','Manifesto','Tokenomics','Roadmap','Community','Home']:
  page.locator('.nav a',has_text=name).click();page.wait_for_timeout(950)
  assert page.locator('.nav a.active').inner_text()==name,name
 page.set_viewport_size({'width':390,'height':844});render(html)
 page.screenshot(path=str(out/'mobile.png'),full_page=True)
 page.locator('.menu-toggle').click();page.locator('.nav a',has_text='Tokenomics').click();page.wait_for_timeout(950)
 assert page.locator('.nav a.active').inner_text()=='Tokenomics'
 # A test-only address, never persisted into the actual config. Use a clipboard spy
 # to verify the exact payload because browser policy denies real clipboard access.
 ca='0x'+'1234567890abcdef'*2+'12345678'
 launch=html.replace('contractAddress: "0xb232fb7e8e46b5ed75808b49dc7e3f2b6bb2ec07"',f'contractAddress: "{ca}"').replace('twitterUrl: "https://x.com/standwithpirate"','twitterUrl: "https://x.com/example"').replace('telegramUrl: "https://t.me/standwiththepriates"','telegramUrl: "https://t.me/example"').replace('tradingUrl: ""','tradingUrl: "https://example.com/trade"')
 render(launch)
 assert page.locator('#copy-ca').is_enabled()
 assert page.locator('#etherscan-link').get_attribute('href')=='https://etherscan.io/token/'+ca
 assert page.locator('#trade-link').is_visible()
 assert page.locator('[data-social="twitterUrl"]').get_attribute('href')=='https://x.com/example'
 page.evaluate("document.execCommand = function(cmd){window.testCopied=document.activeElement.value;return cmd==='copy'}")
 page.locator('#copy-ca').click()
 assert page.evaluate('window.testCopied')==ca
 assert 'Copied!' in page.locator('#copy-ca').inner_text()
 assert not errors,errors
 print('PASS: desktop/mobile layout, all images, 7 active nav links, pre-launch and test-launch config, copy payload/confirmation (clipboard spy), no JS exceptions.')
 b.close()
