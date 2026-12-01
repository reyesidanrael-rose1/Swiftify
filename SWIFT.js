const SONGS = [
  {
    id: 1,
    slug: "lavender haze",
    title: "Lavender Haze",
    artist: "Taylor Swift",
    era: "Midnights",
    duration: "3:22",
    audioSrc: "lavender-haze.mp3",
    cover: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
    accent: "#c084fc",
    gradient: "linear-gradient(135deg, #3b1d5e 0%, #1e1633 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "Meet me at midnight..." },
      { time: 28, text: "Staring at the ceiling with you" },
      { time: 33, text: "Oh, you don't ever say too much" },
      { time: 41, text: "And you don't really read into" },
      { time: 47, text: "My melancholia" },
      { time: 55, text: "I've been under scrutiny (Yeah, oh, yeah)" },
      { time: 59, text: "You handle it beautifully (Yeah, oh, yeah)" },
      { time: 62, text: "All this shit is new to me (Yeah, oh, yeah)" },
      { time: 68, text: "I feel the lavender haze creeping up on me" },
      { time: 74, text: "Surreal, I'm damned if I do give a damn what people say" },
      { time: 81, text: "No deal, the 1950s shit they want from me" },
      { time: 88, text: "I just wanna stay in that lavender haze" },
      { time: 102, text: "All they keep asking me is if I'm gonna be your bride" },
      { time: 109, text: "The only kinda girl they see is a one-night or a wife" },
      { time: 117, text: "I find it dizzying, they're bringing up my history" },
      { time: 121, text: "But you weren't even listening" },
      { time: 125, text: "I feel the lavender haze creeping up on me" },
      { time: 131, text: "Surreal, I'm damned if I do give a damn what people say" },
      { time: 138, text: "No deal, the 1950s shit they want from me" },
      { time: 145, text: "I just wanna stay in that lavender haze" },
      { time: 158, text: "Talk your talk and go viral" },
      { time: 162, text: "I just need this love spiral" },
      { time: 165, text: "Get it off your chest, get it off my desk" },
      { time: 173, text: "I feel the lavender haze creeping up on me" },
      { time: 186, text: "I just wanna stay in that lavender haze" }
    ]
  },
  {
    id: 2,
    slug: "love story",
    title: "Love Story (Taylor's Version)",
    artist: "Taylor Swift",
    era: "Fearless",
    duration: "3:55",
    audioSrc: "love-story.mp3",
    cover: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
    accent: "#fbbf24",
    gradient: "linear-gradient(135deg, #5c4012 0%, #2b2110 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Acoustic Intro ♪" },
      { time: 16, text: "We were both young when I first saw you" },
      { time: 20, text: "I close my eyes and the flashback starts" },
      { time: 24, text: "I'm standing there on a balcony in summer air" },
      { time: 32, text: "See the lights, see the party, the ball gowns" },
      { time: 36, text: "See you make your way through the crowd and say, 'Hello'" },
      { time: 43, text: "Little did I know" },
      { time: 48, text: "That you were Romeo, you were throwing pebbles" },
      { time: 52, text: "And my daddy said, 'Stay away from Juliet'" },
      { time: 56, text: "And I was crying on the staircase" },
      { time: 59, text: "Begging you, 'Please don't go,' and I said" },
      { time: 64, text: "Romeo, take me somewhere we can be alone" },
      { time: 68, text: "I'll be waiting, all there's left to do is run" },
      { time: 72, text: "You'll be the prince and I'll be the princess" },
      { time: 76, text: "It's a love story, baby, just say, 'Yes'" },
      { time: 82, text: "So I sneak out to the garden to see you" },
      { time: 86, text: "We keep quiet 'cause we're dead if they knew" },
      { time: 90, text: "So close your eyes, escape this town for a little while" },
      { time: 98, text: "'Cause you were Romeo, I was a scarlet letter" },
      { time: 102, text: "And my daddy said, 'Stay away from Juliet'" },
      { time: 113, text: "Romeo, take me somewhere we can be alone" },
      { time: 121, text: "You'll be the prince and I'll be the princess" },
      { time: 125, text: "It's a love story, baby, just say, 'Yes'" },
      { time: 158, text: "I got tired of waiting, wondering if you were ever coming around" },
      { time: 175, text: "He knelt to the ground and pulled out a ring and said" },
      { time: 180, text: "Marry me, Juliet, you'll never have to be alone" },
      { time: 184, text: "I love you and that's all I really know" },
      { time: 192, text: "It's a love story, baby, just say, 'Yes'" }
    ]
  },
  {
    id: 3,
    slug: "shake it off",
    title: "Shake It Off (Taylor's Version)",
    artist: "Taylor Swift",
    era: "1989",
    duration: "3:39",
    audioSrc: "shake-it-off.mp3",
    cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
    accent: "#38bdf8",
    gradient: "linear-gradient(135deg, #0c4a6e 0%, #162838 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Drumbeat Intro ♪" },
      { time: 6, text: "I stay out too late, got nothing in my brain" },
      { time: 13, text: "That's what people say, mm-mm" },
      { time: 20, text: "I go on too many dates, but I can't make 'em stay" },
      { time: 28, text: "At least that's what people say, mm-mm" },
      { time: 35, text: "But I keep cruising, can't stop, won't stop moving" },
      { time: 42, text: "It's like I got this music in my mind saying, 'It's gonna be alright'" },
      { time: 50, text: "'Cause the players gonna play, play, play, play, play" },
      { time: 54, text: "And the haters gonna hate, hate, hate, hate, hate" },
      { time: 57, text: "Baby, I'm just gonna shake, shake, shake, shake, shake" },
      { time: 61, text: "I shake it off, I shake it off" },
      { time: 65, text: "Heartbreakers gonna break, break, break, break, break" },
      { time: 69, text: "And the fakers gonna fake, fake, fake, fake, fake" },
      { time: 72, text: "Baby, I'm just gonna shake, shake, shake, shake, shake" },
      { time: 76, text: "I shake it off, I shake it off" },
      { time: 80, text: "I never miss a beat, I'm lightning on my feet" },
      { time: 94, text: "I'm dancing on my own, I make the moves up as I go" },
      { time: 124, text: "'Cause the players gonna play, play, play, play, play" },
      { time: 131, text: "Baby, I'm just gonna shake, shake, shake, shake, shake" },
      { time: 135, text: "I shake it off, I shake it off" },
      { time: 155, text: "Hey, hey, hey! Just think while you've been getting down and out..." },
      { time: 162, text: "You could've been getting down to this sick beat!" },
      { time: 184, text: "'Cause the players gonna play, play, play, play, play" },
      { time: 191, text: "Baby, I'm just gonna shake, shake, shake, shake, shake" },
      { time: 195, text: "I shake it off, I shake it off!" }
    ]
  },
  {
    id: 4,
    slug: "willow",
    title: "willow",
    artist: "Taylor Swift",
    era: "folklore / evermore",
    duration: "3:34",
    audioSrc: "willow.mp3",
    cover: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=600&q=80",
    accent: "#d6d3d1",
    gradient: "linear-gradient(135deg, #44332a 0%, #241d19 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Acoustic Guitar Intro ♪" },
      { time: 14, text: "I'm like the water when your ship rolled in that night" },
      { time: 21, text: "Rough on the surface, but you cut through like a knife" },
      { time: 28, text: "And if it was an open-shut case" },
      { time: 31, text: "I never would've known from that look on your face" },
      { time: 35, text: "Lost in your current like a priceless wine" },
      { time: 41, text: "The more that you say, the less I know" },
      { time: 45, text: "Wherever you stray, I follow" },
      { time: 49, text: "I'm begging for you to take my hand" },
      { time: 52, text: "Wreck my plans, that's my man" },
      { time: 56, text: "Life was a willow and it bent right to your wind" },
      { time: 63, text: "Head on the pillow, I could feel you sneaking in" },
      { time: 70, text: "As if you were a mythical thing" },
      { time: 74, text: "Like you were a trophy or a champion ring" },
      { time: 84, text: "The more that you say, the less I know" },
      { time: 88, text: "Wherever you stray, I follow" },
      { time: 92, text: "I'm begging for you to take my hand" },
      { time: 95, text: "Wreck my plans, that's my man" },
      { time: 99, text: "You know that my train could take you home" },
      { time: 102, text: "Anywhere else is hollow" },
      { time: 127, text: "Wait for the signal and I'll meet you after dark" },
      { time: 134, text: "Show me the places where the others gave you scars" },
      { time: 155, text: "I'm begging for you to take my hand" },
      { time: 158, text: "Wreck my plans, that's my man" }
    ]
  },
  {
    id: 5,
    slug: "you belong with me",
    title: "You Belong With Me (TV)",
    artist: "Taylor Swift",
    era: "Fearless",
    duration: "3:51",
    audioSrc: "you-belong-with-me.mp3",
    cover: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=600&q=80",
    accent: "#facc15",
    gradient: "linear-gradient(135deg, #6b4c14 0%, #2b2110 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Banjo & Guitar Intro ♪" },
      { time: 8, text: "You're on the phone with your girlfriend, she's upset" },
      { time: 12, text: "She's going off about something that you said" },
      { time: 16, text: "'Cause she doesn't get your humor like I do" },
      { time: 23, text: "I'm in the room, it's a typical Tuesday night" },
      { time: 27, text: "I'm listening to the kind of music she doesn't like" },
      { time: 31, text: "And she'll never know your story like I do" },
      { time: 38, text: "But she wears short skirts, I wear T-shirts" },
      { time: 42, text: "She's Cheer Captain and I'm on the bleachers" },
      { time: 45, text: "Dreaming about the day when you wake up and find" },
      { time: 49, text: "That what you're looking for has been here the whole time" },
      { time: 53, text: "If you could see that I'm the one who understands you" },
      { time: 57, text: "Been here all along, so why can't you see?" },
      { time: 62, text: "You belong with me, you belong with me" },
      { time: 71, text: "Walking the streets with you and your worn-out jeans" },
      { time: 75, text: "I can't help thinking this is how it ought to be" },
      { time: 101, text: "She wears high heels, I wear sneakers" },
      { time: 105, text: "She's Cheer Captain and I'm on the bleachers" },
      { time: 116, text: "If you could see that I'm the one who understands you" },
      { time: 121, text: "Been here all along, so why can't you see?" },
      { time: 125, text: "You belong with me" },
      { time: 156, text: "Oh, I remember you driving to my house in the middle of the night" },
      { time: 173, text: "Can't you see that I'm the one who understands you?" },
      { time: 181, text: "You belong with me!" }
    ]
  },
  {
    id: 6,
    slug: "anti hero",
    title: "Anti-Hero",
    artist: "Taylor Swift",
    era: "Midnights",
    duration: "3:20",
    audioSrc: "anti-hero.mp3",
    cover: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80",
    accent: "#a78bfa",
    gradient: "linear-gradient(135deg, #2e1065 0%, #19132e 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Synth Pulse Intro ♪" },
      { time: 8, text: "I have this thing where I get older but just never wiser" },
      { time: 12, text: "Midnights become my afternoons" },
      { time: 16, text: "When my depression works the graveyard shift" },
      { time: 19, text: "All of the people I've ghosted stand there in the room" },
      { time: 24, text: "I should not be left to my own devices" },
      { time: 28, text: "They come with prices and vices, I end up in crisis" },
      { time: 33, text: "I wake up screaming from dreaming" },
      { time: 36, text: "One day I'll watch as you're leaving" },
      { time: 38, text: "'Cause you got tired of my scheming" },
      { time: 42, text: "It's me, hi, I'm the problem, it's me" },
      { time: 46, text: "At tea time, everybody agrees" },
      { time: 50, text: "I'll stare directly at the sun but never in the mirror" },
      { time: 54, text: "It must be exhausting always rooting for the anti-hero" },
      { time: 62, text: "Sometimes I feel like everybody is a sexy baby" },
      { time: 66, text: "And I'm a monster on the hill" },
      { time: 79, text: "Did you hear my covert narcissism I disguise as altruism?" },
      { time: 94, text: "It's me, hi, I'm the problem, it's me" },
      { time: 98, text: "At tea time, everybody agrees" },
      { time: 102, text: "I'll stare directly at the sun but never in the mirror" },
      { time: 106, text: "It must be exhausting always rooting for the anti-hero" }
    ]
  },
  {
    id: 7,
    slug: "blank space",
    title: "Blank Space (Taylor's Version)",
    artist: "Taylor Swift",
    era: "1989",
    duration: "3:51",
    audioSrc: "blank-space.mp3",
    cover: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=600&q=80",
    accent: "#7dd3fc",
    gradient: "linear-gradient(135deg, #075985 0%, #152536 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Pen Click Intro ♪" },
      { time: 8, text: "Nice to meet you, where you been?" },
      { time: 11, text: "I could show you incredible things" },
      { time: 13, text: "Magic, madness, heaven, sin" },
      { time: 15, text: "Saw you there and I thought" },
      { time: 17, text: "'Oh, my God, look at that face! You look like my next mistake'" },
      { time: 22, text: "Love's a game, wanna play?" },
      { time: 26, text: "New money, suit and tie, I can read you like a magazine" },
      { time: 31, text: "Ain't it funny? Rumors fly, and I know you heard about me" },
      { time: 36, text: "So hey, let's be friends, I'm dying to see how this one ends" },
      { time: 41, text: "Grab your passport and my hand, I can make the bad guys good for a weekend" },
      { time: 45, text: "So it's gonna be forever, or it's gonna go down in flames" },
      { time: 50, text: "You can tell me when it's over, mm, if the high was worth the pain" },
      { time: 55, text: "Got a long list of ex-lovers, they'll tell you I'm insane" },
      { time: 59, text: "'Cause you know I love the players, and you love the game" },
      { time: 64, text: "'Cause we're young, and we're reckless, we'll take this way too far" },
      { time: 69, text: "It'll leave you breathless, mm, or with a nasty scar" },
      { time: 74, text: "Got a long list of ex-lovers, they'll tell you I'm insane" },
      { time: 78, text: "But I've got a blank space, baby, and I'll write your name" },
      { time: 88, text: "Cherry lips, crystal skies, I could show you incredible things" },
      { time: 124, text: "So it's gonna be forever, or it's gonna go down in flames" },
      { time: 155, text: "But I've got a blank space, baby, and I'll write your name" },
      { time: 164, text: "Boys only want love if it's torture" },
      { time: 169, text: "Don't say I didn't, say I didn't warn ya" },
      { time: 201, text: "But I've got a blank space, baby, and I'll write your name" }
    ]
  },
  {
    id: 8,
    slug: "cardigan",
    title: "cardigan",
    artist: "Taylor Swift",
    era: "folklore / evermore",
    duration: "3:59",
    audioSrc: "cardigan.mp3",
    cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=600&q=80",
    accent: "#e5e5e5",
    gradient: "linear-gradient(135deg, #3f3f46 0%, #202024 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Soft Piano & Vinyl Crackle ♪" },
      { time: 10, text: "Vintage tee, brand new phone" },
      { time: 14, text: "High heels on cobblestones" },
      { time: 18, text: "When you are young, they assume you know nothing" },
      { time: 25, text: "Sequin smile, black lipstick" },
      { time: 29, text: "Sensual politics" },
      { time: 33, text: "When you are young, they assume you know nothing" },
      { time: 40, text: "But I knew you, dancing in your Levi's" },
      { time: 44, text: "Drunk under a streetlight, I" },
      { time: 48, text: "I knew you, hand under my sweatshirt" },
      { time: 52, text: "Baby, kiss it better, I" },
      { time: 56, text: "And when I felt like I was an old cardigan" },
      { time: 60, text: "Under someone's bed" },
      { time: 64, text: "You put me on and said I was your favorite" },
      { time: 72, text: "A friend to all is a friend to none" },
      { time: 76, text: "Chase two girls, lose the one" },
      { time: 80, text: "When you are young, they assume you know nothing" },
      { time: 87, text: "But I knew you, playing hide-and-seek" },
      { time: 91, text: "And giving me your weekends, I" },
      { time: 103, text: "And when I felt like I was an old cardigan" },
      { time: 107, text: "Under someone's bed" },
      { time: 111, text: "You put me on and said I was your favorite" },
      { time: 136, text: "To kiss in cars and downtown bars was all we needed" },
      { time: 144, text: "You drew stars around my scars, but now I'm bleeding" },
      { time: 180, text: "I knew you'd linger like a tattoo kiss" },
      { time: 196, text: "I knew you'd miss me once the thrill expired" },
      { time: 204, text: "And I knew you'd come back to me" }
    ]
  },
  {
    id: 9,
    slug: "cruel summer",
    title: "Cruel Summer",
    artist: "Taylor Swift",
    era: "Lover",
    duration: "2:58",
    audioSrc: "cruel-summer.mp3",
    cover: "https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=600&q=80",
    accent: "#f472b6",
    gradient: "linear-gradient(135deg, #831843 0%, #3b1429 55%, #121212 100%)",
    lyrics: [
      { time: 0, text: "♪ Synth Wave Intro ♪" },
      { time: 6, text: "Fever dream high in the quiet of the night" },
      { time: 9, text: "You know that I caught it" },
      { time: 13, text: "Bad, bad boy, shiny toy with a price" },
      { time: 16, text: "You know that I bought it" },
      { time: 20, text: "Killing me slow, out the window" },
      { time: 23, text: "I'm always waiting for you to be waiting below" },
      { time: 27, text: "Devils roll the dice, angels roll their eyes" },
      { time: 30, text: "What doesn't kill me makes me want you more" },
      { time: 34, text: "And it's new, the shape of your body" },
      { time: 37, text: "It's blue, the feeling I've got" },
      { time: 40, text: "And it's ooh, whoa-oh, it's a cruel summer" },
      { time: 47, text: "It's cool, that's what I tell 'em" },
      { time: 51, text: "No rules in breakable heaven" },
      { time: 54, text: "But ooh, whoa-oh, it's a cruel summer with you" },
      { time: 62, text: "Hang your head low in the glow of the vending machine" },
      { time: 66, text: "I'm not dying" },
      { time: 90, text: "And it's new, the shape of your body" },
      { time: 93, text: "It's blue, the feeling I've got" },
      { time: 96, text: "And it's ooh, whoa-oh, it's a cruel summer" },
      { time: 118, text: "I'm drunk in the back of the car" },
      { time: 121, text: "And I cried like a baby coming home from the bar" },
      { time: 125, text: "Said, 'I'm fine,' but it wasn't true" },
      { time: 128, text: "I don't wanna keep secrets just to keep you" },
      { time: 132, text: "And I snuck in through the garden gate" },
      { time: 135, text: "Every night that summer just to seal my fate" },
      { time: 139, text: "And I screamed for whatever it's worth" },
      { time: 142, text: "'I love you,' ain't that the worst thing you ever heard?" },
      { time: 145, text: "He looks up grinning like a devil!" }
    ]
  }
];

