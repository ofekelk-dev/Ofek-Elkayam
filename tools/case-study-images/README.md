# Playbook Loops case-study images

The product UI in these images is reconstructed in HTML (no exports from the real product). Steps use the product's proportions: one fixed size (196×112, about 1.75:1), and body text wraps to three lines with an ellipsis.

- `make.py`: cover, designing-for-complexity and simulator screens
- `make_ai.py`: the three "Playbooks today" visuals
- `shot.py <name> ...`: renders each HTML file to PNG at 1.5×

Both builders import the shared component helpers from `../playbook-loops-video/build.py`. Change the `sys.path` line if you move the folders. Convert the PNG to WebP and copy it into `src/assets/playbook-loops/`.
