# Sidestep Dash

**A three-lane running game you play with your whole body.** Step left or right in front of your webcam and the runner changes lane with you. Dodge what's in the way, collect pearls, and catch your ride before it leaves.

### [Play it in your browser](https://sylvia-w-ang.github.io/sidestep-dash/)

Nothing to install and no account needed. No camera? Arrow keys and swipes work too.

![The start screen, with the map picker beside the runner on the seaside pier](images/menu.jpg)

## Contents

- [How to play](#how-to-play)
- [Maps](#maps)
- [Rules and scoring](#rules-and-scoring)
- [Camera tips and fixes](#camera-tips-and-fixes)
- [Privacy](#privacy)
- [Run it on your computer](#run-it-on-your-computer)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Change the game](#change-the-game)
- [Credits and licences](#credits-and-licences)

## How to play

1. Open the game, pick a map and a pace, then choose **Play with camera** and allow the camera.
2. Stand about 2 metres back, in the middle of the picture, with room to step to both sides.
3. Hold still while the game finds your centre and counts down.
4. Step left or right to change lane. Step back to the middle to return to the centre lane.

| Action | Camera | Keyboard | Touch |
|---|---|---|---|
| Change lane | Step left or right | <kbd>←</kbd> <kbd>→</kbd> or <kbd>A</kbd> <kbd>D</kbd> | Swipe left or right |
| Pause | Step out of view | <kbd>P</kbd> or <kbd>Esc</kbd> | **Pause** button |
| Carry on | Step back into view | <kbd>P</kbd> or <kbd>Esc</kbd> | **Keep running** button |
| Play again after losing | Raise both hands | **Run again** button | **Run again** button |
| Next map after winning | Raise both hands | **Next map** button | **Next map** button |

The runner also copies your arms when you lift them.

## Maps

Every map has the same rules and its own scenery, obstacles, music, outfit and finish. The sky changes as you run through its six areas. Each link opens the game on that map.

| Map | You catch | Areas, in order |
|---|---|---|
| [Seaside pier](https://sylvia-w-ang.github.io/sidestep-dash/#pier) | Ferry | Beach huts, Fishing harbour, Funfair, Pier gardens, Lighthouse rocks, Ferry dock |
| [Snowy peaks](https://sylvia-w-ang.github.io/sidestep-dash/#snow) | Cable car | Pine village, Frozen lake, Ski slopes, Ice caves, High pass, Cable car station |
| [Desert canyon](https://sylvia-w-ang.github.io/sidestep-dash/#desert) | Hot-air balloon | Market town, Palm oasis, Painted dunes, Red canyon, Old ruins, Balloon field |
| [Rooftop city](https://sylvia-w-ang.github.io/sidestep-dash/#city) | Airship | Laundry roofs, Garden terraces, Brick stacks, Neon quarter, Tower tops, Airship dock |
| [Moon base](https://sylvia-w-ang.github.io/sidestep-dash/#moon) | Rocket | Landing bay, Dome gardens, Crater field, Crystal mine, Signal station, Launch pad |

| | |
|---|---|
| ![Seaside pier](images/pier.jpg) | ![Snowy peaks](images/snow.jpg) |
| ![Desert canyon](images/desert.jpg) | ![Rooftop city](images/city.jpg) |
| ![Moon base](images/moon.jpg) | |

## Rules and scoring

**Goal:** reach the ride at the end of the route before you lose three lives. The bar at the top shows how far is left.

**Pace:** a full run takes a little over four minutes at any pace. You speed up all the way to the finish.

| Pace | Distance | Speed, start to finish |
|---|---|---|
| Stroll | 5,000 m | 11 to 28 m/s |
| Jog | 7,000 m | 14 to 40 m/s |
| Sprint | 9,000 m | 18 to 50 m/s |

**Getting hit** costs one life and about a quarter of your speed, which builds back up.

**Score**

| For | Points |
|---|---|
| Each metre | 1 |
| Each pearl | 10 |
| Reaching the finish | 250, plus 100 for each life left |

Your best score on each map is saved on your device and shown in the top left box while you play. Each device, and each browser on it, keeps its own.

**Bonuses:** each one appears three times in a run.

| Bonus | What it does |
|---|---|
| Life ring | Gives back a life, or 15 pearls if you have all three |
| Magnet | Pulls in pearls for 10 seconds |
| Kite | Doubles pearls for 10 seconds |
| Bubble | Blocks the next hit |
| Starfish | Gives 15 pearls |

**No repeats:** within a run, no two obstacles or buildings look the same, no sequence of four rows comes up twice, and the music never replays a bar. There is always a free lane within one step of the last one.

## Camera tips and fixes

| Problem | Try this |
|---|---|
| Lanes change too easily, or not easily enough | Move **Step size needed** on the start screen |
| Lanes feel off-centre | Pause, then choose **Find my centre again** |
| The game keeps losing you | Add light in front of you, step back so your shoulders and hips show, and keep other people out of the picture |
| "The camera is blocked" | Allow the camera for the site in your browser's settings, then try again |
| "Another app may be using the camera" | Close video calls and other camera apps |
| Body tracking is slow to load | The first camera game downloads about 15 MB |

Clear some floor space and check for things you could trip on before you start.

## Privacy

- Body tracking runs entirely in your browser. Video is never recorded or sent anywhere.
- Scores and settings are saved only in your browser.
- The page loads its two fonts from Google Fonts. Everything else comes with the site.

## Run it on your computer

You need [Git](https://git-scm.com) and [Python 3](https://www.python.org). There is no build step.

```bash
git clone https://github.com/Sylvia-w-ang/sidestep-dash.git
```

```bash
python3 -m http.server 8000 -d sidestep-dash
```

Then open <http://localhost:8000>. Opening `index.html` directly as a file won't work, because browsers block its scripts there. Browsers also allow the camera only on `localhost` or `https://` addresses.

To host your own copy, put the folder on any `https` web host. On GitHub Pages, go to **Settings > Pages**, choose **Deploy from a branch**, then pick `main` and `/ (root)`.

## How it works

1. **Seeing you.** MediaPipe's pose model finds your shoulders, hips and arms in each camera frame.
2. **Finding your centre.** The game notes where you stand and how wide your body looks, so it works at different distances.
3. **Choosing a lane.** Moving far enough from your centre changes lane. Changing takes a bigger step than staying does, so you don't flicker between lanes.
4. **Laying the course.** The whole route is planned before the run starts, with a reachable free lane in every row.
5. **Drawing the world.** three.js draws the scene, which is built just ahead of you and cleared away behind you. The scenery and sound are all made in code, with no model, picture or audio files.

## Project structure

```text
sidestep-dash/
├── index.html          Page and menus
├── style.css           Layout and look of the menus and top bar
├── images/             Screenshots for this README
├── js/
│   ├── game.js         Rules, screens, controls and scoring
│   ├── tracker.js      Webcam, body tracking and lane choice
│   ├── world.js        Draws whichever map it is given
│   ├── props.js        Obstacles, bonuses and runner shared by the maps
│   ├── shapes.js       Colours and building blocks
│   ├── audio.js        Sound effects and music
│   └── maps/
│       ├── index.js    List of maps, in play order
│       ├── pier.js
│       ├── snow.js
│       ├── desert.js
│       ├── city.js
│       └── moon.js
└── vendor/             three.js and MediaPipe
```

## Change the game

| To change | Edit |
|---|---|
| Route length, speed or gaps between rows | `PACE` in `js/game.js` |
| Number of lives | `LIVES` in `js/game.js` |
| Default step size | The `0.55` next to `reach` in `js/game.js` |
| A map's colours, areas, obstacles or music | Its file in `js/maps/` |

**After changing any file**, raise every `v=` number in `index.html` to the same new number, for example with find and replace. Browsers then fetch all the new files together instead of mixing them with saved old ones.

**To add a map:**

1. Copy a file in `js/maps/` and give it a new `id`, `name` and `ride`.
2. Change its areas, scenery, obstacles, finish and outfit. Keep six areas.
3. Import it and add it to the list in `js/maps/index.js`, and add its file to the import map in `index.html`. It then appears on the start screen.

## Credits and licences

| Used here | Version | Licence |
|---|---|---|
| [three.js](https://threejs.org) | 0.170.0 | [MIT](vendor/three-LICENSE.txt) |
| [MediaPipe Tasks Vision](https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker) and Pose Landmarker Lite | 0.10.21 | [Apache 2.0](vendor/mediapipe/LICENSE.txt) |
| [Chango](https://fonts.google.com/specimen/Chango) and [Figtree](https://fonts.google.com/specimen/Figtree) | Google Fonts | SIL Open Font License |

The game's own code doesn't have a licence yet.