const DB_NAME = "SwiftifyAudioDB";
const STORE_NAME = "mp3Files";

let dbInstance = null;
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;
let repeatMode = "all";
let activeEraFilter = "all";
let searchQuery = "";
let likedSongs = new Set(JSON.parse(localStorage.getItem("swiftify_likes") || "[1, 9]"));
let lastActiveLyricIdx = -1;

const audio = document.getElementById("audio-player");
const mediaGrid = document.getElementById("media-grid");
const gridHeading = document.getElementById("grid-heading");
const trackCountLabel = document.getElementById("track-count-label");
const searchInput = document.getElementById("search-input");
const clearSearchBtn = document.getElementById("clear-search-btn");
const localMp3Input = document.getElementById("local-mp3-input");
const clearSavedMp3Btn = document.getElementById("clear-saved-mp3-btn");

const playPauseBtn = document.getElementById("play-pause-btn");
const playPauseIcon = document.getElementById("play-pause-icon");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const shuffleBtn = document.getElementById("shuffle-btn");
const repeatBtn = document.getElementById("repeat-btn");
const progressSlider = document.getElementById("progress-slider");
const currentTimeEl = document.getElementById("current-time");
const totalDurationEl = document.getElementById("total-duration");
const volumeSlider = document.getElementById("volume-slider");
const muteBtn = document.getElementById("mute-btn");
const volumeIcon = document.getElementById("volume-icon");

