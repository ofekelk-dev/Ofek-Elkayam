# Playbook Loops walkthrough video

Source for `src/assets/playbook-loops/interaction.mp4`: a coded Playbook Designer prototype
(new SecOps dark theme) driven by a deterministic timeline, rendered frame by frame.

- `build.py` – shared UI pieces (colors, icons, nodes, panels)
- `video_page.py` – generates `video/index.html` (the prototype page)
- `timeline.js` – the script: `setTime(t)` renders the exact state at second `t`.
  Edit `MOVES` (cursor paths), `CLICKS` and the timed state changes to adjust the story.
- `render.py` – opens the page in headless Chrome, steps the clock at 30 fps and encodes
  a 1920×1200 H.264 MP4 with ffmpeg.

Requirements: Python 3, `pip install playwright`, Chrome/Chromium, ffmpeg.
Paths in the scripts point to the original workspace; adjust them before re-running.
