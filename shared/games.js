// Catalog of all games for the main menu (index.html).
// title must match the title inside the game. sort = ISO date, newest first in the menu (never shown).
// colors = 3 cover colours, dark → mid → accent (used when there is no picture, and for spine and disc).
// Optional pictures, portrait 4:5 (e.g. 1200×1500 px, WebP/JPG), stored in shared/covers/:
//   cover:'shared/covers/<slug>.webp'          picture on the front of the case
//   coverTitle:true                            lays the title over it as text (leave out if the picture has it)
//   inside:'shared/covers/<slug>-inside.webp'  picture on the left page of the opened case (replaces tagline + chips)
//   insideTitle:true                           same for the inside picture
//   disc:'shared/covers/<slug>-disc.webp'      cover without any text, black and white, square (640×640); faint print on the disc
//   font:"400 1em 'Some Font'"                 CSS font of the title on the cover, reused on the spine (load it in index.html)
window.HYPE_GAMES = [
  { slug:'2217th', title:'2217th', topic:'Evolution', sort:'2026-12-18',
    tagline:'Four billion years of evolution, squeezed onto sixteen squares.',
    genre:'Merge puzzle', emoji:'🧬', colors:['#4A1B0C','#B5482A','#F2C98A'],
    cover:'shared/covers/2217th.webp', disc:'shared/covers/2217th-disc.webp',
    font:"900 1.05em 'Playfair Display', serif",
    chips:['Swipe','Arrow keys','WASD'] },

  { slug:'compute-clicker', title:'Compute Clicker', topic:'AI race', sort:'2026-12-12',
    tagline:'Start with a calculator. End with the universe. Keep clicking.',
    genre:'Idle clicker', emoji:'🧮', colors:['#15181c','#2c3138','#ff7a45'],
    cover:'shared/covers/compute-clicker.webp', disc:'shared/covers/compute-clicker-disc.webp',
    font:"400 .94em ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    chips:['Touch','Mouse','Music'] },

  { slug:'borderline-genius', title:'Borderline Genius', topic:'Geography', sort:'2026-10-18',
    tagline:'Flags, capitals, outlines and neighbors. Travel the world one border at a time.',
    genre:'Geo quiz', emoji:'🌍', colors:['#f2a01e','#ffc533','#ff5a44'],
    cover:'shared/covers/borderline-genius.webp', disc:'shared/covers/borderline-genius-disc.webp',
    font:"400 1.1em 'Bagel Fat One', sans-serif",
    chips:['Touch','Mouse','Keyboard'] },
];

// Archived: not in the menu, the files stay in games/. Move an entry back up to show it again.
window.HYPE_ARCHIVE = [
  { slug:'security-training', title:'CEO Security Training', topic:'Nvidia', sort:'2026-11-23',
    tagline:'Mandatory training, dating-app edition: harmless flirt, or just here for the chips?',
    genre:'Swipe', emoji:'🧥', colors:['#14213d','#2b59c3','#ff3d7f'],
    chips:['Touch','Swipe','Keyboard'] },

  { slug:'pattinson-jobs', title:'He Takes Every Job', topic:'Pattinson', sort:'2026-11-16',
    tagline:'Get a job at 16. Still have one at 100. He has other plans.',
    genre:'Tap defense', emoji:'🤵', colors:['#0b1230','#2b1d52','#ff4fa3'],
    chips:['Touch','Mouse','Sound','Vibration'] },
];