const playerCover = document.getElementById("player-cover");
const playerTitle = document.getElementById("player-title");
const playerArtist = document.getElementById("player-artist");
const playerLikeBtn = document.getElementById("player-like-btn");

const panelEraName = document.getElementById("panel-era-name");
const panelCover = document.getElementById("panel-cover");
const panelTitle = document.getElementById("panel-title");
const panelArtist = document.getElementById("panel-artist");
const panelLikeBtn = document.getElementById("panel-like-btn");
const lyricsBox = document.getElementById("lyrics-box");
const lyricsPanel = document.getElementById("lyrics-panel");
const toggleLyricsBtn = document.getElementById("toggle-lyrics-btn");
const closeLyricsMobile = document.getElementById("close-lyrics-mobile");
const toastEl = document.getElementById("toast");

function openAudioDB() {
  return new Promise((resolve, reject) => {
    if (dbInstance) {
      resolve(dbInstance);
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: "songId" });
      }
    };
    req.onsuccess = (e) => {
      dbInstance = e.target.result;
      resolve(dbInstance);
    };
    req.onerror = (e) => reject(e.target.error);
  });
}

async function saveBlobToDB(songId, blob, fileName) {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    store.put({ songId, blob, fileName });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

async function loadSavedBlobsFromDB() {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

async function clearSavedBlobsFromDB() {
  const db = await openAudioDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, "readwrite");
    const store = tx.objectStore(STORE_NAME);
    const req = store.clear();
    req.onsuccess = () => resolve();
    req.onerror = () => reject(req.error);
  });
}

