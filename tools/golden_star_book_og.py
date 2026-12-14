import asyncio,json
from playwright.async_api import async_playwright
t=open('knyha/data.js').read();B=json.loads(t[t.index('=')+1:].strip().rstrip(';'))
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome')
        pg=await b.new_page(viewport={'width':1200,'height':630})
        for lang,pre in (('uk',''),('en','en/')):
            await pg.goto(f'http://localhost:8765/{pre}index.html?og');await pg.wait_for_timeout(1200)
            await pg.screenshot(path=f'knyha/og/{pre}book.jpg',type='jpeg',quality=88)
            for l in B['laureates']:
                await pg.goto(f'http://localhost:8765/{pre}index.html?og&l={l["slug"]}');await pg.wait_for_timeout(900)
                await pg.screenshot(path=f'knyha/og/{pre}{l["slug"]}.jpg',type='jpeg',quality=86)
        await b.close()
asyncio.run(main())
