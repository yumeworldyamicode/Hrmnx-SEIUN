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
window.THINK2WINK_QUESTIONS = [];