async function restoreSavedAudio() {
  try {
    const records = await loadSavedBlobsFromDB();
    let restoredCount = 0;
    records.forEach((rec) => {
      const idx = SONGS.findIndex((s) => s.id === rec.songId);
      if (idx !== -1 && rec.blob) {
        SONGS[idx].audioSrc = URL.createObjectURL(rec.blob);
        restoredCount++;
      }
    });
    if (restoredCount > 0) {
      showToast(`Restored ${restoredCount} saved MP3 file(s) from browser storage!`);
    }
  } catch (err) {
    console.warn("IndexedDB restore error:", err);
  }
}

async function init() {
  setDynamicGreeting();
  setupEventListeners();
  audio.volume = parseFloat(volumeSlider.value);
  await restoreSavedAudio();
  renderCards();
  loadSong(currentSongIndex, false);
}

function setDynamicGreeting() {
  const hour = new Date().getHours();
  const greetingEl = document.getElementById("greeting-text");
  if (hour < 12) greetingEl.textContent = "Good morning, Swiftie ☀️";
  else if (hour < 18) greetingEl.textContent = "Good afternoon, Swiftie ✨";
  else greetingEl.textContent = "Meet me at midnight 🌙";
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastEl._timer);
  toastEl._timer = setTimeout(() => toastEl.classList.remove("show"), 2800);
}

