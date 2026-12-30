/* ==========================================================================
   斑马奇趣英语岛 · 核心闯关游戏引擎
   支持：男孩/女孩双轨差异化、10关渐进式 Zebra 闭环、6种互动玩法、
   微信触控优化、离线本地存档、家长长按设置与15分钟护眼提醒
   ========================================================================== */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'zebra_english_island_v1';

  /* ==================== DEFAULT STATE & PERSISTENCE ==================== */
  function createDefaultProfile() {
    return {
      unlockedLevel: 1,
      stars: {},        // { levelId: 1..3 }
      stickers: [],     // [ levelId, ... ]
      learnedWords: []  // [ 'Red', 'Apple', ... ]
    };
  }

  function loadState() {
    var base = {
      mode: null, // 'boy' | 'girl' | null
      profiles: {
        boy: createDefaultProfile(),
        girl: createDefaultProfile()
      },
      settings: {
        voiceEngine: 'auto',
        rate: 0.78,
        bilingual: false,
        unlockAll: false,
        eyecareMinutes: 15
      }
    };
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      var parsed = JSON.parse(raw);
      if (parsed.mode === 'boy' || parsed.mode === 'girl') base.mode = parsed.mode;
      if (parsed.profiles) {
        if (parsed.profiles.boy) base.profiles.boy = Object.assign(createDefaultProfile(), parsed.profiles.boy);
        if (parsed.profiles.girl) base.profiles.girl = Object.assign(createDefaultProfile(), parsed.profiles.girl);
      }
      if (parsed.settings) {
        base.settings = Object.assign(base.settings, parsed.settings);
      }
    } catch (e) {}
    return base;
  }

  var state = loadState();

  function saveState() {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  /* ==================== RUNTIME SESSION STATE ==================== */
  var currentScreen = 'welcome';
  var activeLevel = null;
  var activePhase = 'discover'; // 'discover' | 'find' | 'mini' | 'speak'
  var phaseState = {};
  var idleTimer = null;
  var autoSpeakTimer = null;
  var toastTimer = null;
  var activeSeconds = 0;
  var eyecareNextTriggerSec = (state.settings.eyecareMinutes || 15) * 60;
  var activeAzIndex = 0;

  /* ==================== DOM HELPERS ==================== */
  function $(id) { return document.getElementById(id); }

  function showToast(msg) {
    var el = $('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('show');
    }, 2200);
  }

  function clearIdleTimer() {
    if (idleTimer) {
      clearTimeout(idleTimer);
      idleTimer = null;
    }
  }

  function clearAutoSpeakTimer() {
    if (autoSpeakTimer) {
      clearTimeout(autoSpeakTimer);
      autoSpeakTimer = null;
    }
  }

  function scheduleAutoSpeak(enText, zhHint, delayMs, withIdle) {
    clearAutoSpeakTimer();
    autoSpeakTimer = setTimeout(function () {
      autoSpeakTimer = null;
      if (currentScreen !== 'play') return;
      ZebraAudio.speak(enText, zhHint);
      if (withIdle) scheduleIdleReminder(enText, zhHint);
    }, delayMs || 240);
  }

  function scheduleIdleReminder(enText, zhHint) {
    clearIdleTimer();
    idleTimer = setTimeout(function () {
      if (currentScreen !== 'play') return;
      ZebraAudio.speak(enText, zhHint);
      var btn = document.querySelector('.prompt-speak-btn');
      if (btn) {
        btn.classList.add('speaking');
        setTimeout(function () { btn.classList.remove('speaking'); }, 900);
      }
    }, 8500);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function getTheme() {
    return ZebraData.THEMES[state.mode || 'boy'];
  }

  function getProfile() {
    return state.profiles[state.mode || 'boy'];
  }

  function getLevels() {
    return ZebraData.getLevelsForMode(state.mode || 'boy');
  }

  /* ==================== PARTICLE, PRAISE, POP-RING & FLY-TREAT FX ==================== */
  function burstFX(x, y, count) {
    var layer = $('fx-layer');
    if (!layer) return;
    var n = count || 16;
    var colors = state.mode === 'girl'
      ? ['#F472B6', '#C084FC', '#FDE047', '#38BDF8', '#FB7185']
      : ['#38BDF8', '#4ADE80', '#FACC15', '#FB923C', '#EF4444'];

    for (var i = 0; i < n; i++) {
      var p = document.createElement('div');
      var isRibbon = i % 3 === 0;
      p.className = 'fx-particle' + (isRibbon ? ' shape-ribbon' : '');
      var angle = (Math.PI * 2 * i) / n + (Math.random() - 0.5) * 0.45;
      var dist = 58 + Math.random() * 102;
      p.style.left = x + 'px';
      p.style.top = y + 'px';
      p.style.background = colors[i % colors.length];
      if (isRibbon) {
        p.style.width = '14px';
        p.style.height = '7px';
      } else {
        var sz = (9 + Math.random() * 8) + 'px';
        p.style.width = sz;
        p.style.height = sz;
        p.style.borderRadius = '50%';
      }
      p.style.setProperty('--tx', Math.round(Math.cos(angle) * dist) + 'px');
      p.style.setProperty('--ty', Math.round(Math.sin(angle) * dist - 22) + 'px');
      p.style.setProperty('--rot', Math.round((Math.random() - 0.5) * 420) + 'deg');
      layer.appendChild(p);
      setTimeout(function (node) {
        if (node.parentNode) node.parentNode.removeChild(node);
      }, 920, p);
    }

    var s = document.createElement('div');
    s.className = 'fx-star';
    s.innerHTML = ZebraArt.icon('star');
    s.style.left = x + 'px';
    s.style.top = y + 'px';
    layer.appendChild(s);
    setTimeout(function () {
      if (s.parentNode) s.parentNode.removeChild(s);
    }, 960);
  }

  function showFloatingPraise(el, text) {
    var layer = $('fx-layer');
    if (!layer || !el) return;
    var r = el.getBoundingClientRect();
    var p = document.createElement('div');
    p.className = 'fx-praise';
    p.textContent = text || 'Awesome!';
    p.style.left = Math.max(70, Math.min(window.innerWidth - 70, r.left + r.width / 2)) + 'px';
    p.style.top = Math.max(70, r.top + 10) + 'px';
    layer.appendChild(p);
    setTimeout(function () {
      if (p.parentNode) p.parentNode.removeChild(p);
    }, 980);
  }

  function spawnPopRing(el) {
    var layer = $('fx-layer');
    if (!layer || !el) return;
    var r = el.getBoundingClientRect();
    var ring = document.createElement('div');
    ring.className = 'fx-pop-ring';
    ring.style.left = (r.left + r.width / 2) + 'px';
    ring.style.top = (r.top + r.height / 2) + 'px';
    layer.appendChild(ring);
    setTimeout(function () {
      if (ring.parentNode) ring.parentNode.removeChild(ring);
    }, 480);
  }

  function flyTreatToBuddy(fromEl, toEl, artKey) {
    var layer = $('fx-layer');
    if (!layer || !fromEl || !toEl) return;
    var r1 = fromEl.getBoundingClientRect();
    var r2 = toEl.getBoundingClientRect();
    var node = document.createElement('div');
    node.className = 'fx-fly-treat';
    node.innerHTML = ZebraArt.get(artKey);
    var sx = r1.left + r1.width / 2;
    var sy = r1.top + r1.height / 2;
    var dx = (r2.left + r2.width / 2) - sx;
    var dy = (r2.top + r2.height / 2) - sy;
    node.style.left = sx + 'px';
    node.style.top = sy + 'px';
    layer.appendChild(node);
    requestAnimationFrame(function () {
      node.style.transform = 'translate(' + Math.round(dx) + 'px,' + Math.round(dy) + 'px) scale(0.55) rotate(14deg)';
      node.style.opacity = '0.2';
    });
    setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 450);
  }

  function hydrateStaticIcons() {
    var logo = $('welcome-logo-art');
    if (logo) logo.innerHTML = ZebraArt.get('zebra');
    var nodes = document.querySelectorAll('[data-ui-icon]');
    for (var i = 0; i < nodes.length; i++) {
      var name = nodes[i].getAttribute('data-ui-icon');
      nodes[i].innerHTML = ZebraArt.icon(name);
    }
  }

  function burstFromEl(el, count) {
    if (!el) {
      burstFX(window.innerWidth / 2, window.innerHeight / 2, count || 22);
      return;
    }
    var r = el.getBoundingClientRect();
    burstFX(r.left + r.width / 2, r.top + r.height / 2, count || 18);
  }

  function showerConfetti() {
    var w = window.innerWidth;
    var h = window.innerHeight;
    burstFX(w * 0.25, h * 0.32, 20);
    setTimeout(function () { burstFX(w * 0.75, h * 0.32, 20); }, 160);
    setTimeout(function () { burstFX(w * 0.5, h * 0.24, 24); }, 320);
  }

  /* ==================== SCREEN NAVIGATION & THEME ==================== */
  function applyTheme(mode) {
    state.mode = mode;
    document.body.setAttribute('data-theme', mode);
    var metaTheme = $('meta-theme-color');
    if (metaTheme) metaTheme.setAttribute('content', ZebraData.THEMES[mode].themeColor);
    saveState();
  }

  function switchScreen(name) {
    clearIdleTimer();
    clearAutoSpeakTimer();
    ZebraAudio.stop();
    currentScreen = name;
    var screens = document.querySelectorAll('.screen');
    for (var i = 0; i < screens.length; i++) {
      screens[i].classList.remove('active');
    }
    var target = $('screen-' + name);
    if (target) target.classList.add('active');
  }

  function openModal(id) {
    var m = $(id);
    if (m) {
      m.classList.add('open');
      m.setAttribute('aria-hidden', 'false');
    }
  }

  function closeModal(id) {
    var m = $(id);
    if (m) {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    }
  }

  /* ==================== SCREEN 1: WELCOME ==================== */
  function renderWelcome() {
    $('welcome-boy-art').innerHTML = ZebraArt.get('boy-hero');
    $('welcome-girl-art').innerHTML = ZebraArt.get('girl-hero');
  }

  function selectHeroMode(mode, silent) {
    ZebraAudio.unlock();
    applyTheme(mode);
    renderMap();
    switchScreen('map');
    if (!silent) {
      ZebraAudio.sfx.fanfare(ZebraData.THEMES[mode].victorySound);
      setTimeout(function () {
        var t = getTheme();
        ZebraAudio.speak(t.greetingEn, t.greetingZh);
      }, 320);
    }
  }

  /* ==================== SCREEN 2: ADVENTURE MAP ==================== */
  function renderMap() {
    var theme = getTheme();
    var profile = getProfile();
    var levels = getLevels();

    /* Top bar */
    $('topbar-hero-icon').innerHTML = ZebraArt.get(theme.heroArt);
    $('topbar-hero-name').textContent = theme.heroName;

    var totalStars = 0;
    var completedCount = 0;
    for (var k in profile.stars) {
      if (profile.stars.hasOwnProperty(k)) {
        totalStars += profile.stars[k];
        if (profile.stars[k] > 0) completedCount++;
      }
    }
    $('topbar-star-count').textContent = String(totalStars);
    $('topbar-sticker-count').textContent = profile.stickers.length + '/' + levels.length;

    /* Banner */
    $('map-buddy-art').innerHTML = ZebraArt.get(theme.buddyArt);
    $('map-world-tag').textContent = theme.worldBannerTag;
    $('map-greeting').textContent = theme.greetingEn;
    $('map-sub').textContent = '已完成 ' + completedCount + '/' + levels.length + ' 关 · 已收集 ' + profile.stickers.length + ' 枚贴纸';

    /* Worlds & Levels */
    var listEl = $('map-worlds-list');
    var html = '';
    var unlockAll = Boolean(state.settings.unlockAll);

    for (var w = 0; w < theme.worlds.length; w++) {
      var world = theme.worlds[w];
      var worldDone = 0;
      for (var wd = 0; wd < world.levels.length; wd++) {
        if ((profile.stars[world.levels[wd]] || 0) > 0) worldDone++;
      }
      html += '<section class="world-section world-accent-' + (w + 1) + '">';
      html += '<div class="world-header">';
      html += '<div class="world-title-group">';
      html += '<h3 class="world-title">' + world.title + '</h3>';
      html += '<span class="world-progress-pill">' + worldDone + '/' + world.levels.length + '</span>';
      html += '</div>';
      if (world.isPhonicsWorld) {
        html += '<button type="button" class="world-action-btn" data-open-az="1"><span class="ui-svg-icon ui-svg-xs">' + ZebraArt.icon('abc') + '</span><span>A-Z 点读墙</span></button>';
      } else {
        html += '<span class="world-badge">' + world.badge + '</span>';
      }
      html += '</div>';
      html += '<div class="level-grid">';

      for (var j = 0; j < world.levels.length; j++) {
        var lid = world.levels[j];
        var lv = levels[lid - 1];
        var stars = profile.stars[lid] || 0;
        var isUnlocked = unlockAll || lid <= profile.unlockedLevel;
        var isDone = stars > 0;
        var isCurrent = !isDone && lid === profile.unlockedLevel;

        var cls = 'level-card';
        if (!isUnlocked) cls += ' locked';
        else if (isDone) cls += ' is-done';
        else if (isCurrent) cls += ' is-current';

        html += '<button type="button" class="' + cls + '" data-level-id="' + lid + '" ' + (isUnlocked ? '' : 'aria-disabled="true"') + '>';
        html += '<span class="level-num-pill">第 ' + lid + ' 关</span>';
        if (!isUnlocked) {
          html += '<span class="level-lock-pill" aria-hidden="true">' + ZebraArt.icon('lock') + '</span>';
        } else if (lv.exclusiveTag) {
          html += '<span class="level-theme-tag">' + lv.exclusiveTag + '</span>';
        }
        html += '<div class="level-icon-wrap">' + ZebraArt.get(lv.icon) + '</div>';
        html += '<div class="level-title-zh">' + lv.titleZh + '</div>';
        html += '<div class="level-title-en">' + lv.titleEn + '</div>';
        if (isCurrent) {
          html += '<div class="level-play-tag">去玩吧 ▶</div>';
        } else {
          html += '<div class="level-stars-row">';
          for (var st = 1; st <= 3; st++) {
            html += '<span class="lv-star">' + ZebraArt.icon(st <= stars ? 'star' : 'star-dim') + '</span>';
          }
          html += '</div>';
        }
        html += '</button>';
      }

      html += '</div></section>';
    }

    listEl.innerHTML = html;

    /* Bind A-Z soundboard shortcut inside Phonics World */
    var azBtns = listEl.querySelectorAll('[data-open-az]');
    for (var a = 0; a < azBtns.length; a++) {
      azBtns[a].addEventListener('click', function () {
        ZebraAudio.unlock();
        ZebraAudio.sfx.tap();
        openAlphabetWall();
      });
    }

    /* Bind level clicks */
    var cards = listEl.querySelectorAll('.level-card');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function () {
        ZebraAudio.unlock();
        var lid = parseInt(this.getAttribute('data-level-id'), 10);
        if (this.classList.contains('locked')) {
          ZebraAudio.sfx.wrong();
          showToast('先完成前面的关卡就会解锁哦！(家长设置可一键全解锁)');
          return;
        }
        ZebraAudio.sfx.tap();
        startLevel(lid);
      });
    }
  }

  /* ==================== SCREEN 3: LEVEL RUNNER ==================== */
  function startLevel(levelId) {
    var levels = getLevels();
    activeLevel = levels[levelId - 1];
    if (!activeLevel) return;

    activePhase = 'discover';
    phaseState = {
      heardMap: {},
      mistakes: 0,
      earnedStars: 0
    };

    switchScreen('play');
    updatePlayHUD(0, 12, '1. 听音认词');
    renderPhaseDiscover();
  }

  function updatePlayHUD(litStars, progressPct, badgeText) {
    $('play-phase-badge').textContent = badgeText;
    $('play-progress-fill').style.width = Math.max(6, Math.min(100, progressPct)) + '%';
    var stars = $('play-stars-hud').querySelectorAll('.hud-star');
    for (var i = 0; i < stars.length; i++) {
      var isLit = i < litStars;
      stars[i].classList.toggle('lit', isLit);
      stars[i].innerHTML = ZebraArt.icon(isLit ? 'star' : 'star-dim');
    }
  }

  function buildPromptBar(enTitle, zhSub) {
    var theme = getTheme();
    return (
      '<div class="stage-prompt-bar">' +
      '  <button type="button" class="prompt-buddy" id="prompt-buddy" aria-label="点小伙伴重听语音">' + ZebraArt.get(theme.buddyArt) + '</button>' +
      '  <div class="prompt-copy">' +
      '    <div class="prompt-en">' + enTitle + '</div>' +
      '    <div class="prompt-zh">' + zhSub + '</div>' +
      '  </div>' +
      '  <button type="button" class="prompt-speak-btn" id="btn-prompt-speak" aria-label="再听一遍"><span class="ui-svg-icon ui-svg-lg">' + ZebraArt.icon('speaker') + '</span></button>' +
      '</div>'
    );
  }

  function wirePromptSpeak(speakEn, speakZh) {
    function triggerSpeak() {
      ZebraAudio.unlock();
      var btn = $('btn-prompt-speak');
      if (btn) btn.classList.add('speaking');
      buddyReact('cheer');
      ZebraAudio.speak(speakEn, speakZh, {
        onEnd: function () { if (btn) btn.classList.remove('speaking'); }
      });
      setTimeout(function () { if (btn) btn.classList.remove('speaking'); }, 1500);
    }
    var btn = $('btn-prompt-speak');
    if (btn) btn.addEventListener('click', triggerSpeak);
    var buddy = $('prompt-buddy');
    if (buddy) {
      buddy.addEventListener('click', function () {
        burstFromEl(buddy, 8);
        triggerSpeak();
      });
    }
  }

  function buddyReact(type) {
    var el = $('prompt-buddy');
    if (!el) return;
    el.classList.remove('cheer', 'nudge');
    void el.offsetWidth;
    el.classList.add(type === 'cheer' ? 'cheer' : 'nudge');
  }

  function recordLearnedWord(wordEn) {
    var profile = getProfile();
    if (profile.learnedWords.indexOf(wordEn) === -1) {
      profile.learnedWords.push(wordEn);
      saveState();
    }
  }

  /* -------------------- PHASE 1: WORD DISCOVERY -------------------- */
  function renderPhaseDiscover() {
    var lv = activeLevel;
    var main = $('play-main');
    var heardCount = Object.keys(phaseState.heardMap).length;
    var total = lv.words.length;
    var minRequired = Math.min(3, total);

    var html = buildPromptBar(
      lv.titleEn + ' · 点一点听英语',
      '点击卡片听发音（已认识 ' + heardCount + '/' + total + '）',
      lv.titleEn + '! Tap and listen!',
      '点一点图片听英语吧'
    );

    html += '<div class="discover-grid">';
    for (var i = 0; i < lv.words.length; i++) {
      var w = lv.words[i];
      var isHeard = Boolean(phaseState.heardMap[w.id]);
      html += '<button type="button" class="word-card' + (isHeard ? ' heard' : '') + '" data-word-idx="' + i + '">';
      html += '<span class="word-card-check">' + ZebraArt.icon('check') + '</span>';
      html += '<div class="word-card-art">' + ZebraArt.get(w.art) + '</div>';
      html += '<div class="word-card-label">' + w.en + '</div>';
      html += '<div class="word-card-sub">' + w.zh + '</div>';
      html += '</button>';
    }
    html += '</div>';

    var ready = heardCount >= minRequired;
    html += '<div class="stage-footer">';
    html += '<button type="button" id="btn-start-find" class="big-btn big-btn-primary' + (ready ? ' pulse-ready' : '') + '">';
    html += ready ? '太棒啦！开始闯关 ▶' : '点亮 ' + minRequired + ' 张卡片去闯关 (' + heardCount + '/' + minRequired + ')';
    html += '</button>';
    html += '</div>';

    main.innerHTML = html;
    wirePromptSpeak(lv.titleEn, lv.titleZh);

    /* Speak welcome for this level on first render */
    if (heardCount === 0) {
      scheduleAutoSpeak(lv.titleEn + '!', lv.titleZh, 220, false);
    }

    var cards = main.querySelectorAll('.word-card');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function () {
        ZebraAudio.unlock();
        clearAutoSpeakTimer();
        var idx = parseInt(this.getAttribute('data-word-idx'), 10);
        var w = lv.words[idx];
        ZebraAudio.sfx.tap();
        ZebraAudio.speak(w.speak, w.zh);
        this.classList.remove('pop-anim');
        void this.offsetWidth;
        this.classList.add('pop-anim', 'heard');
        burstFromEl(this, 10);
        buddyReact('cheer');

        phaseState.heardMap[w.id] = true;
        recordLearnedWord(w.en);

        var count = Object.keys(phaseState.heardMap).length;
        var zhEl = main.querySelector('.prompt-zh');
        if (zhEl) zhEl.textContent = '点击卡片听发音（已认识 ' + count + '/' + total + '）';
        updatePlayHUD(0, 10 + Math.round((count / total) * 18), '1. 听音认词');

        var nextBtn = $('btn-start-find');
        if (nextBtn) {
          if (count >= minRequired) {
            nextBtn.textContent = '太棒啦！开始闯关 ▶';
            nextBtn.classList.add('pulse-ready');
          } else {
            nextBtn.textContent = '点亮 ' + minRequired + ' 张卡片去闯关 (' + count + '/' + minRequired + ')';
          }
        }
      });
    }

    $('btn-start-find').addEventListener('click', function () {
      ZebraAudio.unlock();
      var count = Object.keys(phaseState.heardMap).length;
      if (count < 1) {
        ZebraAudio.sfx.wrong();
        showToast('先点一张图片听听发音吧 👆');
        return;
      }
      ZebraAudio.sfx.correct();
      startPhaseFind();
    });
  }

  /* -------------------- PHASE 2: LISTEN & FIND -------------------- */
  function startPhaseFind() {
    activePhase = 'find';
    var lv = activeLevel;
    var queue = shuffle(lv.words).slice(0, Math.min(4, lv.words.length));
    phaseState.findQueue = queue;
    phaseState.findIndex = 0;
    phaseState.roundMisses = 0;
    phaseState.locked = false;
    /* Speak Round 1 synchronously inside user click gesture so iOS/WeChat autoplay NEVER blocks it */
    renderFindRound(true);
  }

  function renderFindRound(speakImmediately) {
    var lv = activeLevel;
    var target = phaseState.findQueue[phaseState.findIndex];
    var totalRounds = phaseState.findQueue.length;
    phaseState.roundMisses = 0;
    phaseState.locked = false;

    var progress = 30 + Math.round((phaseState.findIndex / totalRounds) * 28);
    updatePlayHUD(0, progress, '2. 听音寻宝 (' + (phaseState.findIndex + 1) + '/' + totalRounds + ')');

    /* Build choices */
    var choiceCount = Math.min(lv.findChoices || 3, lv.words.length);
    var distractors = shuffle(lv.words.filter(function (w) { return w.id !== target.id; })).slice(0, choiceCount - 1);
    var options = shuffle([target].concat(distractors));

    var askEn = 'Find ' + target.speak + '!';
    var askZh = '听一听，找出 ' + target.en + '（点喇叭可再听）';

    var main = $('play-main');
    var colsClass = choiceCount === 3 ? 'cols-3' : 'cols-2';

    var html = buildPromptBar('Find ' + target.en + '!', askZh, askEn, target.zh);
    html += '<div class="quiz-grid ' + colsClass + '">';
    for (var i = 0; i < options.length; i++) {
      var opt = options[i];
      html += '<button type="button" class="word-card quiz-card" data-opt-id="' + opt.id + '">';
      html += '<div class="word-card-art">' + ZebraArt.get(opt.art) + '</div>';
      html += '<div class="word-card-label">' + opt.en + '</div>';
      html += '</button>';
    }
    html += '</div>';
    html += '<div class="stage-footer"></div>';

    main.innerHTML = html;
    wirePromptSpeak(askEn, target.zh);
    if (speakImmediately) {
      clearAutoSpeakTimer();
      ZebraAudio.speak(askEn, target.zh);
      scheduleIdleReminder(askEn, target.zh);
    } else {
      scheduleAutoSpeak(askEn, target.zh, 240, true);
    }

    var cards = main.querySelectorAll('.quiz-card');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function () {
        if (phaseState.locked) return;
        ZebraAudio.unlock();
        clearIdleTimer();
        clearAutoSpeakTimer();
        var pickedId = this.getAttribute('data-opt-id');

        if (pickedId === target.id) {
          phaseState.locked = true;
          ZebraAudio.sfx.correct();
          this.classList.add('heard', 'pop-anim');
          burstFromEl(this, 20);
          buddyReact('cheer');
          recordLearnedWord(target.en);

          var praises = ['Awesome!', 'Great job!', 'Super!', 'Yes!'];
          var p = praises[phaseState.findIndex % praises.length];
          showFloatingPraise(this, p);
          ZebraAudio.speak(p + ' ' + target.speak + '!');

          setTimeout(function () {
            phaseState.findIndex++;
            if (phaseState.findIndex >= totalRounds) {
              phaseState.earnedStars = 1;
              updatePlayHUD(1, 58, '⭐ 获得第 1 颗星！');
              startPhaseMini();
            } else {
              renderFindRound();
            }
          }, 1150);
        } else {
          phaseState.roundMisses++;
          phaseState.mistakes++;
          ZebraAudio.sfx.wrong();
          this.classList.remove('wrong-anim');
          void this.offsetWidth;
          this.classList.add('wrong-anim');
          buddyReact('nudge');
          ZebraAudio.speak('Try again! ' + target.speak + '!', target.zh);

          if (phaseState.roundMisses >= 2) {
            var rightBtn = main.querySelector('[data-opt-id="' + target.id + '"]');
            if (rightBtn) rightBtn.classList.add('hint-glow');
          }
          scheduleIdleReminder(askEn, target.zh);
        }
      });
    }
  }

  /* -------------------- PHASE 3: INTERACTIVE MINI-GAMES -------------------- */
  function startPhaseMini() {
    activePhase = 'mini';
    var type = activeLevel.miniGame;
    if (type === 'count') {
      startMiniCount();
    } else if (type === 'feed') {
      startMiniFeed();
    } else if (type === 'body') {
      startMiniBody();
    } else if (type === 'sentence') {
      startMiniSentence();
    } else if (type === 'phonics') {
      startMiniPhonics();
    } else {
      startMiniBubbles();
    }
  }

  function finishPhaseMini() {
    phaseState.earnedStars = 2;
    updatePlayHUD(2, 86, '⭐⭐ 获得第 2 颗星！');
    setTimeout(function () {
      startPhaseSpeak();
    }, 550);
  }

  /* MINI-GAME A: BUBBLE / BALLOON POP */
  function startMiniBubbles() {
    var lv = activeLevel;
    var items = shuffle(lv.words).slice(0, Math.min(4, lv.words.length));
    phaseState.bubbleItems = items;
    phaseState.bubbleOrder = shuffle(items);
    phaseState.bubbleIdx = 0;
    phaseState.roundMisses = 0;
    phaseState.locked = false;

    var main = $('play-main');
    var first = phaseState.bubbleOrder[0];
    updatePlayHUD(1, 62, '3. ' + lv.miniTitle + ' (1/' + items.length + ')');

    var html = buildPromptBar(
      'Pop ' + first.en + '!',
      lv.miniTitle + ' · 戳破对应的泡泡',
      'Pop ' + first.speak + '!',
      first.zh
    );

    html += '<div class="bubble-arena" id="bubble-arena">';
    for (var i = 0; i < items.length; i++) {
      var it = items[i];
      html += '<button type="button" class="bubble-btn" data-bubble-id="' + it.id + '" aria-label="' + it.en + '">';
      html += '<div class="bubble-art">' + ZebraArt.get(it.art) + '</div>';
      html += '</button>';
    }
    html += '</div>';
    html += '<div class="stage-footer"></div>';

    main.innerHTML = html;

    function announceCurrentBubble() {
      var target = phaseState.bubbleOrder[phaseState.bubbleIdx];
      if (!target) return;
      var enEl = main.querySelector('.prompt-en');
      if (enEl) enEl.textContent = 'Pop ' + target.en + '!';
      updatePlayHUD(1, 62 + Math.round((phaseState.bubbleIdx / items.length) * 24), '3. ' + lv.miniTitle + ' (' + (phaseState.bubbleIdx + 1) + '/' + items.length + ')');

      /* Re-wire speak & buddy buttons cleanly */
      var btn = $('btn-prompt-speak');
      if (btn) {
        var clone = btn.cloneNode(true);
        btn.parentNode.replaceChild(clone, btn);
        clone.addEventListener('click', function () {
          ZebraAudio.unlock();
          ZebraAudio.speak('Pop ' + target.speak + '!', target.zh);
        });
      }
      var buddy = $('prompt-buddy');
      if (buddy) {
        var bClone = buddy.cloneNode(true);
        buddy.parentNode.replaceChild(bClone, buddy);
        bClone.addEventListener('click', function () {
          ZebraAudio.unlock();
          burstFromEl(bClone, 8);
          ZebraAudio.speak('Pop ' + target.speak + '!', target.zh);
        });
      }
      ZebraAudio.speak('Pop ' + target.speak + '!', target.zh);
      scheduleIdleReminder('Pop ' + target.speak + '!', target.zh);
    }

    clearAutoSpeakTimer();
    autoSpeakTimer = setTimeout(function () {
      autoSpeakTimer = null;
      if (currentScreen !== 'play') return;
      announceCurrentBubble();
    }, 280);

    var btns = main.querySelectorAll('.bubble-btn');
    for (var b = 0; b < btns.length; b++) {
      btns[b].addEventListener('click', function () {
        if (phaseState.locked || this.classList.contains('popped')) return;
        ZebraAudio.unlock();
        clearIdleTimer();
        clearAutoSpeakTimer();
        var target = phaseState.bubbleOrder[phaseState.bubbleIdx];
        var bid = this.getAttribute('data-bubble-id');

        if (bid === target.id) {
          phaseState.locked = true;
          phaseState.roundMisses = 0;
          ZebraAudio.sfx.pop();
          this.classList.remove('hint-glow');
          this.classList.add('popped');
          spawnPopRing(this);
          burstFromEl(this, 22);
          showFloatingPraise(this, 'Pop! ' + target.en);
          buddyReact('cheer');
          ZebraAudio.speak('Pop! ' + target.speak + '!');

          setTimeout(function () {
            phaseState.bubbleIdx++;
            phaseState.locked = false;
            if (phaseState.bubbleIdx >= phaseState.bubbleOrder.length) {
              finishPhaseMini();
            } else {
              announceCurrentBubble();
            }
          }, 900);
        } else {
          phaseState.roundMisses++;
          phaseState.mistakes++;
          ZebraAudio.sfx.wrong();
          this.classList.remove('wrong-anim');
          void this.offsetWidth;
          this.classList.add('wrong-anim');
          buddyReact('nudge');
          ZebraAudio.speak('Pop ' + target.speak + '!', target.zh);
          if (phaseState.roundMisses >= 2) {
            var rightB = main.querySelector('[data-bubble-id="' + target.id + '"]');
            if (rightB) rightB.classList.add('hint-glow');
          }
          scheduleIdleReminder('Pop ' + target.speak + '!', target.zh);
        }
      });
    }
  }

  /* MINI-GAME B: COUNT & COLLECT (LEVEL 2 NUMBERS) */
  function startMiniCount() {
    phaseState.countTargets = [2, 3, 5];
    phaseState.countRound = 0;
    renderCountRound();
  }

  function renderCountRound() {
    var theme = getTheme();
    var targetN = phaseState.countTargets[phaseState.countRound];
    var wordMap = { 1: 'One', 2: 'Two', 3: 'Three', 4: 'Four', 5: 'Five' };
    var currentCount = 0;
    var done = false;

    updatePlayHUD(1, 62 + phaseState.countRound * 8, '3. ' + activeLevel.miniTitle + ' (' + (phaseState.countRound + 1) + '/3)');

    var main = $('play-main');
    var askEn = 'Count ' + wordMap[targetN] + '!';
    var html = buildPromptBar(
      'Count ' + targetN + ' (' + wordMap[targetN] + ')!',
      '请点一点，数出 ' + targetN + ' 个' + theme.countTokenName + '吧！',
      askEn,
      '数出 ' + targetN + ' 个'
    );

    html += '<div class="count-arena">';
    html += '<div class="count-target-pill" id="count-pill">已数：0 / ' + targetN + '</div>';
    html += '<div class="count-items-row">';
    for (var i = 0; i < 5; i++) {
      html += '<button type="button" class="count-token" style="position:relative" data-idx="' + i + '" aria-label="点我计数">';
      html += ZebraArt.get(theme.countTokenArt);
      html += '</button>';
    }
    html += '</div></div>';
    html += '<div class="stage-footer"></div>';

    main.innerHTML = html;
    wirePromptSpeak(askEn, '数出 ' + targetN + ' 个');
    scheduleAutoSpeak(askEn, '', 240, true);

    var tokens = main.querySelectorAll('.count-token');
    for (var t = 0; t < tokens.length; t++) {
      tokens[t].addEventListener('click', function () {
        if (done || this.classList.contains('counted')) return;
        ZebraAudio.unlock();
        clearIdleTimer();
        clearAutoSpeakTimer();
        currentCount++;
        this.classList.add('counted');
        var badge = document.createElement('span');
        badge.className = 'count-num-badge';
        badge.textContent = String(currentCount);
        this.appendChild(badge);

        ZebraAudio.sfx.count(currentCount);
        burstFromEl(this, 12);
        buddyReact('cheer');
        $('count-pill').textContent = '已数：' + currentCount + ' / ' + targetN;

        if (currentCount >= targetN) {
          done = true;
          ZebraAudio.speak(wordMap[currentCount] + '! Yay! ' + wordMap[targetN] + '!');
          setTimeout(function () { ZebraAudio.sfx.correct(); }, 200);
          setTimeout(function () {
            phaseState.countRound++;
            if (phaseState.countRound >= phaseState.countTargets.length) {
              finishPhaseMini();
            } else {
              renderCountRound();
            }
          }, 1250);
        } else {
          ZebraAudio.speak(wordMap[currentCount] + '!');
          scheduleIdleReminder(askEn);
        }
      });
    }
  }

  /* MINI-GAME C: FEED THE BUDDY (FRUITS / ANIMALS) */
  function startMiniFeed() {
    phaseState.feedQueue = shuffle(activeLevel.words).slice(0, 3);
    phaseState.feedIdx = 0;
    renderFeedRound();
  }

  function renderFeedRound() {
    var lv = activeLevel;
    var theme = getTheme();
    var target = phaseState.feedQueue[phaseState.feedIdx];
    var isFruit = lv.id === 3;
    var isFamily = lv.id === 4;
    phaseState.roundMisses = 0;
    phaseState.locked = false;

    updatePlayHUD(1, 62 + phaseState.feedIdx * 8, '3. ' + lv.miniTitle + ' (' + (phaseState.feedIdx + 1) + '/3)');

    var distractors = shuffle(lv.words.filter(function (w) { return w.id !== target.id; })).slice(0, 2);
    var tray = shuffle([target].concat(distractors));

    var askEn = isFruit ? ('I want ' + target.speak + '!') : ('Hello, ' + target.speak + '!');
    var bubbleText = isFruit ? ('"I want ' + target.en + '!"') : (isFamily ? ('"Hi, ' + target.en + '!"') : ('"Find ' + target.en + '!"'));

    var main = $('play-main');
    var promptHeadline = isFruit
      ? ('Feed ' + target.en + '!')
      : (isFamily ? ('Say Hi to ' + target.en + '!') : ('Hello, ' + target.en + '!'));
    var html = buildPromptBar(
      promptHeadline,
      '听一听，点下面的卡片送给' + theme.buddyName,
      askEn,
      target.zh
    );

    html += '<div class="feed-arena">';
    html += '<div class="feed-buddy-stage">';
    html += '  <div class="feed-want-bubble">' + bubbleText + '</div>';
    html += '  <div class="feed-buddy-svg" id="feed-buddy-svg">' + ZebraArt.get(theme.buddyArt) + '</div>';
    html += '</div>';
    html += '<div class="feed-tray">';
    for (var i = 0; i < tray.length; i++) {
      var item = tray[i];
      html += '<button type="button" class="word-card" data-feed-id="' + item.id + '">';
      html += '<div class="word-card-art">' + ZebraArt.get(item.art) + '</div>';
      html += '<div class="word-card-label">' + item.en + '</div>';
      html += '</button>';
    }
    html += '</div></div>';

    main.innerHTML = html;
    wirePromptSpeak(askEn, target.zh);
    scheduleAutoSpeak(askEn, target.zh, 240, true);

    var cards = main.querySelectorAll('[data-feed-id]');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function () {
        if (phaseState.locked) return;
        ZebraAudio.unlock();
        clearIdleTimer();
        clearAutoSpeakTimer();
        var fid = this.getAttribute('data-feed-id');

        if (fid === target.id) {
          phaseState.locked = true;
          this.classList.add('heard', 'pop-anim');
          var buddyEl = $('feed-buddy-svg');
          flyTreatToBuddy(this, buddyEl, target.art);
          setTimeout(function () {
            if (buddyEl) buddyEl.classList.add('munching');
            ZebraAudio.sfx.munch();
            burstFromEl(buddyEl, 22);
            showFloatingPraise(buddyEl, isFruit ? 'Yummy!' : 'Awesome!');
          }, 260);
          ZebraAudio.speak(isFruit ? ('Yummy! ' + target.speak + '!') : ('Yay! Hello ' + target.speak + '!'));

          setTimeout(function () {
            phaseState.feedIdx++;
            if (phaseState.feedIdx >= phaseState.feedQueue.length) {
              finishPhaseMini();
            } else {
              renderFeedRound();
            }
          }, 1250);
        } else {
          phaseState.roundMisses++;
          phaseState.mistakes++;
          ZebraAudio.sfx.wrong();
          this.classList.remove('wrong-anim');
          void this.offsetWidth;
          this.classList.add('wrong-anim');
          ZebraAudio.speak('Try again! ' + target.speak + '!', target.zh);
          if (phaseState.roundMisses >= 2) {
            var rightBtn = main.querySelector('[data-feed-id="' + target.id + '"]');
            if (rightBtn) rightBtn.classList.add('hint-glow');
          }
          scheduleIdleReminder(askEn, target.zh);
        }
      });
    }
  }

  /* MINI-GAME D: TOUCH YOUR BODY TPR (LEVEL 7) */
  function startMiniBody() {
    phaseState.bodyQueue = shuffle(activeLevel.words).slice(0, 4);
    phaseState.bodyIdx = 0;
    renderBodyRound();
  }

  function renderBodyRound() {
    var theme = getTheme();
    var target = phaseState.bodyQueue[phaseState.bodyIdx];
    phaseState.roundMisses = 0;
    phaseState.locked = false;

    updatePlayHUD(1, 62 + phaseState.bodyIdx * 6, '3. TPR 摸一摸 (' + (phaseState.bodyIdx + 1) + '/4)');

    var askEn = 'Touch your ' + target.speak + '!';
    var main = $('play-main');

    var html = buildPromptBar(
      'Touch your ' + target.en + '!',
      '在小朋友身上点一点：' + target.zh,
      askEn,
      '摸一摸' + target.zh
    );

    /* Generous circular touch hotspots aligned to 240x240 TPR SVG */
    var hotspots = [
      { part: 'head',  left: '26%', top: '7%',  w: '48%', h: '20%' },
      { part: 'eyes',  left: '28%', top: '27%', w: '44%', h: '14%' },
      { part: 'ears',  left: '13%', top: '28%', w: '16%', h: '16%' },
      { part: 'ears',  left: '71%', top: '28%', w: '16%', h: '16%' },
      { part: 'nose',  left: '41%', top: '36%', w: '18%', h: '13%' },
      { part: 'mouth', left: '34%', top: '46%', w: '32%', h: '14%' },
      { part: 'hands', left: '10%', top: '61%', w: '21%', h: '22%' },
      { part: 'hands', left: '69%', top: '61%', w: '21%', h: '22%' }
    ];

    html += '<div class="body-arena"><div class="body-stage-box">';
    html += ZebraArt.get(theme.tprArt);
    for (var i = 0; i < hotspots.length; i++) {
      var h = hotspots[i];
      html += '<button type="button" class="body-hotspot" data-part="' + h.part + '" aria-label="' + h.part + '" ' +
              'style="left:' + h.left + ';top:' + h.top + ';width:' + h.w + ';height:' + h.h + ';"></button>';
    }
    html += '</div></div>';
    html += '<div class="stage-footer"></div>';

    main.innerHTML = html;
    wirePromptSpeak(askEn, '摸一摸' + target.zh);
    scheduleAutoSpeak(askEn, target.zh, 240, true);

    var spots = main.querySelectorAll('.body-hotspot');
    for (var s = 0; s < spots.length; s++) {
      spots[s].addEventListener('click', function () {
        if (phaseState.locked) return;
        ZebraAudio.unlock();
        clearIdleTimer();
        clearAutoSpeakTimer();
        var part = this.getAttribute('data-part');

        if (part === target.id) {
          phaseState.locked = true;
          this.classList.add('correct-flash');
          ZebraAudio.sfx.correct();
          burstFromEl(this, 20);
          showFloatingPraise(this, 'Great! ' + target.en);
          buddyReact('cheer');
          ZebraAudio.speak('Great! ' + target.speak + '!');

          setTimeout(function () {
            phaseState.bodyIdx++;
            if (phaseState.bodyIdx >= phaseState.bodyQueue.length) {
              finishPhaseMini();
            } else {
              renderBodyRound();
            }
          }, 1150);
        } else {
          phaseState.roundMisses++;
          phaseState.mistakes++;
          ZebraAudio.sfx.wrong();
          this.classList.remove('wrong-anim');
          void this.offsetWidth;
          this.classList.add('wrong-anim');
          ZebraAudio.speak('Touch your ' + target.speak + '!', target.zh);

          if (phaseState.roundMisses >= 2) {
            var rights = main.querySelectorAll('[data-part="' + target.id + '"]');
            for (var r = 0; r < rights.length; r++) {
              rights[r].classList.add('hint-glow');
            }
          }
          scheduleIdleReminder(askEn, target.zh);
        }
      });
    }
  }

  /* MINI-GAME E: MAGIC SENTENCE BUILDER (LEVELS 9 & 10) */
  function startMiniSentence() {
    phaseState.sentIdx = 0;
    renderSentenceRound();
  }

  function renderSentenceRound() {
    var lv = activeLevel;
    var list = lv.sentences || [];
    var item = list[phaseState.sentIdx];
    if (!item) {
      finishPhaseMini();
      return;
    }

    phaseState.roundMisses = 0;
    phaseState.locked = false;
    updatePlayHUD(1, 62 + phaseState.sentIdx * 6, '3. 魔法造句 (' + (phaseState.sentIdx + 1) + '/' + list.length + ')');

    var wordLookup = {};
    for (var i = 0; i < lv.words.length; i++) {
      wordLookup[lv.words[i].id] = lv.words[i];
    }
    var choiceIds = shuffle(item.choices);

    var main = $('play-main');
    var html = buildPromptBar(
      item.fullEn,
      '听完整的句子，把缺少的图片放进魔法框里！',
      item.fullEn,
      item.zh
    );

    html += '<div class="sentence-arena">';
    html += '<div class="sentence-board">';
    html += '<span class="sentence-chip">' + item.prefix + '</span>';
    html += '<span class="sentence-slot" id="sentence-slot">?</span>';
    html += '<span class="sentence-chip">' + item.suffix + '</span>';
    html += '</div>';

    html += '<div class="feed-tray">';
    for (var j = 0; j < choiceIds.length; j++) {
      var w = wordLookup[choiceIds[j]];
      if (!w) continue;
      html += '<button type="button" class="word-card" data-sent-id="' + w.id + '">';
      html += '<div class="word-card-art">' + ZebraArt.get(w.art) + '</div>';
      html += '<div class="word-card-label">' + w.en + '</div>';
      html += '</button>';
    }
    html += '</div></div>';

    main.innerHTML = html;
    wirePromptSpeak(item.fullEn, item.zh);
    scheduleAutoSpeak(item.fullEn, item.zh, 240, true);

    var cards = main.querySelectorAll('[data-sent-id]');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function () {
        if (phaseState.locked) return;
        ZebraAudio.unlock();
        clearIdleTimer();
        clearAutoSpeakTimer();
        var picked = this.getAttribute('data-sent-id');

        if (picked === item.targetId) {
          phaseState.locked = true;
          var targetWord = wordLookup[item.targetId];
          var slot = $('sentence-slot');
          if (slot && targetWord) {
            slot.innerHTML = ZebraArt.get(targetWord.art);
            slot.classList.add('filled');
          }
          this.classList.add('heard', 'pop-anim');
          ZebraAudio.sfx.correct();
          burstFromEl(slot || this, 22);
          showFloatingPraise(slot || this, 'Super!');
          buddyReact('cheer');
          ZebraAudio.speak('Awesome! ' + item.fullEn);

          setTimeout(function () {
            phaseState.sentIdx++;
            if (phaseState.sentIdx >= list.length) {
              finishPhaseMini();
            } else {
              renderSentenceRound();
            }
          }, 1450);
        } else {
          phaseState.roundMisses++;
          phaseState.mistakes++;
          ZebraAudio.sfx.wrong();
          this.classList.remove('wrong-anim');
          void this.offsetWidth;
          this.classList.add('wrong-anim');
          ZebraAudio.speak(item.fullEn, item.zh);
          if (phaseState.roundMisses >= 2) {
            var rightBtn = main.querySelector('[data-sent-id="' + item.targetId + '"]');
            if (rightBtn) rightBtn.classList.add('hint-glow');
          }
          scheduleIdleReminder(item.fullEn, item.zh);
        }
      });
    }
  }

  /* MINI-GAME F: PHONICS LETTER-TO-PICTURE MATCH (LEVELS 12-16 A-Z) */
  function startMiniPhonics() {
    phaseState.phonicsQueue = shuffle(activeLevel.words).slice(0, Math.min(4, activeLevel.words.length));
    phaseState.phonicsIdx = 0;
    renderPhonicsRound();
  }

  function renderPhonicsRound() {
    var lv = activeLevel;
    var target = phaseState.phonicsQueue[phaseState.phonicsIdx];
    var total = phaseState.phonicsQueue.length;
    phaseState.roundMisses = 0;
    phaseState.locked = false;

    updatePlayHUD(1, 62 + Math.round((phaseState.phonicsIdx / total) * 24), '3. 拼读找朋友 (' + (phaseState.phonicsIdx + 1) + '/' + total + ')');

    var distractors = shuffle(lv.words.filter(function (w) { return w.id !== target.id; })).slice(0, 2);
    var options = shuffle([target].concat(distractors));

    var askEn = target.matchSpeak || (target.letter + ' is for ' + target.word + '!');
    var main = $('play-main');

    var html = buildPromptBar(
      target.letter + ' is for ' + target.word + '!',
      '听字母发音，帮字母 ' + target.letter + ' 找到它的好朋友图片吧！',
      askEn,
      target.zh
    );

    html += '<div class="phonics-arena">';
    html += '<div class="phonics-letter-stage">';
    html += '  <div class="phonics-big-badge">' + ZebraArt.get(target.art) + '</div>';
    html += '  <div class="phonics-stage-hint">';
    html += '    <div class="phonics-stage-title">' + target.letter + ' ' + target.letter.toLowerCase() + '</div>';
    html += '    <div class="phonics-stage-sub">谁是字母 ' + target.letter + ' 的好朋友？</div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="feed-tray">';
    for (var i = 0; i < options.length; i++) {
      var opt = options[i];
      html += '<button type="button" class="word-card" data-ph-id="' + opt.id + '">';
      html += '<div class="word-card-art">' + ZebraArt.get(opt.objArt || opt.art) + '</div>';
      html += '<div class="word-card-label">' + (opt.word || opt.en) + '</div>';
      html += '</button>';
    }
    html += '</div></div>';

    main.innerHTML = html;
    wirePromptSpeak(askEn, target.zh);
    scheduleAutoSpeak(askEn, target.zh, 240, true);

    var cards = main.querySelectorAll('[data-ph-id]');
    for (var c = 0; c < cards.length; c++) {
      cards[c].addEventListener('click', function () {
        if (phaseState.locked) return;
        ZebraAudio.unlock();
        clearIdleTimer();
        clearAutoSpeakTimer();
        var picked = this.getAttribute('data-ph-id');

        if (picked === target.id) {
          phaseState.locked = true;
          this.classList.add('heard', 'pop-anim');
          ZebraAudio.sfx.correct();
          burstFromEl(this, 22);
          showFloatingPraise(this, target.letter + ' · ' + target.word + '!');
          buddyReact('cheer');
          recordLearnedWord(target.en);
          ZebraAudio.speak('Awesome! ' + askEn);

          setTimeout(function () {
            phaseState.phonicsIdx++;
            if (phaseState.phonicsIdx >= total) {
              finishPhaseMini();
            } else {
              renderPhonicsRound();
            }
          }, 1300);
        } else {
          phaseState.roundMisses++;
          phaseState.mistakes++;
          ZebraAudio.sfx.wrong();
          this.classList.remove('wrong-anim');
          void this.offsetWidth;
          this.classList.add('wrong-anim');
          buddyReact('nudge');
          ZebraAudio.speak('Try again! ' + askEn, target.zh);
          if (phaseState.roundMisses >= 2) {
            var rightBtn = main.querySelector('[data-ph-id="' + target.id + '"]');
            if (rightBtn) rightBtn.classList.add('hint-glow');
          }
          scheduleIdleReminder(askEn, target.zh);
        }
      });
    }
  }

  /* -------------------- PHASE 4: SPEAK & CHEER -------------------- */
  function startPhaseSpeak() {
    activePhase = 'speak';
    var lv = activeLevel;
    var done = false;
    updatePlayHUD(2, 90, '4. 大声跟读拿贴纸');

    var main = $('play-main');
    var html = buildPromptBar(
      'Say it loud!',
      '点击下方大话筒，跟着大声读出来就能领星星贴纸！',
      lv.speakPhrase,
      lv.speakZh
    );

    html += '<div class="speak-arena">';
    html += '<div class="speak-card">';
    html += '  <div class="speak-card-art">' + ZebraArt.get(lv.speakArt) + '</div>';
    html += '  <div>';
    html += '    <div class="speak-phrase">' + lv.speakPhrase + '</div>';
    html += '    <div class="speak-phrase-zh">' + lv.speakZh + '</div>';
    html += '  </div>';
    html += '</div>';

    html += '<div class="voice-waves" id="voice-waves"><span></span><span></span><span></span><span></span><span></span></div>';
    html += '<div class="mic-stage"><button type="button" class="mic-btn" id="btn-mic-speak" aria-label="点我大声跟读">' + ZebraArt.icon('mic') + '</button></div>';
    html += '<div style="font-weight:800;font-size:14px;color:var(--text-sub)" id="mic-hint">点一下话筒，大声说出来！</div>';
    html += '</div>';

    main.innerHTML = html;
    wirePromptSpeak(lv.speakPhrase, lv.speakZh);
    scheduleAutoSpeak(lv.speakPhrase, lv.speakZh, 260, false);

    $('btn-mic-speak').addEventListener('click', function () {
      if (done) return;
      done = true;
      clearAutoSpeakTimer();
      ZebraAudio.unlock();
      ZebraAudio.sfx.tap();
      var btn = this;
      btn.classList.add('recording');
      $('voice-waves').classList.add('active');
      $('mic-hint').textContent = '✨ 声音真响亮！正在听宝宝读…';

      setTimeout(function () {
        btn.classList.remove('recording');
        $('voice-waves').classList.remove('active');
        $('mic-hint').textContent = '🎉 Super! 读得太棒啦！';
        updatePlayHUD(3, 100, '⭐⭐⭐ 通关成功！');
        burstFromEl(btn, 28);
        completeCurrentLevel();
      }, 1450);
    });
  }

  /* ==================== LEVEL VICTORY & REWARDS ==================== */
  function completeCurrentLevel() {
    var lv = activeLevel;
    var levels = getLevels();
    var totalLevels = levels.length;
    var profile = getProfile();
    var theme = getTheme();

    /* Always encouraging for a 4-year-old: minimum 2 stars, 3 stars for <= 3 total mistakes */
    var earned = phaseState.mistakes <= 3 ? 3 : 2;
    if (!profile.stars[lv.id] || earned > profile.stars[lv.id]) {
      profile.stars[lv.id] = earned;
    }
    if (profile.stickers.indexOf(lv.id) === -1) {
      profile.stickers.push(lv.id);
    }
    if (lv.id >= profile.unlockedLevel && lv.id < totalLevels) {
      profile.unlockedLevel = lv.id + 1;
    }
    saveState();

    /* Render Victory Modal with crisp vector stars & cheering buddy */
    var starHtml = '';
    for (var i = 1; i <= 3; i++) {
      starHtml += '<span class="v-star">' + ZebraArt.icon(i <= earned ? 'star' : 'star-dim') + '</span>';
    }
    $('victory-stars').innerHTML = starHtml;
    $('victory-title').textContent = lv.id === totalLevels ? '全部通关！超级小明星！' : 'Awesome! 闯关成功！';
    $('victory-sub').textContent = '获得 ' + earned + ' 颗金星星 · 解锁专属贴纸！';
    var vBuddy = $('victory-buddy-art');
    if (vBuddy) vBuddy.innerHTML = ZebraArt.get(theme.buddyArt);
    $('victory-sticker-art').innerHTML = ZebraArt.get(lv.sticker.art);
    $('victory-sticker-name').textContent = lv.sticker.name;

    var nextBtn = $('btn-victory-next');
    if (lv.id < totalLevels) {
      nextBtn.style.display = 'inline-flex';
      nextBtn.textContent = '玩第 ' + (lv.id + 1) + ' 关 ▶';
    } else {
      nextBtn.style.display = 'none';
    }

    ZebraAudio.sfx.fanfare(theme.victorySound);
    showerConfetti();
    openModal('modal-victory');

    setTimeout(function () {
      ZebraAudio.speak('Awesome! You are a superstar!');
    }, 550);
  }

  /* ==================== A-Z PHONICS SOUNDBOARD MODAL ==================== */
  function renderAzPreview(idx, shouldSpeak) {
    var list = ZebraData.PHONICS_ALPHABET || [];
    var item = list[idx] || list[0];
    if (!item) return;
    activeAzIndex = idx;

    $('az-preview-art').innerHTML = ZebraArt.get(item.objArt || item.art);
    $('az-preview-en').textContent = item.matchSpeak;
    $('az-preview-zh').textContent = item.letter + ' · ' + item.word + '（' + item.zh + '）';

    var tiles = $('az-grid').querySelectorAll('.az-tile');
    for (var i = 0; i < tiles.length; i++) {
      tiles[i].classList.toggle('active-letter', i === idx);
    }

    if (shouldSpeak) {
      ZebraAudio.sfx.tap();
      ZebraAudio.speak(item.matchSpeak, item.zh);
      recordLearnedWord(item.en);
    }
  }

  function openAlphabetWall() {
    var list = ZebraData.PHONICS_ALPHABET || [];
    var grid = $('az-grid');
    var html = '';
    for (var i = 0; i < list.length; i++) {
      var it = list[i];
      html += '<button type="button" class="az-tile" data-az-idx="' + i + '" style="background:' + it.color + ';">';
      html += '<span class="az-tile-letter">' + it.letter + '</span>';
      html += '<span class="az-tile-word">' + it.word + '</span>';
      html += '</button>';
    }
    grid.innerHTML = html;

    var tiles = grid.querySelectorAll('.az-tile');
    for (var t = 0; t < tiles.length; t++) {
      tiles[t].addEventListener('click', function () {
        ZebraAudio.unlock();
        var idx = parseInt(this.getAttribute('data-az-idx'), 10);
        burstFromEl(this, 10);
        renderAzPreview(idx, true);
      });
    }

    renderAzPreview(activeAzIndex, false);
    openModal('modal-alphabet');
  }

  /* ==================== STICKER ALBUM MODAL ==================== */
  function openStickerAlbum() {
    var profile = getProfile();
    var levels = getLevels();
    var theme = getTheme();

    $('album-title').textContent = '🏅 ' + theme.heroName + '的贴纸簿 (' + profile.stickers.length + '/' + levels.length + ')';
    var grid = $('sticker-grid');
    var html = '';

    for (var i = 0; i < levels.length; i++) {
      var lv = levels[i];
      var unlocked = profile.stickers.indexOf(lv.id) !== -1;
      html += '<button type="button" class="sticker-tile ' + (unlocked ? 'unlocked' : 'locked') + '" data-st-speak="' + (unlocked ? lv.sticker.speak : '') + '">';
      html += '<div class="sticker-tile-art">' + ZebraArt.get(lv.sticker.art) + '</div>';
      html += '<div class="sticker-tile-label">' + (unlocked ? lv.sticker.name : ('第 ' + lv.id + ' 关解锁')) + '</div>';
      html += '</button>';
    }
    grid.innerHTML = html;

    var tiles = grid.querySelectorAll('.sticker-tile');
    for (var t = 0; t < tiles.length; t++) {
      tiles[t].addEventListener('click', function () {
        var sp = this.getAttribute('data-st-speak');
        if (!sp) {
          ZebraAudio.sfx.wrong();
          showToast('完成对应关卡就能点亮这枚贴纸哦！');
          return;
        }
        ZebraAudio.sfx.pop();
        burstFromEl(this, 12);
        ZebraAudio.speak(sp);
      });
    }

    openModal('modal-stickers');
  }

  /* ==================== PARENT CENTER MODAL (HOLD TO OPEN) ==================== */
  function openParentCenter() {
    var profile = getProfile();
    var levels = getLevels();
    var doneCount = 0;
    for (var k in profile.stars) {
      if (profile.stars.hasOwnProperty(k) && profile.stars[k] > 0) doneCount++;
    }

    $('stat-levels').textContent = doneCount + '/' + levels.length;
    $('stat-words').textContent = String(profile.learnedWords.length);
    $('stat-minutes').textContent = Math.floor(activeSeconds / 60) + 'm';

    $('set-voice-engine').value = state.settings.voiceEngine;
    $('set-speech-rate').value = String(state.settings.rate);
    $('set-bilingual').checked = Boolean(state.settings.bilingual);
    $('set-unlock-all').checked = Boolean(state.settings.unlockAll);
    $('set-eyecare').value = String(state.settings.eyecareMinutes);

    /* Core word chips across all 10 levels */
    var chipsEl = $('parent-word-chips');
    var seen = {};
    var chipHtml = '';
    for (var i = 0; i < levels.length; i++) {
      for (var j = 0; j < levels[i].words.length; j++) {
        var w = levels[i].words[j];
        if (seen[w.en]) continue;
        seen[w.en] = true;
        chipHtml += '<button type="button" class="word-chip-btn" data-chip-speak="' + w.speak + '">' + w.en + ' · ' + w.zh + '</button>';
      }
    }
    chipsEl.innerHTML = chipHtml;
    var chipBtns = chipsEl.querySelectorAll('.word-chip-btn');
    for (var c = 0; c < chipBtns.length; c++) {
      chipBtns[c].addEventListener('click', function () {
        ZebraAudio.unlock();
        ZebraAudio.speak(this.getAttribute('data-chip-speak'));
      });
    }

    openModal('modal-parent');
  }

  function setupParentHoldButton() {
    var btn = $('btn-parent-gate');
    if (!btn) return;
    var holdTimer = null;
    var opened = false;

    function startHold(e) {
      e.preventDefault();
      opened = false;
      btn.classList.add('holding');
      holdTimer = setTimeout(function () {
        opened = true;
        btn.classList.remove('holding');
        ZebraAudio.sfx.tap();
        openParentCenter();
      }, 950);
    }

    function cancelHold() {
      btn.classList.remove('holding');
      if (holdTimer) {
        clearTimeout(holdTimer);
        holdTimer = null;
      }
      if (!opened) {
        showToast('👨‍👩‍👧 家长请长按 1 秒打开设置');
      }
    }

    btn.addEventListener('pointerdown', startHold);
    btn.addEventListener('pointerup', cancelHold);
    btn.addEventListener('pointerleave', function () {
      btn.classList.remove('holding');
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    });
    btn.addEventListener('pointercancel', function () {
      btn.classList.remove('holding');
      if (holdTimer) { clearTimeout(holdTimer); holdTimer = null; }
    });
  }

  /* ==================== EYE-CARE TIMER ==================== */
  function startEyeCareClock() {
    setInterval(function () {
      if (document.hidden) return;
      activeSeconds++;
      var limitMin = parseInt(state.settings.eyecareMinutes, 10) || 0;
      if (limitMin > 0 && activeSeconds >= eyecareNextTriggerSec) {
        eyecareNextTriggerSec = activeSeconds + 600; // Next reminder in 10 min if continued
        $('eyecare-buddy-art').innerHTML = ZebraArt.get(getTheme().buddyArt);
        openModal('modal-eyecare');
        ZebraAudio.speak('Time to rest your eyes! Good job today!');
      }
    }, 1000);
  }

  /* ==================== GLOBAL EVENT WIRING ==================== */
  function bindGlobalEvents() {
    /* First user tap anywhere unlocks AudioContext & primes HTMLAudio for WeChat / iOS */
    document.addEventListener('touchstart', function () { ZebraAudio.prime(); }, { once: true, passive: true });
    document.addEventListener('mousedown', function () { ZebraAudio.prime(); }, { once: true });

    /* Welcome hero selection */
    var pickBtns = document.querySelectorAll('[data-pick-mode]');
    for (var i = 0; i < pickBtns.length; i++) {
      pickBtns[i].addEventListener('click', function () {
        selectHeroMode(this.getAttribute('data-pick-mode'), false);
      });
    }

    /* Switch hero pill on map */
    $('btn-switch-hero').addEventListener('click', function () {
      ZebraAudio.unlock();
      ZebraAudio.sfx.tap();
      switchScreen('welcome');
    });

    /* Map banner speak greeting & pokeable buddy */
    function greetFromMap(el) {
      ZebraAudio.unlock();
      var t = getTheme();
      ZebraAudio.speak(t.greetingEn, t.greetingZh);
      burstFromEl(el, 12);
      showFloatingPraise(el, 'Hi!');
    }
    $('btn-map-greet-speak').addEventListener('click', function () { greetFromMap(this); });
    $('map-buddy-art').addEventListener('click', function () { greetFromMap(this); });

    /* A-Z Alphabet soundboard buttons */
    $('btn-open-alphabet').addEventListener('click', function () {
      ZebraAudio.unlock();
      ZebraAudio.sfx.tap();
      openAlphabetWall();
    });

    $('btn-az-replay').addEventListener('click', function () {
      ZebraAudio.unlock();
      renderAzPreview(activeAzIndex, true);
      burstFromEl(this, 10);
    });

    /* Sticker album button */
    $('btn-open-stickers').addEventListener('click', function () {
      ZebraAudio.unlock();
      ZebraAudio.sfx.tap();
      openStickerAlbum();
    });

    /* Play back button */
    $('btn-play-back').addEventListener('click', function () {
      ZebraAudio.sfx.tap();
      renderMap();
      switchScreen('map');
    });

    /* Victory modal buttons */
    $('btn-victory-map').addEventListener('click', function () {
      ZebraAudio.sfx.tap();
      closeModal('modal-victory');
      renderMap();
      switchScreen('map');
    });

    $('btn-victory-next').addEventListener('click', function () {
      ZebraAudio.sfx.tap();
      closeModal('modal-victory');
      var totalLevels = getLevels().length;
      if (activeLevel && activeLevel.id < totalLevels) {
        startLevel(activeLevel.id + 1);
      }
    });

    /* Close modal buttons */
    var closeBtns = document.querySelectorAll('[data-close-modal]');
    for (var j = 0; j < closeBtns.length; j++) {
      closeBtns[j].addEventListener('click', function () {
        ZebraAudio.sfx.tap();
        closeModal(this.getAttribute('data-close-modal'));
      });
    }

    /* Parent Settings controls */
    $('set-voice-engine').addEventListener('change', function () {
      state.settings.voiceEngine = this.value;
      ZebraAudio.configure({ voiceEngine: this.value });
      saveState();
      showToast('已切换语音引擎');
    });

    $('set-speech-rate').addEventListener('change', function () {
      var r = parseFloat(this.value) || 0.78;
      state.settings.rate = r;
      ZebraAudio.configure({ rate: r });
      saveState();
    });

    $('set-bilingual').addEventListener('change', function () {
      state.settings.bilingual = this.checked;
      ZebraAudio.configure({ bilingual: this.checked });
      saveState();
    });

    $('set-unlock-all').addEventListener('change', function () {
      state.settings.unlockAll = this.checked;
      saveState();
      renderMap();
      showToast(this.checked ? '已开启全部关卡自由试玩' : '已恢复循序渐进解锁');
    });

    $('set-eyecare').addEventListener('change', function () {
      var m = parseInt(this.value, 10) || 0;
      state.settings.eyecareMinutes = m;
      eyecareNextTriggerSec = activeSeconds + m * 60;
      saveState();
    });

    $('btn-test-voice').addEventListener('click', function () {
      ZebraAudio.unlock();
      ZebraAudio.speak('Hello! Apple, banana, red car!', '你好！苹果、香蕉、红色小汽车！');
    });

    $('btn-reset-progress').addEventListener('click', function () {
      var mode = state.mode || 'boy';
      state.profiles[mode] = createDefaultProfile();
      saveState();
      renderMap();
      closeModal('modal-parent');
      showToast('已重置当前角色闯关进度');
    });

    $('btn-eyecare-continue').addEventListener('click', function () {
      ZebraAudio.sfx.tap();
      closeModal('modal-eyecare');
    });

    setupParentHoldButton();
  }

  /* ==================== INIT ==================== */
  function init() {
    hydrateStaticIcons();
    ZebraAudio.configure({
      voiceEngine: state.settings.voiceEngine,
      rate: state.settings.rate,
      bilingual: state.settings.bilingual
    });
    renderWelcome();
    bindGlobalEvents();
    startEyeCareClock();

    /* Always start on the joyful character selector so Boy/Girl option is front and center,
       while preserving saved progress for each character! */
    if (state.mode) {
      document.body.setAttribute('data-theme', state.mode);
    }
    switchScreen('welcome');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
