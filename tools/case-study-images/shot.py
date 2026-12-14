import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch()
        pg=await b.new_page(viewport={'width':1600,'height':1067},device_scale_factor=1.5)
        for n in sys.argv[1:]:
            await pg.goto(f'file:///home/claude/csimg/{n}.html'); await pg.wait_for_timeout(300)
            await pg.locator('.frame').screenshot(path=f'/home/claude/csimg/{n}.png')
        await b.close()
asyncio.run(main())
