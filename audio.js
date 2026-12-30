/* ==========================================================================
   微信/手机/平板 100%可靠单轨防重音语音与趣味音效引擎
   修复根因：
   1. 此前有道 dictvoice 对短语（如 "Find Red!"、"Pop Blue!"）会返回 HTTP 500 导致无声
   2. 此前仅识别安卓微信，iOS 微信走 speechSynthesis 易在 WKWebView 静默
   3. 此前未用静默 WAV 真正解锁 HTMLAudioElement，导致切关 setTimeout 自动朗读被拦

   现采用【严格单轨顺序瀑布流】（绝不同时播放两个声音）：
   - 微信端（iOS + 安卓）默认直走在线自然语音：
     ① 百度自然神经英语 TTS（支持任意整句/短语，配合 meta no-referrer）
     ② 仅当 ① 失败时降级有道完整短语
     ③ 仅当 ② 失败时自动提取核心词（如 Find Red -> Red）走有道词典确保永不静默
     ④ 仅当全离线时降级系统 speechSynthesis
   - 桌面/Safari/Chrome（非微信）默认走单轨本地离线 speechSynthesis，失败再顺序降级
   ========================================================================== */
(function (global) {
  'use strict';

  var audioCtx = null;
  var ctxUnlocked = false;
  var htmlAudio = null;
  var htmlAudioUnlocked = false;
  var currentVoices = [];
  var activeUtterance = null;
  var speakToken = 0;
  var speakDelayTimer = null;

  /* Tiny valid 44-byte silent WAV data URI to genuinely unlock HTMLAudio on iOS/WeChat */
  var SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';

  var settings = {
    voiceEngine: 'auto', // 'auto' | 'online' | 'tts'
    rate: 0.78,
    bilingual: false
  };

  function isWeChatEnv() {
    return /MicroMessenger/i.test(navigator.userAgent || '');
  }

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

  function ensureHtmlAudio() {
    if (!htmlAudio) {
      htmlAudio = new Audio();
      htmlAudio.preload = 'auto';
      htmlAudio.setAttribute('playsinline', '');
      htmlAudio.setAttribute('webkit-playsinline', '');
    }
    return htmlAudio;
  }

  /* Call with primeMedia=true on non-speech taps / WeixinJSBridgeReady to unlock autoplay */
  function unlockAudio(primeMedia) {
    var ctx = ensureContext();
    if (ctx && !ctxUnlocked) {
      try {
        var buf = ctx.createBuffer(1, 1, 22050);
        var src = ctx.createBufferSource();
        src.buffer = buf;
        src.connect(ctx.destination);
        src.start(0);
        ctxUnlocked = true;
      } catch (e) {}
    }

    var el = ensureHtmlAudio();
    if (primeMedia && !htmlAudioUnlocked && speakToken === 0) {
      try {
        el.muted = true;
        el.src = SILENT_WAV;
        var p = el.play();
        if (p && typeof p.then === 'function') {
          p.then(function () {
            if (speakToken === 0) {
              el.pause();
            }
            el.muted = false;
            htmlAudioUnlocked = true;
          }).catch(function () {
            el.muted = false;
          });
        } else {
          el.muted = false;
          htmlAudioUnlocked = true;
        }
      } catch (e) {
        el.muted = false;
      }
    }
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
    unlockAudio(true);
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

  /* ==================== TEXT CLEANING & KEYWORD EXTRACTION ==================== */
  function cleanSpeechText(raw) {
    return String(raw || '')
      .replace(/[·•]/g, ', ')
      .replace(/[!?！？]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  /* Extract core vocabulary word for Youdao last-resort fallback (e.g. "Find Red!" -> "Red") */
  function extractCoreKeyword(cleanText) {
    var s = cleanText
      .replace(/^(Find|Pop|Count|Touch your|I want|Hello|Yay|Awesome|Great job|Super|Yes|Try again|Look|Go|Welcome to the|Say Hi to|Feed|I see a|I like|It is a)\s+/i, '')
      .replace(/^(the|a|an|my|your)\s+/i, '')
      .trim();
    if (!s) return cleanText;
    /* Handle "Z is for Zebra" -> "Zebra" */
    var m = s.match(/is for\s+(.+)$/i);
    if (m && m[1]) return m[1].trim();
    /* Handle "A, Apple" -> "Apple" */
    if (s.indexOf(',') !== -1) {
      var parts = s.split(',');
      var last = parts[parts.length - 1].trim();
      if (last) return last;
    }
    return s;
  }

  /* ==================== STRICT SINGLE-VOICE ENGINE ==================== */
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

  /* Build strict sequential online URL list for a given English text */
  function buildOnlineUrls(rawText, lang) {
    var clean = cleanSpeechText(rawText);
    if (!clean) return [];
    var spd = settings.rate <= 0.82 ? 3 : 4;

    if (lang === 'zh') {
      return [
        'https://fanyi.baidu.com/gettts?lan=zh&text=' + encodeURIComponent(clean) + '&spd=4&source=web'
      ];
    }

    var urls = [];
    /* 1. Baidu real-time neural TTS (supports ANY word, phrase, or sentence with no-referrer) */
    urls.push('https://fanyi.baidu.com/gettts?lan=en&text=' + encodeURIComponent(clean) + '&spd=' + spd + '&source=web');

    /* 2. Youdao dictionary voice for full phrase (works great for single words & common phrases) */
    urls.push('https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(clean) + '&type=2');

    /* 3. Youdao dictionary voice for extracted core keyword (prevents HTTP 500 silence on "Find Red") */
    var kw = extractCoreKeyword(clean);
    if (kw && kw.toLowerCase() !== clean.toLowerCase()) {
      urls.push('https://dict.youdao.com/dictvoice?audio=' + encodeURIComponent(kw) + '&type=2');
    }
    return urls;
  }

  /* Sequential single-track URL player: ONLY tries url[idx+1] if url[idx] explicitly fails */
  function playAudioWaterfall(urls, idx, token, onDone, onAllFailed) {
    if (token !== speakToken) return;
    if (!urls || idx >= urls.length) {
      if (onAllFailed) onAllFailed();
      else if (onDone) onDone();
      return;
    }

    var el = ensureHtmlAudio();
    el.onended = null;
    el.onerror = null;
    el.muted = false;
    try { el.pause(); } catch (e) {}

    var settled = false;
    function handleSuccessEnd() {
      if (settled) return;
      settled = true;
      htmlAudioUnlocked = true;
      if (token === speakToken && onDone) onDone();
    }
    function handleFailure() {
      if (settled || token !== speakToken) return;
      settled = true;
      playAudioWaterfall(urls, idx + 1, token, onDone, onAllFailed);
    }

    el.onended = handleSuccessEnd;
    el.onerror = handleFailure;
    el.src = urls[idx];
    try { el.load(); } catch (e) {}

    var p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(function () {
        htmlAudioUnlocked = true;
      }).catch(function (err) {
        /* If aborted because user tapped another button (token changed), stop cleanly */
        if (token !== speakToken) return;
        /* If NotAllowedError (autoplay blocked), don't loop other URLs needlessly, try fallback or exit */
        if (err && err.name === 'NotAllowedError') {
          if (onAllFailed) onAllFailed();
          else if (onDone) onDone();
          return;
        }
        handleFailure();
      });
    }
  }

  function speakNativeTTS(text, lang, token, onDone, onErrorBeforeStart) {
    if (token !== speakToken || !global.speechSynthesis) {
      if (onErrorBeforeStart) onErrorBeforeStart();
      else if (onDone) onDone();
      return;
    }

    try {
      var utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'zh' ? 'zh-CN' : 'en-US';
      var voice = lang === 'zh' ? pickChineseVoice() : pickEnglishVoice();
      if (voice) utter.voice = voice;
      utter.rate = lang === 'zh' ? 0.96 : settings.rate;
      utter.pitch = 1.06;
      utter.volume = lang === 'zh' ? 0.85 : 1.0;

      var started = false;
      var finished = false;
      activeUtterance = utter;

      utter.onstart = function () { started = true; };
      utter.onend = function () {
        if (finished) return;
        finished = true;
        if (activeUtterance === utter) activeUtterance = null;
        if (token === speakToken && onDone) onDone();
      };
      utter.onerror = function (ev) {
        if (finished) return;
        finished = true;
        if (activeUtterance === utter) activeUtterance = null;
        var code = ev && ev.error ? ev.error : '';
        if (code === 'canceled' || code === 'interrupted') return;
        if (!started && token === speakToken && onErrorBeforeStart) {
          onErrorBeforeStart();
        } else if (token === speakToken && onDone) {
          onDone();
        }
      };

      global.speechSynthesis.speak(utter);
    } catch (e) {
      if (token === speakToken && onErrorBeforeStart) onErrorBeforeStart();
      else if (token === speakToken && onDone) onDone();
    }
  }

  function speak(enText, zhHint, opts) {
    if (!enText) return;
    /* Unlock Web Audio context without hijacking htmlAudio.src right before real playback */
    unlockAudio(false);
    speakToken++;
    var myToken = speakToken;
    var options = opts || {};
    var wantZh = Boolean(zhHint && (options.forceBilingual || settings.bilingual));

    var wasSpeakingTTS = Boolean(global.speechSynthesis && (global.speechSynthesis.speaking || global.speechSynthesis.pending));
    stopAllSpeech();

    var engine = settings.voiceEngine;
    var inWeChat = isWeChatEnv();
    var enVoice = pickEnglishVoice();

    /* Strict single-channel decision upfront:
       - In WeChat (BOTH iOS & Android): ALWAYS prefer online neural waterfall in 'auto' mode
         because iOS WeChat WKWebView speechSynthesis frequently goes silent and Android X5 lacks en-US!
       - Outside WeChat: prefer offline native TTS if enVoice exists, else online waterfall. */
    var useOnline = false;
    if (engine === 'online') {
      useOnline = true;
    } else if (engine === 'auto') {
      if (inWeChat || !global.speechSynthesis || !enVoice) {
        useOnline = true;
      }
    }

    var onAfterEnglish = function () {
      if (wantZh && myToken === speakToken) {
        setTimeout(function () {
          if (myToken !== speakToken) return;
          if (useOnline) {
            playAudioWaterfall(buildOnlineUrls(zhHint, 'zh'), 0, myToken, options.onEnd);
          } else {
            speakNativeTTS(zhHint, 'zh', myToken, options.onEnd);
          }
        }, 160);
      } else if (options.onEnd && myToken === speakToken) {
        options.onEnd();
      }
    };

    if (useOnline) {
      var urls = buildOnlineUrls(enText, 'en');
      playAudioWaterfall(urls, 0, myToken, onAfterEnglish, function () {
        /* Last-resort offline fallback ONLY if all online endpoints failed */
        if (engine === 'auto' && myToken === speakToken && global.speechSynthesis) {
          speakNativeTTS(enText, 'en', myToken, onAfterEnglish);
        } else {
          onAfterEnglish();
        }
      });
      return;
    }

    var launchNative = function () {
      if (myToken !== speakToken) return;
      speakNativeTTS(enText, 'en', myToken, onAfterEnglish, function () {
        if (engine === 'auto' && myToken === speakToken) {
          playAudioWaterfall(buildOnlineUrls(enText, 'en'), 0, myToken, onAfterEnglish);
        } else {
          onAfterEnglish();
        }
      });
    };

    if (wasSpeakingTTS) {
      speakDelayTimer = setTimeout(launchNative, 35);
    } else {
      launchNative();
    }
  }

  function configure(next) {
    if (next.voiceEngine) settings.voiceEngine = next.voiceEngine;
    if (typeof next.rate === 'number') settings.rate = next.rate;
    if (typeof next.bilingual === 'boolean') settings.bilingual = next.bilingual;
  }

  global.ZebraAudio = {
    unlock: function () { unlockAudio(false); },
    prime: function () { unlockAudio(true); },
    stop: stopAllSpeech,
    sfx: SFX,
    speak: speak,
    configure: configure,
    getSettings: function () { return settings; },
    _debugBuildUrls: buildOnlineUrls
  };
})(window);
