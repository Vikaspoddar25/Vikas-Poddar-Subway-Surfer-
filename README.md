# Jaipur Rush · Vikas Poddar

**[Play Jaipur Rush in your browser](https://jaipur-rush-vp-7429.vikas-poddar-0987.chatgpt.site/)**

Run through Jaipur as Vikas Poddar. Switch between three lanes, dodge moving traffic, jump barriers and slide under signs. Collect coins and pick up the magnet to attract coins from nearby lanes for eight seconds. The pace increases as you run. Try to beat your best distance.

The game is public on ChatGPT Sites. Open the link on a phone or computer without downloading anything.

## Preview

| Start screen | Opening run | Camera turn |
| :---: | :---: | :---: |
| ![Vikas on the start screen](docs/Vikas-Start-Screen.jpg) | ![Running past Hawa Mahal](docs/Vikas-Run.jpg) | ![Side view during the run](docs/Vikas-Profile.jpg) |

## Controls

| Action | Touch | Keyboard |
| --- | --- | --- |
| Start or resume | Tap the green button | Enter or Space |
| Change lanes | Swipe left or right | ← / → or A / D |
| Jump | Swipe up | ↑, W or Space |
| Slide | Swipe down | ↓ or S |
| Pause | Tap pause | P or Escape |

Use the speaker button to toggle sound. The browser stores your best distance locally. The optional **Use my photo** feature applies a face in the current tab only. It does not change the public character. The bundled character uses a reconstructed likeness.

## The route and character

The route is a stylized interpretation of Jaipur with Hawa Mahal, Jal Mahal, markets, pedestrians, motorcycles, cars and auto-rickshaws. It is designed for continuous play rather than navigation. The camera turns from the runner’s face to a chase view.

Three.js renders the streets and articulated character with WebGL. The game streams street blocks, blends running and lane-change movements, and renders reflections on the road. Reduced-motion preferences disable camera roll and speed blur. A canvas fallback uses rendered stride frames when WebGL is unavailable.

## Run locally

Use Git and Python 3. No package installation, build step, API key or database is required.

```sh
git clone https://github.com/Vikaspoddar25/Vikas-Poddar-Subway-Surfer-.git
cd Vikas-Poddar-Subway-Surfer-
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [localhost:8000](http://localhost:8000/) in a current browser. Use HTTP so the browser can load the character textures. For full 3D graphics, enable hardware acceleration.

## Project files

| Path | Purpose |
| --- | --- |
| [dist/index.html](dist/index.html) | Interface, controls, scoring, collisions, sound, embedded background and font, canvas fallback |
| [dist/city.js](dist/city.js) | 3D scene, runner geometry, animation, camera, landmarks and effects |
| [dist/three.js](dist/three.js) | Bundled Three.js r160 |
| `dist/vikas-*.png`, `dist/stride*.png` | Character textures, menu render and fallback frames |
| [models/Vikas-Poddar.glb](models/Vikas-Poddar.glb) | Standalone animated model export for 3D viewers. The game builds its character in city.js. |
| [.openai/hosting.json](.openai/hosting.json) | ChatGPT Sites project and static directory |
| [docs](docs/) | Mobile browser screenshots |

## Release process

The public game is hosted on [ChatGPT Sites](https://jaipur-rush-vp-7429.vikas-poddar-0987.chatgpt.site/). The [GitHub main branch](https://github.com/Vikaspoddar25/Vikas-Poddar-Subway-Surfer-/tree/main) tracks the source and assets. Publishing to Sites and pushing to GitHub are separate steps.

1. Serve `dist/` locally. Test start, swipes, keyboard controls, collision, restart, pause and resume on a phone-sized viewport and desktop.
2. Refresh affected screenshots and the model export when the character changes.
3. Publish the tested static directory to the existing Sites project and push the corresponding files to GitHub. Verify both the live link and remote commit.

## Credits

Jaipur Rush features Vikas Poddar. Three.js is distributed under the [MIT license](dist/LICENSE.txt). The embedded Bangers font includes its SIL Open Font License in index.html. These dependency licenses apply to their respective components.