function getFilteredSongs() {
  return SONGS.filter((song) => {
    const matchesEra =
      activeEraFilter === "all" ||
      (activeEraFilter === "Liked" && likedSongs.has(song.id)) ||
      song.era === activeEraFilter;

    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      song.title.toLowerCase().includes(q) ||
      song.era.toLowerCase().includes(q) ||
      song.lyrics.some((line) => line.text.toLowerCase().includes(q));

    return matchesEra && matchesQuery;
  });
}

function renderCards() {
  const filtered = getFilteredSongs();
  trackCountLabel.textContent = `${filtered.length} ${filtered.length === 1 ? "song" : "songs"}`;

  if (filtered.length === 0) {
    mediaGrid.innerHTML = `
      <div style="grid-column: 1/-1; text-align:center; padding: 40px 16px; color: var(--text-muted);">
        <i class="fa-solid fa-music" style="font-size:2rem; margin-bottom:10px; color: var(--accent-primary);"></i>
        <p>No Swiftie tracks matched your search or filter.</p>
      </div>`;
    return;
  }

  mediaGrid.innerHTML = filtered
    .map((song) => {
      const globalIdx = SONGS.findIndex((s) => s.id === song.id);
      const isCurrent = globalIdx === currentSongIndex;
      const iconClass = isCurrent && isPlaying ? "fa-pause" : "fa-play";
      const hasAudioBadge = song.audioSrc ? "MP3 Ready" : "Needs MP3";

      return `
        <article class="track-card ${isCurrent ? "playing" : ""}" data-index="${globalIdx}">
          <div class="card-artwork-wrap">
            <img src="${song.cover}" alt="${song.title} album art" loading="lazy" />
            <button class="card-play-fab" data-play-index="${globalIdx}" aria-label="Play ${song.title}">
              <i class="fa-solid ${iconClass}"></i>
            </button>
          </div>
          <div class="card-title" title="${song.title}">${song.title}</div>
          <div class="card-subtitle">
            <span class="era-pill-mini">${hasAudioBadge}</span>
            <span>${song.duration}</span>
          </div>
        </article>
      `;
    })
    .join("");
}

