/*
  think2wink audio library
  Add one object per isolated instrument clue. Keep clip files inside this game's
  audio/ directory and use a relative URL for clipUrl.

  Example:
  window.THINK2WINK_QUESTIONS = [
    {
      id: "song-title-piano",
      clipUrl: "./audio/song-title-piano.mp3",
      answer: "Song Title",
      acceptedAnswers: ["Song Title", "song title"],
      instrument: "piano"
    }
  ];

  No demo tracks are included; the game stays in its import-ready state until
  real SEIUN instrumental clips are added.
*/
window.THINK2WINK_QUESTIONS = [
  {
    id: "fallenangel-piano",
    songKey: "fallenangel",
    artist: "SEIUN",
    coverUrl: "https://bftgnubawqwvpbqkldpm.supabase.co/storage/v1/object/public/in-music-artwork/7bdd57f2-9596-4bf5-94c3-27c830e34652-cover",
    clipUrl: "./audio/inst_1_fa.wav",
    fullSongUrl: "./audio/song_fa.wav",
    answer: "Fallen Angel",
    acceptedAnswers: ["fallen angel", "FALLEN ANGEL", "fallenangel", "fallen-angel"],
    instrument: "piano"
  },
  {
    id: "fallenangel-orchestra",
    songKey: "fallenangel",
    artist: "SEIUN",
    coverUrl: "https://bftgnubawqwvpbqkldpm.supabase.co/storage/v1/object/public/in-music-artwork/7bdd57f2-9596-4bf5-94c3-27c830e34652-cover",
    clipUrl: "./audio/inst_2_fa.wav",
    fullSongUrl: "./audio/song_fa.wav",
    answer: "Fallen Angel",
    acceptedAnswers: ["fallen angel", "FALLEN ANGEL", "fallenangel", "fallen-angel"],
    instrument: "orchestra"
  },
    {
    id: "fallenangel-arp",
    songKey: "fallenangel",
    artist: "SEIUN",
    coverUrl: "https://bftgnubawqwvpbqkldpm.supabase.co/storage/v1/object/public/in-music-artwork/7bdd57f2-9596-4bf5-94c3-27c830e34652-cover",
    clipUrl: "./audio/inst_3_fa.wav",
    fullSongUrl: "./audio/song_fa.wav",
    answer: "Fallen Angel",
    acceptedAnswers: ["fallen angel", "FALLEN ANGEL", "fallenangel", "fallen-angel"],
    instrument: "arp"
  },
  {
    id: "heavensgate-arp",
    songKey: "heavensgate",
    artist: "SEIUN",
    coverUrl: "https://bftgnubawqwvpbqkldpm.supabase.co/storage/v1/object/public/in-music-artwork/3c9c88d1-9e3e-4197-bd5a-0d3933d1723e-cover",
    clipUrl: "./audio/inst_1_hg.wav",
    fullSongUrl: "./audio/song_hg.wav",
    answer: "Heaven's Gate",
    acceptedAnswers: ["heavens gate", "HEAVENS GATE", "heavensgate", "heavens-gate"],
    instrument: "arp"
  },
  {
    id: "heavensgate-voicepad",
    songKey: "heavensgate",
    artist: "SEIUN",
    coverUrl: "https://bftgnubawqwvpbqkldpm.supabase.co/storage/v1/object/public/in-music-artwork/3c9c88d1-9e3e-4197-bd5a-0d3933d1723e-cover",
    clipUrl: "./audio/inst_2_hg.wav",
    fullSongUrl: "./audio/song_hg.wav",
    answer: "Heaven's Gate",
    acceptedAnswers: ["heavens gate", "HEAVENS GATE", "heavensgate", "heavens-gate"],
    instrument: "voice-pad"
  },
  {
    id: "heavensgate-hihat",
    songKey: "heavensgate",
    artist: "SEIUN",
    coverUrl: "https://bftgnubawqwvpbqkldpm.supabase.co/storage/v1/object/public/in-music-artwork/3c9c88d1-9e3e-4197-bd5a-0d3933d1723e-cover",
    clipUrl: "./audio/inst_3_hg.wav",
    fullSongUrl: "./audio/song_hg.wav",
    answer: "Heaven's Gate",
    acceptedAnswers: ["heavens gate", "HEAVENS GATE", "heavensgate", "heavens-gate"],
    instrument: "hi-hat"
  }
];
