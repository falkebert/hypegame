// Catalog of all games for the main menu (index.html).
// title must match the title inside the game. sort = ISO date, newest first in the menu (never shown).
// colors = 3 cover colours, dark → mid → accent (used when there is no picture, and for spine and disc).
// Optional pictures, portrait 4:5 (e.g. 1200×1500 px, WebP/JPG), stored in shared/covers/:
//   cover:'shared/covers/<slug>.webp'          picture on the front of the case
//   coverTitle:true                            lays the title over it as text (leave out if the picture has it)
//   inside:'shared/covers/<slug>-inside.webp'  picture on the left page of the opened case (replaces tagline + chips)
//   insideTitle:true                           same for the inside picture
window.HYPE_GAMES = [
  { slug:'compute-clicker', title:'Compute Clicker', topic:'AI race', sort:'2026-12-12',
    tagline:'Start with a calculator. End with the universe. Keep clicking.',
    genre:'Idle clicker', emoji:'🧮', colors:['#17130a','#6b4a0c','#f59e0b'],
    chips:['Touch','Mouse','Music'] },

  { slug:'security-training', title:'CEO Security Training', topic:'Nvidia', sort:'2026-11-23',
    tagline:'Mandatory training, dating-app edition: harmless flirt, or just here for the chips?',
    genre:'Swipe', emoji:'🧥', colors:['#14213d','#2b59c3','#ff3d7f'],
    chips:['Touch','Swipe','Keyboard'] },

  { slug:'pattinson-jobs', title:'He Takes Every Job', topic:'Pattinson', sort:'2026-11-16',
    tagline:'Get a job at 16. Still have one at 100. He has other plans.',
    genre:'Tap defense', emoji:'🤵', colors:['#0b1230','#2b1d52','#ff4fa3'],
    chips:['Touch','Mouse','Sound','Vibration'] },

  { slug:'borderline-genius', title:'Borderline Genius', topic:'Geography', sort:'2026-10-18',
    tagline:'Flags, capitals, outlines and neighbors. Travel the world one border at a time.',
    genre:'Geo quiz', emoji:'🌍', colors:['#14213d','#17a673','#ffc533'],
    chips:['Touch','Mouse','Keyboard'] },
];
