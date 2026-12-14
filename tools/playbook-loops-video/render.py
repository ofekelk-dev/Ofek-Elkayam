import asyncio, sys, subprocess
from playwright.async_api import async_playwright
FPS = 30
async def main(stills=None, out='/home/claude/figma/pl-walkthrough.mp4'):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--disable-web-security'])
        pg = await (await b.new_context(viewport={'width': 1600, 'height': 1000}, device_scale_factor=1.2)).new_page()
        await pg.goto('file:///home/claude/figma/video/index.html'); await pg.evaluate('document.fonts.ready'); await pg.wait_for_timeout(300)
        if stills:
            for t in stills:
                await pg.evaluate(f'setTime({t})'); await pg.screenshot(path=f'/tmp/still_{t}.jpg', type='jpeg', quality=80)
            await b.close(); return
        dur = await pg.evaluate('DURATION'); n = int(dur * FPS)
        enc = subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-',
            '-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart',out], stdin=subprocess.PIPE)
        for i in range(n):
            await pg.evaluate(f'setTime({i / FPS})')
            enc.stdin.write(await pg.screenshot(type='jpeg', quality=92))
        enc.stdin.close(); enc.wait(); await b.close(); print('frames', n)
args = sys.argv[1:]
asyncio.run(main([float(a) for a in args] if args else None))
