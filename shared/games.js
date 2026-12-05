// Catalog of all games for the main menu (index.html).
// title must match Hype.init({title}) of the game. sort = ISO date of the event (newest first in the menu).
// colors = 3 cover colours, dark → mid → accent. newsQuery = Google News search behind the "wait, what?" button.
window.HYPE_GAMES = [
  { slug:'sell-the-lambo', title:'Sell the Lambo', topic:'Bitcoin', date:'Dec 4, 2026', sort:'2026-12-04',
    tagline:'Bitcoin is crashing and your loan is backed by it. Haggle fast, or get liquidated.',
    genre:'Panic sale', emoji:'🏎️', colors:['#1d1206','#5a3a0a','#f7931a'],
    newsQuery:'Bitcoin below $50,000 first time in two years AI encryption fears',
    chips:['Touch','Multi-touch','Mouse','Keyboard'] },

  { slug:'rope-duty', title:'Rope Duty', topic:'Macy’s Parade', date:'Nov 25, 2026', sort:'2026-11-25',
    tagline:'A giant balloon pigeon wants to leave. Hold it down with every finger you have.',
    genre:'Finger Twister', emoji:'🎈', colors:['#1c1140','#4a3a8c','#35e0d0'],
    newsQuery:'Macy\'s Thanksgiving Day Parade postponed Saturday weather',
    chips:['Multi-touch','Keyboard'] },

  { slug:'into-the-bushes', title:'Into the Bushes', topic:'Turkey Pardon', date:'Nov 24, 2026', sort:'2026-11-24',
    tagline:'Feathers skipped his own pardon. Wiggle to waddle, freeze when they look.',
    genre:'Red light, green light', emoji:'🦃', colors:['#173b22','#3f8a45','#f39a2e'],
    newsQuery:'Feathers turkey pardon ran into the bushes White House',
    chips:['Motion','Touch','Mouse','Keyboard'] },

  { slug:'security-training', title:'CEO Security Training', topic:'Nvidia', date:'Nov 23, 2026', sort:'2026-11-23',
    tagline:'Mandatory training, dating-app edition: harmless flirt, or just here for the chips?',
    genre:'Swipe', emoji:'🧥', colors:['#14213d','#2b59c3','#ff3d7f'],
    newsQuery:'Jensen Huang Nvidia resigns returns CEO board',
    chips:['Touch','Swipe','Keyboard'] },

  { slug:'proof-tower', title:'250,000 Pages', topic:'Riemann', date:'Nov 20–23, 2026', sort:'2026-11-22',
    tagline:'An AI proved the Riemann hypothesis. Somebody still has to read it. Start climbing.',
    genre:'Endless jumper', emoji:'📜', colors:['#152a20','#1f3b30','#ffd43b'],
    newsQuery:'Riemann hypothesis AI proof Lean machine-checked 250,000 pages',
    chips:['Touch','Gyro','Keyboard','Mouse'] },

  { slug:'gta-flu', title:'The GTA Flu', topic:'GTA 6', date:'Nov 19, 2026', sort:'2026-11-19',
    tagline:'Call in sick at 7:58 while the game of the decade wails sirens behind you.',
    genre:'Phone panic', emoji:'🤒', colors:['#2a0f57','#b0306b','#ff9e5e'],
    newsQuery:'GTA 6 launch GTA flu calling in sick',
    chips:['Touch','Keyboard','Sound','Vibration'] },

  { slug:'escalator', title:'Escalator Diplomacy', topic:'Summit', date:'Nov 19, 2026', sort:'2026-11-19',
    tagline:'Keep the summit duo upright on an endless escalator. Sabotage and sleeve grabs included.',
    genre:'Balance', emoji:'🛗', colors:['#120a2e','#2b145c','#ff2e4d'],
    newsQuery:'Trump Xi escalator sleeve Shenzhen summit',
    chips:['Touch','Gyro','Keyboard','Mouse'] },

  { slug:'glorified-odometer', title:'Glorified Odometer', topic:'Claude', date:'Nov 17, 2026', sort:'2026-11-17',
    tagline:'Scroll to 100,000. Every number. Land on it exactly.',
    genre:'Scroll speedrun', emoji:'🔢', colors:['#0b0a09','#3a2c14','#ffb224'],
    newsQuery:'Claude count to 100,000 glorified odometer screenshot',
    chips:['Touch','Mouse wheel','Keyboard'] },

  { slug:'pattinson-jobs', title:'He Takes Every Job', topic:'Pattinson', date:'Nov 16, 2026', sort:'2026-11-16',
    tagline:'Grab the job offers before the Brit with the hair and his clones sign every last one.',
    genre:'Tap race', emoji:'🤵', colors:['#0b1230','#2b1d52','#ff4fa3'],
    newsQuery:'Robert Pattinson James Bond Amazon MGM announcement',
    chips:['Touch','Mouse','Sound','Vibration'] },

  { slug:'ram-altman', title:'Ram Altman', topic:'OpenAI', date:'Oct 29, 2026', sort:'2026-10-29',
    tagline:'Slap the greedy cloud hands away before your RAM moves to the cloud.',
    genre:'Whack-a-mole', emoji:'💾', colors:['#15171d','#0d4f33','#4dabf7'],
    newsQuery:'Sam Altman Ram Altman DRAM PCs Musk',
    chips:['Touch','Mouse','Keyboard'] },

  { slug:'wont-leave', title:'He Just Won’t Leave', topic:'World Cup', date:'Jul 19, 2026', sort:'2026-07-19',
    tagline:'Find the man who won’t leave the stage: at weddings, in class photos, on the moon.',
    genre:'Hidden object', emoji:'🏆', colors:['#142a5c','#d7263d','#ffcd3c'],
    newsQuery:'Trump World Cup final trophy ceremony stays on stage Infantino',
    chips:['Touch','Mouse'] },

  { slug:'rm-rf', title:'Are you sure?', topic:'AI agents', date:'Apr 24, 2026', sort:'2026-04-24',
    tagline:'Approve a very polite AI agent’s commands before it does “just a quick tidy-up”.',
    genre:'Terminal reflex', emoji:'🗑️', colors:['#030805','#0b3d1f','#39ff8f'],
    newsQuery:'AI coding agent deletes production database backups nine seconds apology',
    chips:['Touch','Keyboard','Sound','Vibration'] },

  { slug:'punch-plush', title:'A Plushie for Punch', topic:'Punch', date:'Feb 2026', sort:'2026-02-15',
    tagline:'A rejected baby monkey, a plush orangutan, and a match-3 that runs entirely on hugs.',
    genre:'Match-3', emoji:'🦧', colors:['#5a3328','#ee8a3a','#ff7aa8'],
    newsQuery:'Punch baby monkey plush orangutan Japan zoo',
    chips:['Touch','Mouse','Swipe'] },

  { slug:'penguin-greenland', title:'Greenland, I Guess', topic:'Greenland', date:'Jan 23, 2026', sort:'2026-01-23',
    tagline:'A lonely penguin waddles 15,204 km toward Greenland. No knees, many questions.',
    genre:'Endless runner', emoji:'🐧', colors:['#283458','#aebde6','#f7d8df'],
    newsQuery:'White House AI image Trump nihilist penguin Greenland',
    chips:['Touch','Keyboard','Mouse'] },
];
