# Sidestep Dash

Play it: https://sylvia-w-ang.github.io/sidestep-dash/

A three-lane runner you play by stepping left and right in front of a webcam. Five maps, one set of rules: Seaside pier, Snowy peaks, Desert canyon, Rooftop city and Moon base. Reach the ride waiting at the end before you lose three lives; a bar at the top shows how far is left. Static site, no build step.

    python3 -m http.server 8000    # then open http://localhost:8000

Browsers only allow the camera on `https://` or `localhost`, so opening `index.html` as a file will not work.

- `js/game.js`: rules, screens, controls. Course length and speeds are in `PACE`.
- `js/tracker.js`: webcam, pose model, calibration, lane choice.
- `js/maps/`: one file per map (colours, sky, path, obstacles, buildings, finish, outfit, music). Add `#snow`, `#desert`, `#city` or `#moon` to the address to open on that map.
- `js/world.js`: draws whichever map it is given. `js/shapes.js`: building blocks. `js/props.js`: things all maps share. `js/audio.js`: sounds and music.

Within a run nothing is dealt twice: each obstacle and building is a new pairing of kind, colours and topping, no four rows in a row recur, and the music never replays a bar.

- `vendor/`: three.js 0.170.0 (MIT) and MediaPipe Tasks Vision 0.10.21 with the Pose Landmarker Lite model (Apache 2.0).
