import sys,asyncio
from playwright.async_api import async_playwright
pages=sys.argv[1:]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        for path in pages:
            for w in (360,412,1280):
                pg=await b.new_page(viewport={'width':w,'height':800}); errs=[]
                pg.on('pageerror',lambda e:errs.append(str(e)))
                await pg.goto('http://localhost:8765/'+path); await pg.wait_for_timeout(500)
                for lg in ['uk','de','en','fr']:
                    await pg.evaluate(f"typeof setLang=='function'&&setLang('{lg}')"); await pg.wait_for_timeout(250)
                    sw=await pg.evaluate("document.documentElement.scrollWidth")
                    small=await pg.evaluate("[...document.querySelectorAll('.ln')].filter(e=>e.offsetParent&&parseFloat(getComputedStyle(e).fontSize)<12).map(e=>e.textContent.slice(0,30))")
                    if sw>w or small: print(path,w,lg,'sw',sw,small[:3])
                if errs: print(path,w,'ERR',errs[:2])
                if w==412: await pg.screenshot(path=f'/home/claude/work/shot_{path.strip("/").replace("/","_")}.png')
                await pg.close()
        await b.close()
asyncio.run(main())
print('done')
