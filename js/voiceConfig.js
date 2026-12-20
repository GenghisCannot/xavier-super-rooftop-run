/**
 * Voice Clip Manifest for Xavier's Super Rooftop Run
 * --------------------------------------------------
 * Maps key game events to custom voice recordings stored in `assets/audio/voices/`.
 *
 * HOW TO ENABLE XAVIER'S VOICE CLIPS LATER:
 * 1. Drop `.mp3` (or `.wav`) recordings into `assets/audio/voices/` using the
 *    exact filenames below (or update `file` if you prefer `.wav`).
 * 2. Flip `enabled: true` for each clip you added (or list the filenames in
 *    `assets/audio/voices/manifest.json`).
 *
 * Keeping `enabled: false` for missing files ensures ZERO 404 console spam while
 * automatically falling back to the built-in Web Audio synthesized SFX.
 */

export const VOICE_BASE_PATH = 'assets/audio/voices/';

/** Minimum milliseconds between voice clips so they never overlap chaotically */
export const VOICE_COOLDOWN_MS = 1800;

/** Per-event minimum repeat cooldown (ms) */
export const VOICE_EVENT_COOLDOWN_MS = 3200;

export const VOICE_CONFIG = {
  selectXavier: {
    file: 'select_xavier.mp3',
    enabled: false,
    description: 'Played when tapping Xavier on the Character Select screen (e.g. "I\'m Xavier! Let\'s go!")',
  },
  selectIsaac: {
    file: 'select_isaac.mp3',
    enabled: false,
    description: 'Played when tapping Isaac on the Character Select screen (e.g. "Isaac time!")',
  },
  powerUpVenom: {
    file: 'powerup_venom.mp3',
    enabled: false,
    description: 'Played when Xavier grabs the Black Symbiote Goo Orb and transforms into Venom-Xavier',
  },
  powerUpSpider: {
    file: 'powerup_spider.mp3',
    enabled: false,
    description: 'Played when Isaac grabs the Spider Emblem and transforms into Spider-Isaac',
  },
  suitLost: {
    file: 'suit_lost.mp3',
    enabled: false,
    description: 'Played when bumping a hazard knocks the superhero suit off (e.g. "Whoa! Uh-oh!")',
  },
  pizzaCollect: {
    file: 'pizza_collect.mp3',
    enabled: false,
    description: 'Played when grabbing a Pizza Slice (e.g. "Yummy pizza!")',
  },
  bigGoal: {
    file: 'big_goal.mp3',
    enabled: false,
    description: 'Played when jumping through a Basketball Hoop or AFL Goalposts (e.g. "GOAL! Woo-hoo!")',
  },
  birthdayParty: {
    file: 'birthday_party.mp3',
    enabled: false,
    description: 'Played when the Birthday Party Meter fills up for BIRTHDAY BLAST!',
  },
  grandmaBedtime: {
    file: 'grandma_bedtime.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Grandma saying "Time for bed!"',
  },
  grandpaGemini: {
    file: 'grandpa_gemini.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Hulk Grandpa yelling "Gemini!"',
  },
  maLindaBedtime: {
    file: 'ma_linda_bedtime.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Ma Linda saying "Time for bed!"',
  },
  paKimGemini: {
    file: 'pa_kim_gemini.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Hulk Pa Kim yelling "Gemini!"',
  },
  happyBirthdayXavier: {
    file: 'happy_birthday_xavier.mp3',
    enabled: true,
    description: 'CC0 orchestral superhero Happy Birthday winning music for Xavier',
  },
  xavierBlowCandles: {
    file: 'xavier_blow_candles.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS cheer when Xavier blows out the 4 birthday cake candles',
  },
  danielTigers: {
    file: 'daniel_tigers.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Daniel cheering "Go the Tigers!"',
  },
  krystinaStop: {
    file: 'krystina_stop.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Krystina calling "Stop that, boys!"',
  },
  santaHoHoHo: {
    file: 'santa_hohoho.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Santa Claus laughing "Ho, ho, ho! Merry Christmas!"',
  },
  rudolphMerry: {
    file: 'rudolph_merry.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for Rudolph cheering "Watch my shiny red nose! Merry Christmas!"',
  },
  reindeerDash: {
    file: 'reindeer_dash.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS voice for festive Reindeer cheering "Dashing through the snow! Jingle all the way!"',
  },
  merryChristmasWin: {
    file: 'merry_christmas_win.mp3',
    enabled: true,
    description: 'Gemini 2.5 Flash TTS Merry Christmas victory celebration voice',
  },
};