function loadSong(index, autoplay = true) {
  currentSongIndex = index;
  const song = SONGS[currentSongIndex];
  lastActiveLyricIdx = -1;

  audio.src = song.audioSrc || "";

  playerCover.src = song.cover;
  playerTitle.textContent = song.title;
  playerArtist.textContent = `${song.artist} • ${song.era}`;

  panelEraName.textContent = song.era;
  panelCover.src = song.cover;
  panelTitle.textContent = song.title;
  panelArtist.textContent = song.artist;
  document.getElementById("hero-cover-img").src = song.cover;

  document.documentElement.style.setProperty("--accent-primary", song.accent);
  document.documentElement.style.setProperty("--hero-gradient", song.gradient);

  progressSlider.value = 0;
  currentTimeEl.textContent = "0:00";
  totalDurationEl.textContent = song.duration;

  updateLikeButtons();
  renderLyrics(song);
  renderCards();

  if (autoplay) {
    playAudio();
  }
}

function renderLyrics(song) {
  lyricsBox.innerHTML = song.lyrics
    .map(
      (line, idx) => `
      <div class="lyric-line" data-lyric-idx="${idx}" data-time="${line.time}">
        ${line.text}
      </div>`
    )
    .join("");
  lyricsBox.scrollTop = 0;
}

function playAudio() {
  const song = SONGS[currentSongIndex];
  if (!song.audioSrc) {
    isPlaying = false;
    updatePlayButtons();
    showToast("Click 'Load MP3 Files' to select & save your songs!");
    return;
  }

  audio
    .play()
    .then(() => {
      isPlaying = true;
      updatePlayButtons();
      renderCards();
    })
    .catch((err) => {
      isPlaying = false;
      updatePlayButtons();
      showToast("Could not play this audio file.");
      console.warn("Audio playback error:", err);
    });
}

function pauseAudio() {
  audio.pause();
  isPlaying = false;
  updatePlayButtons();
  renderCards();
}

function togglePlayPause() {
  if (isPlaying) pauseAudio();
  else playAudio();
}

