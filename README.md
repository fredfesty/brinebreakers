# Brinebreakers

A violent team sport on the sea floor, in 3D. One player, or two on the same machine. **Play it: https://fredfesty.github.io/brinebreakers/**

![Title](docs/title.jpg)

Six a side. Throw the storm pearl into the other side's maw. Every completed pass raises the surge, and a goal goes from 3 points to 5, 8 and 12. Hits crack shell armour; break it all and that player is out for a while. Four leagues, each one deeper: the Shallows, the Reef, the Trench and the Abyss.

| | |
|---|---|
| ![Shallows](docs/shallows.jpg) | ![Reef](docs/reef.jpg) |
| ![Trench](docs/trench.jpg) | ![Abyss](docs/abyss.jpg) |

## Controls

| | Move | Throw / tackle | Pass / switch player |
|---|---|---|---|
| One player | Arrows or WASD | Space | Shift |
| Two players, first | WASD | Space or F | G or V |
| Two players, second | Arrows | K or Enter | L or right Shift |
| Gamepad | Stick | A | X |

Tap throw for a flat throw, hold it for a lob. P or Escape pauses, M turns the sound off. With two players and one gamepad, the gamepad is the second player.

## How it is made

No libraries, no image or sound files. `index.html` is the whole game: models are sculpted in code (`tools/models`), music and effects are synthesised when the page loads (`src/audio/synth.js`), and the rules live apart from the graphics (`src/sim`). The renderer comes from Karapax.

```
node tools/bake.mjs      # sculpt the models that changed
node tools/build.mjs     # write index.html
node tools/fuzz.mjs      # random input against the rules
node tools/season.mjs    # play careers with a pretend person
node tools/screens.mjs out   # picture of every screen (needs Chrome)
node tools/live.mjs      # real key presses in a real page
```

Fonts: Dela Gothic One and Familjen Grotesk, both under the SIL Open Font License.
