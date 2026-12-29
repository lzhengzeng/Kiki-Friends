/* ==========================================================================
   微信/手机/平板 单轨防重音语音与趣味音效引擎
   1. Web Audio API 本地合成童趣音效（100% 离线、零延迟）
   2. 严格互斥单轨英语发音：绝不出现“系统语音+在线发音”同时响起的重音问题
      - 每次朗读前彻底取消上一次未完成语音
      - 自动检测系统英文语音是否就绪；就绪走本地离线语音，安卓微信缺失则切换真人词典发音
   3. 支持 WeixinJSBridgeReady & 首次点击音频解锁
   ========================================================================== */
(function (global) {
  'use strict';

  var audioCtx = null;
  var unlocked = false;
  var htmlAudio = null;
  var currentVoices = [];
  var activeUtterance = null;
  var speakToken = 0;
  var speakDelayTimer = null;

  var settings = {
    voiceEngine: 'auto', // 'auto' | 'online' | 'tts'
    rate: 0.78,
    bilingual: false
  };

  function ensureContext() {
    var Ctx = global.AudioContext || global.webkitAudioContext;
    if (!Ctx) return null;
    if (!audioCtx) {
      try {
        audioCtx = new Ctx();
      } catch (e) {
        return null;
      }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    return audioCtx;
  }

  function unlockAudio() {
    var ctx = ensureContext();
    if (ctx && !unlocked) {
      try {
        var buf = ctx.createBuffer(1, 1, 22050);
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0);
      } catch (e) {}
    }
    if (!htmlAudio) {
      htmlAudio = new Audio();
      htmlAudio.preload = 'none';
      htmlAudio.setAttribute('playsinline', '');
    }
    unlocked = true;
    refreshVoices();
  }

  function refreshVoices() {
    if (!global.speechSynthesis) return;
    try {
      var list = global.speechSynthesis.getVoices();
      if (list && list.length) {
        currentVoices = list;
      }
    } catch (e) {}
  }

  if (global.speechSynthesis) {
    refreshVoices();
    if (typeof global.speechSynthesis.onvoiceschanged !== 'undefined') {
      global.speechSynthesis.onvoiceschanged = refreshVoices;
    }
  }

  document.addEventListener('WeixinJSBridgeReady', function () {
    unlockAudio();
  }, false);

  /* ==================== WEB AUDIO API KID-FRIENDLY SFX ==================== */
  function playTone(freq, startDelay, duration, type, volume, endFreq) {
    var ctx = ensureContext();
    if (!ctx) return;
    var now = ctx.currentTime + (startDelay || 0);
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) {
      osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
    }
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(volume || 0.16, now + 0.018);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.03);
  }

  var SFX = {
    tap: function () {
      playTone(540, 0, 0.08, 'triangle', 0.13, 720);
    },
    pop: function () {
      playTone(360, 0, 0.09, 'sine', 0.19, 920);
      playTone(880, 0.05, 0.08, 'triangle', 0.11, 1280);
    },
    munch: function () {
      playTone(260, 0, 0.08, 'triangle', 0.17, 190);
      playTone(310, 0.11, 0.09, 'triangle', 0.17, 220);
      playTone(640, 0.22, 0.14, 'sine', 0.13, 880);
    },
    correct: function () {
      playTone(523.25, 0, 0.13, 'triangle', 0.16);
      playTone(659.25, 0.09, 0.13, 'triangle', 0.16);
      playTone(783.99, 0.18, 0.2, 'triangle', 0.18);
    },
    wrong: function () {
      playTone(310, 0, 0.14, 'sine', 0.13, 240);
      playTone(240, 0.12, 0.15, 'sine', 0.11, 210);
    },
    count: function (n) {
      var scale = [523.25, 587.33, 659.25, 783.99, 880.0];
      var f = scale[Math.max(0, Math.min(4, (n || 1) - 1))];
      playTone(f, 0, 0.17, 'triangle', 0.17, f * 1.04);
    },
    rocket: function () {
      playTone(180, 0, 0.35, 'sawtooth', 0.06, 680);
      playTone(523.25, 0.22, 0.14, 'triangle', 0.16);
      playTone(659.25, 0.34, 0.14, 'triangle', 0.16);
      playTone(783.99, 0.46, 0.14, 'triangle', 0.16);
      playTone(1046.5, 0.58, 0.35, 'triangle', 0.18);
    },
    magic: function () {
      var notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5];
      for (var i = 0; i < notes.length; i++) {
        playTone(notes[i], i * 0.075, 0.22, 'sine', 0.14);
      }
    },
    fanfare: function (flavor) {
      if (flavor === 'magic') {
        SFX.magic();
      } else {
        SFX.rocket();
      }
    }
  };

  /* ==================== STRICT SINGLE-VOICE ENGLISH ENGINE ==================== */
  function pickEnglishVoice() {
    refreshVoices();
    if (!currentVoices.length) return null;
    var preferred = ['Samantha', 'Karen', 'Google US English', 'Jenny', 'Aria', 'Alex', 'Daniel'];
    for (var p = 0; p < preferred.length; p++) {
      for (var i = 0; i < currentVoices.length; i++) {
        if (currentVoices[i].name && currentVoices[i].name.indexOf(preferred[p]) !== -1) {
          return currentVoices[i];
        }
      }
    }
    for (var j = 0; j < currentVoices.length; j++) {
      if (/^en[-_]/i.test(currentVoices[j].lang || '')) {
        return currentVoices[j];
      }
    }
    return null;
  }

  function pickChineseVoice() {
    refreshVoices();
    for (var i = 0; i < currentVoices.length; i++) {
      if (/^zh[-_]/i.test(currentVoices[i].lang || '')) {
        return currentVoices[i];
      }
    }
    return null;
  }

  function stopAllSpeech() {
    if (speakDelayTimer) {
      clearTimeout(speakDelayTimer);
      speakDelayTimer = null;
    }
    activeUtterance = null;
    if (global.speechSynthesis) {
      try { global.speechSynthesis.cancel(); } catch (e) {}
    }
    if (htmlAudio) {
      try {
        htmlAudio.onended = null;
        htmlAudio.onerror = null;
        htmlAudio.pause();
        htmlAudio.currentTime = 0;
      } catch (e) {}
    }
  }

  function playOnlineEnglish(text, token, onDone) {
    if (token !== speakToken) return;
    if (!htmlAudio) {
      htmlAudio = new Audio();
      htmlAudio.setAttribute('playsinline', '');
    }
    htmlAudio.onended = null;
    htmlAudio.onerror = null;
    try {
      htmlAudio.pause();
      htmlAudio.currentTime = 0;
    } catch (e) {}

    var url = 'https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(text) + '&type=2';
    htmlAudio.src = url;
    htmlAudio.playbackRate = Math.max(0.82, Math.min(1.0, settings.rate + 0.1));

    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      if (token === speakToken && onDone) onDone();
    }
    htmlAudio.onended = finish;
    htmlAudio.onerror = finish;
    var p = htmlAudio.play();
    if (p && typeof p.catch === 'function') {
      p.catch(finish);
    }
  }

  function speakZhSoft(zhText, token) {
    if (!zhText || !global.speechSynthesis || token !== speakToken) return;
    var zhVoice = pickChineseVoice();
    if (!zhVoice) return;
    try {
      var u = new SpeechSynthesisUtterance(zhText);
      u.lang = 'zh-CN';
      u.voice = zhVoice;
      u.rate = 0.96;
      u.pitch = 1.05;
      u.volume = 0.85;
      activeUtterance = u;
      global.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function speak(enText, zhHint, opts) {
    if (!enText) return;
    unlockAudio();
    speakToken++;
    var myToken = speakToken;
    var options = opts || {};
    var wantZh = Boolean(zhHint && (options.forceBilingual || settings.bilingual));

    /* Always stop any ongoing voice cleanly BEFORE starting a new one */
    var wasSpeakingTTS = Boolean(global.speechSynthesis && (global.speechSynthesis.speaking || global.speechSynthesis.pending));
    stopAllSpeech();

    var onAfterEnglish = function () {
      if (wantZh && myToken === speakToken) {
        setTimeout(function () { speakZhSoft(zhHint, myToken); }, 180);
      }
      if (options.onEnd && myToken === speakToken) {
        options.onEnd();
      }
    };

    var engine = settings.voiceEngine;
    var isWeChatAndroid = /MicroMessenger/i.test(navigator.userAgent) && /Android/i.test(navigator.userAgent);
    var enVoice = pickEnglishVoice();

    /* Decision upfront — strictly ONE voice channel, NEVER race both simultaneously! */
    var useOnline = false;
    if (engine === 'online') {
      useOnline = true;
    } else if (engine === 'auto') {
      if (!global.speechSynthesis || !enVoice || isWeChatAndroid) {
        useOnline = true;
      }
    }

    if (useOnline) {
      playOnlineEnglish(enText, myToken, onAfterEnglish);
      return;
    }

    if (!global.speechSynthesis) {
      onAfterEnglish();
      return;
    }

    /* Delay 35ms only if cancelling an active utterance so Chromium doesn't drop/double-queue */
    var launchTTS = function () {
      if (myToken !== speakToken) return;
      try {
        var utter = new SpeechSynthesisUtterance(enText);
        utter.lang = 'en-US';
        if (enVoice) utter.voice = enVoice;
        utter.rate = settings.rate;
        utter.pitch = 1.06;
        utter.volume = 1.0;

        var started = false;
        var finished = false;
        activeUtterance = utter;

        utter.onstart = function () {
          started = true;
        };
        utter.onend = function () {
          if (finished) return;
          finished = true;
          if (activeUtterance === utter) activeUtterance = null;
          onAfterEnglish();
        };
        utter.onerror = function (ev) {
          if (finished) return;
          finished = true;
          if (activeUtterance === utter) activeUtterance = null;
          var errCode = ev && ev.error ? ev.error : '';
          /* Ignore normal interruption when user taps a new card */
          if (errCode === 'canceled' || errCode === 'interrupted') return;
          /* Only fallback to online if TTS truly failed BEFORE starting */
          if (!started && engine === 'auto' && myToken === speakToken) {
            playOnlineEnglish(enText, myToken, onAfterEnglish);
          } else {
            onAfterEnglish();
          }
        };

        global.speechSynthesis.speak(utter);
      } catch (e) {
        if (engine === 'auto' && myToken === speakToken) {
          playOnlineEnglish(enText, myToken, onAfterEnglish);
        } else {
          onAfterEnglish();
        }
      }
    };

    if (wasSpeakingTTS) {
      speakDelayTimer = setTimeout(launchTTS, 35);
    } else {
      launchTTS();
    }
  }

  function configure(next) {
    if (next.voiceEngine) settings.voiceEngine = next.voiceEngine;
    if (typeof next.rate === 'number') settings.rate = next.rate;
    if (typeof next.bilingual === 'boolean') settings.bilingual = next.bilingual;
  }

  global.ZebraAudio = {
    unlock: unlockAudio,
    stop: stopAllSpeech,
    sfx: SFX,
    speak: speak,
    configure: configure,
    getSettings: function () { return settings; }
  };
})(window);
