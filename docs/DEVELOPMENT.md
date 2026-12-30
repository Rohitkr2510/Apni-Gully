# Running, testing and hosting

[Player guide](HOW-TO-PLAY.md) · [Project home](../README.md)

## Source layout

| Location | Purpose |
| --- | --- |
| [index.html](../index.html) | Complete static game, including styles, canvas artwork, input, simulation, audio and scorecards |
| [audio](../audio) | Six music tracks and six short effects, served relative to the game page |
| [tests](../tests) | Deterministic Node.js checks that load the game directly from the HTML |
| [docs](.) | Player guide, gameplay frames and credits |

Start with the [local server instructions](../README.md#run-your-own-copy). The page uses a 960 × 540 world and a responsive viewport. Search the source for these functions when making changes.

| Function | Responsibility |
| --- | --- |
| `sizeControls`, `steer`, `grab` | Position controls and track independent movement and action pointers |
| `intro`, `start`, `pause`, `finish` | Round lifecycle, instructions, pause and results |
| `frame`, `update`, `draw` | Advance time in small steps and render the current scene |
| `director`, `runHazards`, `stages` | Difficulty scaling, moving obstacles, warnings and power-ups |
| `bedroom` | Inspection timing, scoring and rendering for the fourth game |
| `music`, `cue`, `feedback` | Audio playback and visual or vibration feedback |

## Automated checks

Use Node.js 24, the version used for verification. No package installation is needed. From the repository root, run the quick suite first.

```sh
node tests/run.cjs
```

For a longer simulation, run the stress suite.

```sh
node tests/run.cjs --stress
```

| Script | Coverage |
| --- | --- |
| `edge.cjs` | Hazard warnings, collisions, protection and near misses |
| `bedtime.cjs` | Bedroom timing, saves and final inspections |
| `stick.cjs` | Pointer handling, simultaneous actions, cancellation, rotation and pause |
| `playtests.cjs` | Scripted movement and scoring across four difficulties |
| `regress.cjs` | Power-ups, budgets, party progression, scores, replay and reset |

The quick regression uses 4 five-round runs at a 1/60-second timestep. Stress mode runs 1,000 five-round runs at a coarser 0.25-second timestep. Some tests place the player on a pickup or temporarily grant immunity. They check game logic and cannot establish real-device performance or how difficult the game feels.

The test harness executes the inline game script with simulated browser APIs. Run it only on trusted code. If a refactor changes the names or boundaries used by the test harness, update the extraction code too.

## Browser release checks

1. Open the deployed URL in a private window and start a round without signing in.
2. Scroll to Shaadi Ka Buffet on a narrow phone. Return to the menu and verify the card is still visible.
3. Test simultaneous movement and action, then release each finger separately. Verify the character stops when the stick is released.
4. Rotate in both directions, try Fit and fullscreen, and verify the controls stay clear of the playfield.
5. Check sound after a user gesture, pause and resume, play all five rounds, and replay from the final scorecard.
6. Reload and check saved preferences, difficulty and best scores. Test with storage disabled as well.

## Hosting

Copy `index.html` and the complete `audio/` directory into the same public site root. A static HTTP or HTTPS server is sufficient. Preserve filenames and case. The documentation and tests can stay outside the server root. HTTPS is recommended for browser sharing and clipboard support.

The [live game](https://apni-gully-party.outstandinglyric16.chatgpt.site) is hosted separately. Pushing to this repository does not automatically update that site.

## Troubleshooting

- **No sound** — Start a round with a click or tap. Check the in-game mixer and browser volume. Verify the server returns the MP3 files from the relative audio path.
- **Small view** — Rotate the phone, switch from Fit to Fill where available, or use the fullscreen button. Some browsers keep their navigation bars visible.
- **Missing records** — Scores, preferences, player selection, nickname and unlocks use local browser storage. Another browser, a different host, private browsing or clearing site data can change what is available.
- **No vibration** — Browser and device support varies. Visual hit and pickup feedback remains available.
