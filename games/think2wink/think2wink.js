(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => Array.from(document.querySelectorAll(selector));
  const copy = {
    en: {
      soundOn:"sound on",soundOff:"sound off",welcome:"welcome to think2wink i guess",nameWas:"your name was...",nameLabel:"your name",namePlaceholder:"[insert kiki profile name]? right?",playBtw:"click here to play btw",scoreLabel:"score:",checkAwards:"check awards here",introTitle:"welcome@wink2think... wait no, think2wink. here's what we'll do:",continue:"okay, continue",rulesTitle:"guess the song based on one instrument layer.",rulesBody:"if you get it right, you get a point. if you get it wrong, you’ll lose one point... aw.",rulesExtra:"listen to the isolated instrument, then type the SEIUN song title.",startGame:"let's go",backHome:"back home",roundLabel:"instrument clue",questionTitle:"what’s this song called?",playClip:"play instrument",pauseClip:"pause",clipReady:"listen closely.",answerLabel:"song title",answerPlaceholder:"type song name here btw",submit:"submit",noClips:"the instrument clips aren't here yet.",noClipsExtra:"this space is ready for your SEIUN audio imports.",finishedTitle:"that's all for now!",finalScore:"your score:",savedLocally:"your score is saved in this browser for now.",awardsTitle:"awards you’ve won:",awardDemo:"exclusive access to locked demos on",comingSoon:"coming soon",awardLocked:"15 wins to unlock",awardUnlocked:"unlocked",leaderboardLink:"global leaderboard",awardPlaceholder:"more awards will show up here.",awardNote:"your score and awards are saved to your Hrmnx account.",footerLine:"a little game about listening closely.",correct:"correct!",wrong:"oh no!",yay:"yay!",wrongAnswer:"that was wrong...",nextRound:"next round",tryAgain:"try again",clipError:"this clip couldn't be played.",roundCount:"round {current} of {total}",enterAnswer:"type a song title first."
    },
    ko: {
      soundOn:"소리 켜짐",soundOff:"소리 꺼짐",welcome:"think2wink에 온 걸 환영해, 뭐 그런 거야",nameWas:"이름이 뭐였더라...",nameLabel:"이름",namePlaceholder:"[KiKi 프로필 이름을 입력]? 맞지?",playBtw:"여기를 눌러 시작해 봐",scoreLabel:"점수:",checkAwards:"획득한 어워드 보기",introTitle:"wink2think에 온 걸 환영... 아니, think2wink! 이렇게 진행할 거야:",continue:"좋아, 계속하기",rulesTitle:"하나의 악기 파트만 듣고 노래를 맞혀 봐.",rulesBody:"정답이면 1점을 얻고, 틀리면 1점이 깎여... 아쉽다.",rulesExtra:"분리된 악기 소리를 듣고 SEIUN의 곡 제목을 입력해 줘.",startGame:"시작하자",backHome:"홈으로",roundLabel:"악기 힌트",questionTitle:"이 노래의 제목은?",playClip:"악기 소리 재생",pauseClip:"일시정지",clipReady:"잘 들어 봐.",answerLabel:"노래 제목",answerPlaceholder:"노래 제목을 입력해 봐",submit:"제출",noClips:"아직 악기 클립이 없어.",noClipsExtra:"여기에 SEIUN의 오디오 파일을 추가할 수 있어.",finishedTitle:"일단 여기까지!",finalScore:"최종 점수:",savedLocally:"점수는 현재 이 브라우저에 저장돼.",awardsTitle:"획득한 어워드:",awardDemo:"Clear의 비공개 데모 독점 이용",comingSoon:"준비 중",awardLocked:"15회 정답 시 해금",awardUnlocked:"해금됨",leaderboardLink:"전체 리더보드",awardPlaceholder:"새로운 어워드가 여기에 표시돼.",awardNote:"점수와 어워드는 Hrmnx 계정에 저장돼.",footerLine:"귀 기울여 듣는 작은 게임.",correct:"정답!",wrong:"앗!",yay:"야호!",wrongAnswer:"아쉽게도 오답이야...",nextRound:"다음 라운드",tryAgain:"다시 도전",clipError:"이 클립을 재생할 수 없어.",roundCount:"{total}개 중 {current}번째 라운드",enterAnswer:"먼저 노래 제목을 입력해 줘."
    },
    ja: {
      soundOn:"サウンド ON",soundOff:"サウンド OFF",welcome:"think2winkへようこそ、たぶんね",nameWas:"お名前はたしか...",nameLabel:"名前",namePlaceholder:"[KiKiのプロフィール名を入力]？そうだよね？",playBtw:"ここを押してプレイしてね",scoreLabel:"スコア：",checkAwards:"獲得したアワードを見る",introTitle:"wink2thinkへようこそ…あれ、think2winkだ。遊び方を説明するね：",continue:"うん、続ける",rulesTitle:"ひとつの楽器パートを聴いて、曲名を当ててね。",rulesBody:"正解すると1ポイント。間違えると1ポイント減っちゃう…あらら。",rulesExtra:"楽器だけの音源を聴いて、SEIUNの曲名を入力してね。",startGame:"始めよう",backHome:"ホームへ戻る",roundLabel:"楽器のヒント",questionTitle:"この曲のタイトルは？",playClip:"楽器の音を再生",pauseClip:"一時停止",clipReady:"よく聴いてね。",answerLabel:"曲名",answerPlaceholder:"曲名を入力してね",submit:"送信",noClips:"まだ楽器の音源がないみたい。",noClipsExtra:"ここにSEIUNの音源を追加できるよ。",finishedTitle:"今回はここまで！",finalScore:"スコア：",savedLocally:"スコアは今のところこのブラウザに保存されるよ。",awardsTitle:"獲得したアワード：",awardDemo:"Clearの限定デモへの特別アクセス",comingSoon:"近日公開",awardLocked:"15回正解で解放",awardUnlocked:"解放済み",leaderboardLink:"グローバルランキング",awardPlaceholder:"新しいアワードはここに表示されるよ。",awardNote:"スコアとアワードはHrmnxアカウントに保存されるよ。",footerLine:"音をよく聴く、小さなゲーム。",correct:"正解！",wrong:"あらら！",yay:"やった！",wrongAnswer:"残念、不正解...",nextRound:"次のラウンド",tryAgain:"もう一度",clipError:"この音源を再生できなかったよ。",roundCount:"全{total}問中{current}問目",enterAnswer:"先に曲名を入力してね。"
    },
    zh: {
      soundOn:"声音开启",soundOff:"声音关闭",welcome:"欢迎来到 think2wink，大概吧",nameWas:"你的名字是……",nameLabel:"名字",namePlaceholder:"[填写 KiKi 个人资料名称]？对吧？",playBtw:"点击这里开始游戏",scoreLabel:"分数：",checkAwards:"查看已获得的奖励",introTitle:"欢迎来到 wink2think……等等，是 think2wink。玩法是这样的：",continue:"好，继续",rulesTitle:"听一段乐器声部，猜猜它属于哪首歌。",rulesBody:"答对加一分，答错扣一分……呜。",rulesExtra:"仔细听这段单独的乐器音轨，然后输入 SEIUN 的歌曲名称。",startGame:"开始吧",backHome:"返回首页",roundLabel:"乐器线索",questionTitle:"这首歌叫什么？",playClip:"播放乐器音轨",pauseClip:"暂停",clipReady:"仔细听哦。",answerLabel:"歌曲名称",answerPlaceholder:"在这里输入歌曲名称",submit:"提交",noClips:"目前还没有乐器音频片段。",noClipsExtra:"这里已经准备好导入 SEIUN 的音频。",finishedTitle:"这次就到这里！",finalScore:"你的分数：",savedLocally:"目前分数只会保存在此浏览器中。",awardsTitle:"你获得的奖励：",awardDemo:"Clear 未公开 Demo 的专属访问权限",comingSoon:"即将推出",awardLocked:"答对 15 次即可解锁",awardUnlocked:"已解锁",leaderboardLink:"全球排行榜",awardPlaceholder:"更多奖励会显示在这里。",awardNote:"分数和奖励会保存在你的 Hrmnx 账户中。",footerLine:"一款需要认真聆听的小小游戏。",correct:"答对了！",wrong:"哎呀！",yay:"太棒了！",wrongAnswer:"这次答错了……",nextRound:"下一轮",tryAgain:"再试一次",clipError:"无法播放这段音频。",roundCount:"第 {current} 轮，共 {total} 轮",enterAnswer:"请先输入歌曲名称。"
    }
  };

  let language = localStorage.getItem("think2wink_language") || "en";
  if (!copy[language]) language = "en";
  let soundEnabled = localStorage.getItem("think2wink_sound") !== "off";
  let score = 0;
  let correctWins = 0;
  let awardUnlocked = false;
  let roundId = null;
  let playerName = localStorage.getItem("think2wink_player") || "";
  let questions = Array.isArray(window.THINK2WINK_QUESTIONS) ? window.THINK2WINK_QUESTIONS : [];
  let questionOrder = [];
  let questionIndex = 0;
  let currentQuestion = null;
  let currentAudio = null;
  let fullSongAudio = null;
  let attemptsRemaining = 5;
  let audioContext = null;
  let lastAnswerCorrect = false;
  let guessedSongKeys = new Set();
  let historyRows = [];

  function tr(key, vars) {
    let value = (copy[language] && copy[language][key]) || copy.en[key] || key;
    if (vars) Object.keys(vars).forEach((name) => { value = value.replace("{" + name + "}", vars[name]); });
    return value;
  }
  function applyLanguage() {
    document.documentElement.lang = language === "zh" ? "zh-Hans" : language;
    $$("[data-i18n]").forEach((node) => { node.textContent = tr(node.dataset.i18n); });
    $$("[data-i18n-placeholder]").forEach((node) => { node.placeholder = tr(node.dataset.i18nPlaceholder); });
    $$("[data-lang]").forEach((button) => {
      const active = button.dataset.lang === language;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $("#sound-toggle").textContent = tr(soundEnabled ? "soundOn" : "soundOff");
    $("#home-score").textContent = String(score);
    $("#game-score").textContent = String(score);
    $("#final-score").textContent = String(score);
    if (currentQuestion) $("#question-count").textContent = tr("roundCount", { current: questionIndex + 1, total: questionOrder.length });
    updateAwardUI();
  }
  function showScreen(name) {
    $$(".screen").forEach((screen) => screen.classList.remove("active"));
    const target = $("#screen-" + name);
    if (target) target.classList.add("active");
    document.body.classList.toggle("in-game", ["game", "feedback", "awards"].includes(name));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function persist() {
    try {
      localStorage.setItem("think2wink_player", playerName);
      localStorage.setItem("think2wink_language", language);
      localStorage.setItem("think2wink_sound", soundEnabled ? "on" : "off");
    } catch (error) { console.warn("think2wink could not save local progress", error); }
    $("#home-score").textContent = String(score);
    $("#game-score").textContent = String(score);
    $("#final-score").textContent = String(score);
  }
  function playSfx(kind) {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext = audioContext || new AudioContextClass();
      if (audioContext.state === "suspended") audioContext.resume();
      const now = audioContext.currentTime;
      const notes = kind === "correct" ? [660, 880, 1174] : kind === "wrong" ? [420, 330] : [740, 990];
      notes.forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();
        oscillator.type = "sine";
        oscillator.frequency.setValueAtTime(frequency, now + index * .085);
        gain.gain.setValueAtTime(.0001, now + index * .085);
        gain.gain.exponentialRampToValueAtTime(kind === "correct" ? .075 : .045, now + index * .085 + .012);
        gain.gain.exponentialRampToValueAtTime(.0001, now + index * .085 + .17);
        oscillator.connect(gain); gain.connect(audioContext.destination);
        oscillator.start(now + index * .085); oscillator.stop(now + index * .085 + .18);
      });
    } catch (error) { console.info("Audio effects are unavailable in this browser", error); }
  }
  function renderWaveform() {
    const bars = [46,62,74,89,96,88,78,59,54,67,83,98,90,77,64,53,71,86,96,89,79,61,55,73,84,94,86,68];
    const markup = bars.map((height) => '<span style="--bar-height:' + height + '%"></span>').join("");
    $$(".waveform").forEach((waveform) => { waveform.innerHTML = markup; });
  }
  function stopAudio() {
    if (currentAudio) { currentAudio.pause(); currentAudio.currentTime = 0; currentAudio = null; }
    $("#play-clip").textContent = tr("playClip");
  }
  function stopFullSong() {
    if (fullSongAudio) { fullSongAudio.pause(); fullSongAudio.currentTime = 0; fullSongAudio = null; }
  }
  function playFullSong() {
    if (!currentQuestion || !currentQuestion.fullSongUrl) return;
    stopFullSong();
    fullSongAudio = new Audio(currentQuestion.fullSongUrl);
    fullSongAudio.preload = "auto";
    fullSongAudio.play().catch((error) => console.warn("Full song playback could not start:", error));
  }
  function updateAttempts() {
    const node = $("#attempts-count");
    if (node) node.textContent = attemptsRemaining + (attemptsRemaining === 1 ? " attempt left" : " attempts left");
  }
  function updateAwardUI() {
    const status = $("#award-15-status");
    if (status) status.textContent = tr(awardUnlocked ? "awardUnlocked" : "awardLocked");
  }
  async function loadPlayerStats(auth) {
    if (!auth || !auth.user || !auth.client) return;
    try {
      const { data, error } = await auth.client
        .from("think2wink_player_stats")
        .select("total_score, correct_count, award_15_wins")
        .eq("user_id", auth.user.id)
        .maybeSingle();
      if (error) throw error;
      score = Number(data?.total_score || 0);
      correctWins = Number(data?.correct_count || 0);
      awardUnlocked = Boolean(data?.award_15_wins);
      persist();
      updateAwardUI();
    } catch (error) {
      console.warn("Think2Wink stats could not be loaded:", error);
    }
  }
  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[char]));
  }
  async function loadSongHistory(auth = window.THINK2WINK_AUTH) {
    if (!auth?.client || !auth?.user) return;
    try {
      const { data, error } = await auth.client
        .from("think2wink_song_history")
        .select("song_key,song_title,album_title,artist_name,cover_url,clear_track,guessed_correctly,completed_at")
        .eq("user_id", auth.user.id)
        .order("completed_at", { ascending: false });
      if (error) throw error;
      historyRows = Array.isArray(data) ? data : [];
      guessedSongKeys = new Set(historyRows.map((row) => row.song_key));
      renderHistory();
    } catch (error) {
      console.warn("Think2Wink history could not be loaded:", error);
    }
  }
  function renderHistory() {
    const list = $("#history-list");
    if (!list) return;
    if (!historyRows.length) {
      list.innerHTML = '<p class="history-empty">Your guessed songs will appear here.</p>';
      return;
    }
    list.innerHTML = historyRows.map((row) => {
      const cover = row.cover_url
        ? '<img class="history-cover" src="' + escapeHtml(row.cover_url) + '" alt="">'
        : '<span class="history-cover history-cover-empty" aria-hidden="true">♪</span>';
      const track = row.clear_track && typeof row.clear_track === "object" ? row.clear_track : {};
      const canAdd = Boolean(track.audioUrl || track.packagePath);
      return '<article class="history-row">' + cover +
        '<div class="history-song-copy"><strong>' + escapeHtml(row.song_title) + '</strong>' +
        '<span>' + escapeHtml(row.artist_name || "SEIUN") +
        (row.album_title ? ' · ' + escapeHtml(row.album_title) : '') + '</span></div>' +
        '<span class="history-result">' + (row.guessed_correctly ? "Correct" : "Completed") + '</span>' +
        '<button class="history-add" type="button" data-history-song="' + escapeHtml(row.song_key) + '"' +
        (canAdd ? "" : " disabled") + '>Add to Clear playlist</button></article>';
    }).join("");
  }
  function makeClearTrack(question) {
    const fullSongUrl = question.fullSongUrl
      ? new URL(question.fullSongUrl, window.location.href).href
      : "";
    return {
      id: question.songKey || question.id,
      title: question.answer,
      artist: question.artist || "SEIUN",
      album: question.album || "",
      releaseLabel: question.album || "Single",
      cover: question.coverUrl || null,
      audioUrl: fullSongUrl,
      lyrics: Array.isArray(question.lyrics) ? question.lyrics : []
    };
  }
  function openClearTrack(track) {
    if (!track || (!track.audioUrl && !track.packagePath)) return;
    const url = new URL("https://clear.hrmnx.site/add-to-playlist.html");
    url.searchParams.set("track", JSON.stringify(track));
    window.location.href = url.href;
  }
  function revealHint() {
    if (!currentQuestion) return;
    const target = $("#hint-letters");
    if (!target.hidden) { target.hidden = true; $("#hint-toggle").textContent = "hint?"; return; }
    const letters = String(currentQuestion.answer || "").toLowerCase().replace(/[^a-z0-9]/g, "").split("");
    for (let i = letters.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [letters[i], letters[j]] = [letters[j], letters[i]]; }
    target.textContent = letters.slice(0, Math.min(5, letters.length)).join("  ");
    target.hidden = false;
    target.classList.remove("hint-reveal"); void target.offsetWidth; target.classList.add("hint-reveal");
    $("#hint-toggle").textContent = "hide hint";
  }
  async function startGame() {
    await loadSongHistory();
    questions = Array.isArray(window.THINK2WINK_QUESTIONS)
      ? window.THINK2WINK_QUESTIONS.filter((item) => item && item.clipUrl && item.answer &&
          !guessedSongKeys.has(item.songKey || normalizeAnswer(item.answer)))
      : [];
    questionOrder = questions.map((_, index) => index).sort(() => Math.random() - .5);
    questionIndex = 0;
    showScreen("game"); renderWaveform();
    const gameScreen = $("#screen-game");
    if (!questionOrder.length) {
      gameScreen.classList.add("library-empty");
      $("#empty-library").hidden = false;
      $("#empty-library p").textContent = historyRows.length
        ? "you've guessed every available song."
        : tr("noClips");
      $("#empty-library span").textContent = historyRows.length
        ? "check your history log to revisit your guesses."
        : tr("noClipsExtra");
      $("#question-count").textContent = "";
      $("#game-title").textContent = tr("questionTitle");
      $("#round-label").textContent = tr("roundLabel");
      return;
    }
    gameScreen.classList.remove("library-empty");
    $("#empty-library").hidden = true;
    startRound();
  }
  function startRound() {
    stopAudio(); stopFullSong();
    attemptsRemaining = 5; roundId = window.crypto.randomUUID(); updateAttempts();
    $("#hint-letters").hidden = true; $("#hint-letters").textContent = ""; $("#hint-toggle").textContent = "hint?";
    currentQuestion = questions[questionOrder[questionIndex]];
    $("#game-title").textContent = tr("questionTitle");
    $("#round-label").textContent = tr("roundLabel");
    $("#feedback-detail").hidden = true;
    $("#feedback-detail").textContent = "";
    $("#add-to-clear").hidden = true;
    $("#song-answer").value = "";
    $("#clip-status").textContent = tr("clipReady");
    $("#play-clip").textContent = tr("playClip");
    $("#question-count").textContent = tr("roundCount", { current: questionIndex + 1, total: questionOrder.length });
    $("#game-score").textContent = String(score);
  }
  async function toggleClip() {
    if (!currentQuestion) return;
    if (!currentAudio) {
      currentAudio = new Audio(currentQuestion.clipUrl);
      currentAudio.preload = "auto";
      currentAudio.addEventListener("ended", () => { $("#play-clip").textContent = tr("playClip"); });
      currentAudio.addEventListener("error", () => {
        $("#clip-status").textContent = tr("clipError");
        $("#play-clip").textContent = tr("playClip");
      });
    }
    if (currentAudio.paused) {
      try {
        await currentAudio.play();
        $("#play-clip").textContent = tr("pauseClip");
        $("#clip-status").textContent = currentQuestion.instrument || tr("clipReady");
        playSfx("click");
      } catch (error) { $("#clip-status").textContent = tr("clipError"); }
    } else {
      currentAudio.pause(); $("#play-clip").textContent = tr("playClip");
    }
  }
  function normalizeAnswer(value) {
    return String(value || "").trim().toLocaleLowerCase()
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/[’‘“”"'.,!?，。！？、:：;；()[\]{}]/g, "")
      .replace(/\s+/g, " ");
  }
  async function submitAnswer(event) {
    event.preventDefault();
    if (!currentQuestion) return;
    const value = $("#song-answer").value;
    if (!value.trim()) { $("#clip-status").textContent = tr("enterAnswer"); $("#song-answer").focus(); return; }

    const auth = window.THINK2WINK_AUTH;
    if (!auth || !auth.user || !auth.client) { openAccountGate(); return; }

    const submitButton = $("#answer-form button[type='submit']");
    submitButton.disabled = true;
    $("#clip-status").textContent = "checking...";
    try {
      const { data, error } = await auth.client.rpc("think2wink_submit_answer", {
        p_question_id: currentQuestion.id,
        p_round_id: roundId,
        p_answer: value
      });
      if (error) throw error;
      const result = Array.isArray(data) ? data[0] : data;
      if (!result) throw new Error("The game couldn't verify that answer. Please try again.");

      lastAnswerCorrect = Boolean(result.correct);
      attemptsRemaining = Number(result.attempts_remaining ?? 0);
      score = Number(result.total_score ?? score);
      correctWins = Number(result.correct_count ?? correctWins);
      awardUnlocked = Boolean(result.award_unlocked);
      updateAttempts();
      updateAwardUI();
      stopAudio();
      if (lastAnswerCorrect) playFullSong();
      persist();
      playSfx(lastAnswerCorrect ? "correct" : "wrong");

      const feedback = $("#screen-feedback");
      feedback.classList.toggle("correct", lastAnswerCorrect);
      feedback.classList.toggle("wrong", !lastAnswerCorrect);
      $("#feedback-title").textContent = tr(lastAnswerCorrect ? "correct" : "wrong");
      $("#feedback-answer").textContent = tr(lastAnswerCorrect ? "yay" : "wrongAnswer");
      const feedbackDetail = $("#feedback-detail");
      feedbackDetail.hidden = !lastAnswerCorrect;
      feedbackDetail.textContent = lastAnswerCorrect ? currentQuestion.answer : "";
      const addButton = $("#add-to-clear");
      if (addButton) addButton.hidden = !lastAnswerCorrect;
      if (result.award_newly_unlocked && lastAnswerCorrect) {
        feedbackDetail.textContent += " · 15 wins! Clear demo access unlocked.";
      }
      if (result.completed) await loadSongHistory(auth);
      $("#feedback-next").textContent = tr(
        lastAnswerCorrect
          ? (questionIndex + 1 >= questionOrder.length ? "finishedTitle" : "nextRound")
          : (attemptsRemaining > 0 ? "tryAgain" : (questionIndex + 1 >= questionOrder.length ? "finishedTitle" : "nextRound"))
      );
      showScreen("feedback");
    } catch (error) {
      console.error("Think2Wink answer validation failed:", error);
      $("#clip-status").textContent = error.message || "Couldn't check your answer. Please try again.";
    } finally {
      submitButton.disabled = false;
    }
  }
  function nextRound() {
    if (!lastAnswerCorrect && attemptsRemaining > 0) {
      showScreen("game"); stopAudio(); $("#song-answer").value = ""; $("#clip-status").textContent = tr("clipReady"); updateAttempts(); return;
    }
    const completedSongKey = currentQuestion?.songKey;
    questionOrder = questionOrder.filter((index) => {
      const songKey = questions[index].songKey || normalizeAnswer(questions[index].answer);
      return songKey !== completedSongKey && !guessedSongKeys.has(songKey);
    });
    questionIndex = 0;
    if (!questionOrder.length) {
      stopAudio(); showScreen("result"); $("#final-score").textContent = String(score); return;
    }
    showScreen("game"); startRound();
  }
  function goHome() {
    stopAudio(); stopFullSong(); currentQuestion = null; showScreen("home"); persist();
  }

  $("#player-name").value = playerName;
  function openAccountGate() { window.location.href = "./auth.html"; }
  $("#home-title").addEventListener("click", () => { if (!window.THINK2WINK_AUTH?.user) openAccountGate(); });
  $("#home-title").setAttribute("tabindex", "0");
  $("#home-title").setAttribute("role", "link");
  $("#home-title").addEventListener("keydown", (event) => { if ((event.key === "Enter" || event.key === " ") && !window.THINK2WINK_AUTH?.user) { event.preventDefault(); openAccountGate(); } });
  $("#home-play").addEventListener("click", () => {
    if (!window.THINK2WINK_AUTH?.user) { openAccountGate(); return; }
    playerName = window.THINK2WINK_AUTH.name || $("#player-name").value.trim(); persist(); playSfx("click"); showScreen("intro");
  });
  function syncAccountGreeting(auth) {
    const title = $("#home-title"), nameBlock = $(".name-block");
    if (auth && auth.user) {
      playerName = auth.name || playerName;
      if (nameBlock) nameBlock.hidden = true;
      title.textContent = (auth.name || "there") + ", welcome back";
      persist();
      loadPlayerStats(auth);
      loadSongHistory(auth);
    } else {
      if (nameBlock) nameBlock.hidden = true;
      title.textContent = "who are you again?";
    }
  }
  if (window.THINK2WINK_AUTH_READY) window.THINK2WINK_AUTH_READY.then(syncAccountGreeting);
  document.addEventListener("think2wink:auth", (event) => syncAccountGreeting(event.detail));
  $("#intro-next").addEventListener("click", () => { playSfx("click"); showScreen("rules"); });
  $("#rules-next").addEventListener("click", () => { playSfx("click"); startGame(); });
  $("#play-clip").addEventListener("click", toggleClip);
  $("#hint-toggle").addEventListener("click", revealHint);
  $("#answer-form").addEventListener("submit", submitAnswer);
  $("#feedback-next").addEventListener("click", nextRound);
  $("#open-history")?.addEventListener("click", async () => { await loadSongHistory(); showScreen("history"); });
  $("#result-history")?.addEventListener("click", async () => { await loadSongHistory(); showScreen("history"); });
  $("#history-home")?.addEventListener("click", goHome);
  $("#add-to-clear")?.addEventListener("click", () => openClearTrack(makeClearTrack(currentQuestion)));
  $("#history-list")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-history-song]");
    if (!button) return;
    const row = historyRows.find((item) => item.song_key === button.dataset.historySong);
    if (!row) return;
    const track = row.clear_track && typeof row.clear_track === "object" ? row.clear_track : {};
    openClearTrack({
      id: row.song_key,
      title: row.song_title,
      artist: row.artist_name || "SEIUN",
      album: row.album_title || "",
      releaseLabel: row.album_title || "Single",
      cover: row.cover_url || null,
      ...track
    });
  });
  $("#game-home").addEventListener("click", goHome);
  $("#result-home").addEventListener("click", goHome);
  $("#open-awards").addEventListener("click", () => { playSfx("click"); showScreen("awards"); });
  $("#awards-home").addEventListener("click", goHome);
  $("#sound-toggle").addEventListener("click", () => {
    soundEnabled = !soundEnabled; persist();
    $("#sound-toggle").textContent = tr(soundEnabled ? "soundOn" : "soundOff");
    $("#sound-toggle").setAttribute("aria-pressed", String(soundEnabled));
    if (soundEnabled) playSfx("click");
  });
  $$("[data-lang]").forEach((button) => {
    button.addEventListener("click", () => {
      language = button.dataset.lang; persist(); applyLanguage(); playSfx("click");
    });
  });
  applyLanguage(); persist(); renderWaveform();
})();