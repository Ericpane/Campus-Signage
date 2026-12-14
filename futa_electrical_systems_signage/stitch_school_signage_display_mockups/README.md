# SESE Announcement Board: interactive prototype

Open **index.html** in any modern browser (double-click it). No server, no install and no internet connection are needed.

## What is in the folder

| Path | What it is |
|---|---|
| `index.html` | Hub: live previews of every screen, a 16:9 / 9:16 switch, links to specs and components |
| `1._main_announcement_*` to `4._reverse_polarity_test_*` | The four signage screens, landscape (`16_9`) and portrait (`9_16`) |
| `player_16_9`, `player_9_16` | The loop: screen 1, then screen 2 |
| `signage_spec_token_annotation`, `components/` | Spec sheet and component sheets |
| `assets/` | Shared CSS, fonts and JavaScript used by every page |
| `tools/` | Only needed to rebuild `assets/css/tailwind.css` |

Every link is relative, so the folder can be moved, copied, zipped or put on a web server without editing anything.
Keep the folders together; do not move a page out of its folder.

## Using it

Move the pointer to show the navigation bar. Keyboard shortcuts on any screen:

| Key | Action |
|---|---|
| 1 to 4 | Open screen 1 to 4 |
| ← → | Previous / next screen (in the player: previous / next slide) |
| P | Player |
| O | Switch between 16:9 and 9:16 |
| H | Hub |
| F | Full screen (stays on while you move between pages) |
| M | Hide or show the navigation bar |
| R | Replay the entrance |
| Space | Pause / resume (player) |
| ? | Show the key list |

For a lobby display, open `player_16_9/code.html` (or `player_9_16`) in the browser's fullscreen or kiosk mode.
The frame is scaled to fit whatever screen it is on; on a 1920x1080 display the scale is exactly 1.
