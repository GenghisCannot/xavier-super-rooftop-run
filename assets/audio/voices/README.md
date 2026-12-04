# Adding Xavier's Voice Recordings

This folder is ready for custom `.mp3` or `.wav` voice recordings of Xavier (and Isaac!).
Right now the game runs 100% on built-in Web Audio cartoon sound effects with zero missing-file errors.

## 1. Record & Name Your Clips

Record short, punchy clips (1–2.5 seconds each works best on mobile!) and save them in **this folder** (`assets/audio/voices/`) using these exact filenames:

| Game Event | Filename | Idea for Xavier to say |
|---|---|---|
| Choose Xavier | `select_xavier.mp3` | *"I'm Xavier! Let's go!"* |
| Choose Isaac | `select_isaac.mp3` | *"Go Isaac!"* |
| Venom Power-Up | `powerup_venom.mp3` | *"WE ARE VENOM! Raaawr!"* |
| Spider-Man Power-Up | `powerup_spider.mp3` | *"Spider-Isaac! Thwip!"* |
| Superhero Suit Knocked Off | `suit_lost.mp3` | *"Whoa! Oopsie!"* |
| Grabbing a Pizza Slice | `pizza_collect.mp3` | *"Yummy pizza!"* |
| Scoring a Basketball Hoop or AFL Goal | `big_goal.mp3` | *"GOAL!! Woo-hoo!"* |
| Filling the Birthday Party Meter | `birthday_party.mp3` | *"Happy Birthday to me! Party time!"* |

> **Using `.wav` instead of `.mp3`?** Totally fine! Either convert to `.mp3` (smaller & faster on iPad), or update the `file` extension in `js/voiceConfig.js` (e.g. `powerup_venom.wav`).

## 2. Enable the Clips You Added

You only need to add the clips you want — any clips you don't record yet will automatically keep using the built-in cartoon sound effects!

**Option A (Fastest):** Add the filenames you dropped in to `assets/audio/voices/manifest.json`:

```json
{
  "available": [
    "select_xavier.mp3",
    "powerup_venom.mp3",
    "pizza_collect.mp3",
    "birthday_party.mp3"
  ]
}
```

**Option B:** Open `js/voiceConfig.js` and flip `enabled: true` on each event you recorded.

## 3. Publish the Update to GitHub Pages

From your project folder:

```bash
git add assets/audio/voices/ js/voiceConfig.js
git commit -m "Add Xavier's custom voice clips!"
git push origin main
```

GitHub Pages will redeploy automatically within ~30–60 seconds!
