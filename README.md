# Apni Gully · Mohalla Madness

**[Play in your browser](https://apni-gully-party.outstandinglyric16.chatgpt.site) · [Watch the 40-second demo](https://drive.google.com/file/d/1O80TLWlDma1vnLJk8xiU9JhJf-vN3hNz/view) · [Player guide](docs/HOW-TO-PLAY.md)**

Can you outrun Sharma Ji’s dog, finish Mummy’s shopping and still make it to the wedding buffet? Five arcade games turn everyday moments in a Delhi neighbourhood into one score chase. Each round lasts up to 60 seconds.

![Holi Battle in action, with a spray of colour across a Delhi market](docs/round-3.jpg)

## Your first round

1. Open **[Apni Gully](https://apni-gully-party.outstandinglyric16.chatgpt.site)** in a recent browser. No account, installation or payment is required.
2. Pick **Easy** and tap **Player** to choose a character. A made-up nickname is optional.
3. Select **Sharma Ji Ka Kutta** and start running. Use a biscuit when a dog gets close.
4. Try **Play all five** for a score out of 500. Pass the device to a friend and compare scores, or share a result after the game. This is a single-player arcade with computer-controlled rivals.

| Game | Goal | Action |
| --- | --- | --- |
| [Sharma Ji Ka Kutta](docs/HOW-TO-PLAY.md#1-sharma-ji-ka-kutta) | Stay ahead of the dogs | Drop a biscuit |
| [Mummy Ka Order](docs/HOW-TO-PLAY.md#2-mummy-ka-order) | Buy the list in order and get home | Buy or deliver |
| [Holi Battle](docs/HOW-TO-PLAY.md#3-holi-battle) | Chain hits while dodging colour | Hold to spray |
| [Mummy Aa Rahi Hai](docs/HOW-TO-PLAY.md#4-mummy-aa-rahi-hai) | Sneak in gaming time between inspections | Hold to play, release to study |
| [Shaadi Ka Buffet](docs/HOW-TO-PLAY.md#5-shaadi-ka-buffet) | Serve a varied plate before the food runs out | Collect or serve |

## Controls

| Device | Movement | Action | Pause and screen |
| --- | --- | --- | --- |
| Phone or tablet | Drag the fixed left stick | Tap or hold the gold button | Tap pause or the fullscreen icon. Landscape gives you a wider view. |
| Laptop or desktop | WASD, arrows or mouse drag | Space or the on-screen button | Esc pauses. F toggles fullscreen. Use +, − and 0 for zoom and fit. |

The bedroom round only uses the action button. Fullscreen and vibration depend on browser support. When native fullscreen is unavailable, the game can expand within the browser window.

## Run your own copy

With Git and Python 3 installed, run these commands in a terminal.

```sh
git clone https://github.com/Rohitkr2510/Apni-Gully.git
cd Apni-Gully
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost on port 8000](http://127.0.0.1:8000/). On Windows, use `py -m http.server 8000 --bind 127.0.0.1` for the last command. Press Ctrl+C to stop the server.

The game is plain HTML, CSS and JavaScript with Canvas 2D. It needs no build step, API keys or backend. Keep the `audio/` directory next to `index.html` and use an HTTP server so the browser can load the sound effects.

## Project notes

- [How to play, scoring, power-ups and screenshots](docs/HOW-TO-PLAY.md)
- [Source layout, test commands, deployment and troubleshooting](docs/DEVELOPMENT.md)
- [Credits and asset notes](docs/CREDITS.md)

Created by **[Rohit Kumar Mahato](https://github.com/Rohitkr2510)** for the Astra 6.3 Game Builders Challenge.