function updatePlayButtons() {
  playPauseIcon.className = isPlaying ? "fa-solid fa-pause" : "fa-solid fa-play";
}

function playNext() {
  if (isShuffle) {
    let nextIdx;
    do {
      nextIdx = Math.floor(Math.random() * SONGS.length);
    } while (nextIdx === currentSongIndex && SONGS.length > 1);
    loadSong(nextIdx, true);
  } else {
    const nextIdx = (currentSongIndex + 1) % SONGS.length;
    loadSong(nextIdx, true);
  }
}

function playPrev() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  const prevIdx = (currentSongIndex - 1 + SONGS.length) % SONGS.length;
  loadSong(prevIdx, true);
}

function syncLyricsToTime(currentTime) {
  const song = SONGS[currentSongIndex];
  if (!song || !song.lyrics.length) return;

  let activeIdx = 0;
  for (let i = 0; i < song.lyrics.length; i++) {
    if (currentTime >= song.lyrics[i].time) {
      activeIdx = i;
    } else {
      break;
    }
  }

  if (activeIdx !== lastActiveLyricIdx) {
    lastActiveLyricIdx = activeIdx;
    const lineEls = lyricsBox.querySelectorAll(".lyric-line");

    lineEls.forEach((el, idx) => {
      el.classList.remove("active", "past");
      if (idx < activeIdx) el.classList.add("past");
      if (idx === activeIdx) {
        el.classList.add("active");
        el.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }
}

function formatTime(sec) {
  if (isNaN(sec) || !isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? "0" : ""}${s}`;
}

function toggleLikeCurrent() {
  const id = SONGS[currentSongIndex].id;
  if (likedSongs.has(id)) {
    likedSongs.delete(id);
    showToast("Removed from Liked Songs");
  } else {
    likedSongs.add(id);
    showToast("Added to Liked Songs ♥");
  }
  localStorage.setItem("swiftify_likes", JSON.stringify([...likedSongs]));
  updateLikeButtons();
  if (activeEraFilter === "Liked") renderCards();
}

function updateLikeButtons() {
  const isLiked = likedSongs.has(SONGS[currentSongIndex].id);
  [playerLikeBtn, panelLikeBtn].forEach((btn) => {
    btn.classList.toggle("liked", isLiked);
    btn.innerHTML = isLiked
      ? '<i class="fa-solid fa-heart"></i>'
      : '<i class="fa-regular fa-heart"></i>';
  });
}

function setEraFilter(era) {
  activeEraFilter = era;
  gridHeading.textContent = era === "all" ? "Featured Eras Tracks" : `${era} Era`;

  document.querySelectorAll(".era-filter-btn, .chip").forEach((el) => {
    el.classList.toggle("active", el.dataset.era === era);
  });

  renderCards();
}

function setupEventListeners() {
  localMp3Input.addEventListener("change", async (e) => {
    const files = [...e.target.files];
    if (!files.length) return;

    let savedCount = 0;
    const usedIndices = new Set();

    for (const file of files) {
      const cleanName = file.name
        .toLowerCase()
        .replace(/\.[^/.]+$/, "")
        .replace(/[-_]+/g, " ");

      let targetIdx = SONGS.findIndex(
        (s, idx) => !usedIndices.has(idx) && cleanName.includes(s.slug)
      );

      if (targetIdx === -1) {
        targetIdx = SONGS.findIndex((_, idx) => !usedIndices.has(idx));
      }

      if (targetIdx !== -1) {
        usedIndices.add(targetIdx);
        const song = SONGS[targetIdx];
        song.audioSrc = URL.createObjectURL(file);
        try {
          await saveBlobToDB(song.id, file, file.name);
          savedCount++;
        } catch (err) {
          console.warn("IndexedDB save error:", err);
        }
      }
    }

    localMp3Input.value = "";
    renderCards();
    loadSong(currentSongIndex, true);
    showToast(`Saved ${savedCount} MP3 file(s) to browser storage!`);
  });

  clearSavedMp3Btn.addEventListener("click", async () => {
    try {
      await clearSavedBlobsFromDB();
      SONGS.forEach((s) => {
        s.audioSrc = "";
      });
      pauseAudio();
      audio.src = "";
      renderCards();
      showToast("Cleared saved MP3 files from browser storage.");
    } catch (err) {
      console.warn("IndexedDB clear error:", err);
    }
  });

  playPauseBtn.addEventListener("click", togglePlayPause);
  nextBtn.addEventListener("click", playNext);
  prevBtn.addEventListener("click", playPrev);

  shuffleBtn.addEventListener("click", () => {
    isShuffle = !isShuffle;
    shuffleBtn.classList.toggle("active", isShuffle);
    showToast(isShuffle ? "Shuffle On 🔀" : "Shuffle Off");
  });

  repeatBtn.addEventListener("click", () => {
    if (repeatMode === "all") {
      repeatMode = "one";
      repeatBtn.classList.add("active");
      repeatBtn.innerHTML = '<i class="fa-solid fa-repeat"></i><span style="font-size:0.6rem;position:absolute;top:-2px;right:-4px;">1</span>';
      showToast("Repeat Current Track 🔂");
    } else if (repeatMode === "one") {
      repeatMode = "off";
      repeatBtn.classList.remove("active");
      repeatBtn.innerHTML = '<i class="fa-solid fa-repeat"></i>';
      showToast("Repeat Off");
    } else {
      repeatMode = "all";
      repeatBtn.classList.add("active");
      showToast("Repeat Playlist 🔁");
    }
  });
  repeatBtn.classList.add("active");

  audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
      const pct = (audio.currentTime / audio.duration) * 100;
      progressSlider.value = pct;
      currentTimeEl.textContent = formatTime(audio.currentTime);
      totalDurationEl.textContent = formatTime(audio.duration);
    }
    syncLyricsToTime(audio.currentTime);
  });

  audio.addEventListener("ended", () => {
    if (repeatMode === "one") {
      audio.currentTime = 0;
      playAudio();
    } else if (repeatMode === "all" || isShuffle) {
      playNext();
    } else if (currentSongIndex < SONGS.length - 1) {
      playNext();
    } else {
      isPlaying = false;
      updatePlayButtons();
    }
  });

  progressSlider.addEventListener("input", () => {
    if (audio.duration) {
      audio.currentTime = (progressSlider.value / 100) * audio.duration;
      syncLyricsToTime(audio.currentTime);
    }
  });

  lyricsBox.addEventListener("click", (e) => {
    const lineEl = e.target.closest(".lyric-line");
    if (!lineEl) return;
    const targetTime = parseFloat(lineEl.dataset.time);
    audio.currentTime = targetTime;
    if (!isPlaying) playAudio();
    syncLyricsToTime(targetTime);
  });

  volumeSlider.addEventListener("input", () => {
    audio.volume = parseFloat(volumeSlider.value);
    audio.muted = audio.volume === 0;
    updateVolumeIcon();
  });

  muteBtn.addEventListener("click", () => {
    audio.muted = !audio.muted;
    updateVolumeIcon();
  });

  function updateVolumeIcon() {
    if (audio.muted || audio.volume === 0) {
      volumeIcon.className = "fa-solid fa-volume-xmark";
    } else if (audio.volume < 0.5) {
      volumeIcon.className = "fa-solid fa-volume-low";
    } else {
      volumeIcon.className = "fa-solid fa-volume-high";
    }
  }

  mediaGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".track-card");
    if (!card) return;
    const idx = parseInt(card.dataset.index, 10);
    if (idx === currentSongIndex) {
      togglePlayPause();
    } else {
      loadSong(idx, true);
    }
  });

  document.getElementById("hero-play-btn").addEventListener("click", () => {
    loadSong(0, true);
  });

  document.getElementById("hero-shuffle-btn").addEventListener("click", () => {
    isShuffle = true;
    shuffleBtn.classList.add("active");
    playNext();
  });

  playerLikeBtn.addEventListener("click", toggleLikeCurrent);
  panelLikeBtn.addEventListener("click", toggleLikeCurrent);

  document.querySelectorAll(".era-filter-btn, .chip").forEach((btn) => {
    btn.addEventListener("click", () => setEraFilter(btn.dataset.era));
  });

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    clearSearchBtn.classList.toggle("hidden", !searchQuery);
    renderCards();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    renderCards();
  });

  document.getElementById("btn-back").addEventListener("click", () => {
    searchQuery = "";
    searchInput.value = "";
    clearSearchBtn.classList.add("hidden");
    setEraFilter("all");
  });

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".nav-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const view = btn.dataset.view;
      if (view === "search") {
        searchInput.focus();
      } else if (view === "library") {
        setEraFilter("Liked");
      } else {
        setEraFilter("all");
      }
    });
  });

  document.getElementById("create-playlist-btn").addEventListener("click", () => {
    showToast("✨ 'My Eras Tour Setlist' pinned to your library!");
  });

  toggleLyricsBtn.addEventListener("click", () => {
    lyricsPanel.classList.toggle("open");
  });

  closeLyricsMobile.addEventListener("click", () => {
    lyricsPanel.classList.remove("open");
  });
}

document.addEventListener("DOMContentLoaded", init);
