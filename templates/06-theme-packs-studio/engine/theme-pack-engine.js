/* Sovereign Family Theme Packs Studio — Zero-Egress Offline Engine */
(() => {
  'use strict';

  const STORAGE_KEY = 'sovereign_theme_packs_state_v1';
  const CATEGORIES = [
    { id: 'all', label: '✨ All 12 Packs' },
    { id: 'early-childhood', label: '🧒 Early Childhood & Elementary (6)' },
    { id: 'classroom-pedagogy', label: '🏫 Classroom & Progressive Pedagogy (4)' },
    { id: 'family-rhythm', label: '🏡 Family & Everyday Rhythm (2)' },
  ];

  const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  let audioCtx = null;
  let audioMaster = null;
  let reverbNode = null;
  let activeVoiceAudio = null;
  let preferredVoice = null;

  const STUDIO_AUDIO_CLIPS = {
    spotted: './audio/spotted.mp3',
    scene_complete: './audio/scene_complete.mp3',
    try_again: './audio/try_again.mp3',
    already_found: './audio/already_found.mp3',
    power_activated: './audio/power_activated.mp3',
    all_powers: './audio/all_powers.mp3',
    breathe_in: './audio/breathe_in.mp3',
    breathe_out: './audio/breathe_out.mp3',
    'pack_ocean-sanctuary': './audio/pack_ocean-sanctuary.mp3',
    'pack_great-lakes-naturalists': './audio/pack_great-lakes-naturalists.mp3',
    'pack_cosmic-explorers': './audio/pack_cosmic-explorers.mp3',
    'pack_prehistoric-time-travelers': './audio/pack_prehistoric-time-travelers.mp3',
    'pack_mini-engineers': './audio/pack_mini-engineers.mp3',
    'pack_world-rhythms': './audio/pack_world-rhythms.mp3',
    'pack_school-garden-pollinators': './audio/pack_school-garden-pollinators.mp3',
    'pack_neighborhood-helpers': './audio/pack_neighborhood-helpers.mp3',
    'pack_world-folktales-theater': './audio/pack_world-folktales-theater.mp3',
    'pack_kitchen-chemistry-bakery': './audio/pack_kitchen-chemistry-bakery.mp3',
    'pack_road-trip-flight-explorer': './audio/pack_road-trip-flight-explorer.mp3',
    'pack_calm-bedtime-seasons': './audio/pack_calm-bedtime-seasons.mp3',
  };

  const state = {
    category: 'all',
    playMode: 'explorer', // explorer | toddler | coop
    soundEnabled: true,
    lang: window.localStorage.getItem('sovereign_lang_v1') || 'en', // en | es | fr
    p1: 'Explorer 1',
    p2: 'Explorer 2',
    activePackId: null,
    activeTab: 'ispy', // ispy | powers | story | print
    sceneIndex: 0,
    selectedTargetId: null,
    showHint: false,
    foundByPackScene: {},
    stampsByPack: {},
    chapterIndex: 0,
    coopTurnIndex: 0,
    breathActive: false,
    breathTimer: null,
  };

  let toastTimer = null;

  function showToast(message) {
    const el = document.getElementById('studio-toast');
    if (!el) return;
    el.textContent = personal(message);
    el.classList.add('visible');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      el.classList.remove('visible');
    }, 2400);
  }

  function advanceCoopTurn() {
    if (state.playMode !== 'coop') return;
    state.coopTurnIndex = (state.coopTurnIndex + 1) % 2;
  }

  function syncUrlState(push = false) {
    try {
      const url = new URL(window.location.href);
      if (state.activePackId) {
        url.searchParams.set('pack', state.activePackId);
        url.searchParams.set('tab', state.activeTab);
      } else {
        url.searchParams.delete('pack');
        url.searchParams.delete('tab');
      }
      url.searchParams.set('mode', state.playMode);
      if (state.p1 && state.p1 !== 'Explorer 1') url.searchParams.set('p1', state.p1);
      if (state.p2 && state.p2 !== 'Explorer 2') url.searchParams.set('p2', state.p2);
      const snapshot = { pack: state.activePackId, tab: state.activeTab };
      if (push) window.history.pushState(snapshot, '', url.toString());
      else window.history.replaceState(snapshot, '', url.toString());
    } catch {}
  }

  function updateStudioProgress() {
    const packs = getPacks();
    const totalPowers = packs.reduce((acc, p) => acc + p.powers.length, 0);
    const earnedPowers = packs.reduce((acc, p) => acc + getStampList(p.id).length, 0);
    const totalScenes = packs.reduce((acc, p) => acc + p.scenes.length, 0);
    const doneScenes = packs.reduce((acc, p) => {
      return acc + p.scenes.filter((sc) => {
        const f = getFoundList(p.id, sc.id);
        return sc.targets.every((t) => f.includes(t.id));
      }).length;
    }, 0);
    const pct = totalPowers + totalScenes > 0
      ? Math.round(((earnedPowers + doneScenes) / (totalPowers + totalScenes)) * 100)
      : 0;
    const txt = document.getElementById('studio-progress-text');
    const badge = document.getElementById('studio-progress-pct');
    const bar = document.getElementById('studio-progress-bar');
    const fill = document.getElementById('studio-progress-fill');
    if (txt) txt.textContent = `⭐ ${earnedPowers} / ${totalPowers} Powers • 🔍 ${doneScenes} / ${totalScenes} I Spy Scenes`;
    if (badge) badge.textContent = `${pct}% Explored`;
    if (bar) bar.setAttribute('aria-valuenow', String(pct));
    if (fill) fill.style.width = `${pct}%`;
  }

  const CUSTOM_PACKS_KEY = 'sovereign_custom_theme_packs_v1';
  let hubCustomPacks = [];

  const UI_I18N = {
    en: {
      tab_ispy: '🔍 I Spy', tab_powers: '⚡ Powers', tab_story: '📖 Storybook', tab_print: '🖨️ Printables',
      hear_clue: '🔊 Hear Clue', show_glow: '💡 Gentle Glow', hide_glow: '💡 Hide Glow',
      read_aloud: '🔊 Read Aloud', pause_voice: '⏹ Pause Voice', prev: '⬅ Previous', next: 'Next ➡',
      all_packs: '⬅ All Packs',
    },
    es: {
      tab_ispy: '🔍 Veo Veo', tab_powers: '⚡ Poderes', tab_story: '📖 Cuento', tab_print: '🖨️ Imprimir',
      hear_clue: '🔊 Escuchar Pista', show_glow: '💡 Brillo Suave', hide_glow: '💡 Ocultar Brillo',
      read_aloud: '🔊 Leer en Voz Alta', pause_voice: '⏹ Pausar Voz', prev: '⬅ Anterior', next: 'Siguiente ➡',
      all_packs: '⬅ Todos los Packs',
    },
    zh: {
      tab_ispy: '🔍 找一找', tab_powers: '⚡ 超能力', tab_story: '📖 绘本故事', tab_print: '🖨️ 打印卡片',
      hear_clue: '🔊 听线索', show_glow: '💡 柔和提示', hide_glow: '💡 隐藏提示',
      read_aloud: '🔊 朗读故事', pause_voice: '⏹ 暂停语音', prev: '⬅ 上一章', next: '下一章 ➡',
      all_packs: '⬅ 全部主题',
    },
    pt: {
      tab_ispy: '🔍 Achar', tab_powers: '⚡ Poderes', tab_story: '📖 História', tab_print: '🖨️ Imprimir',
      hear_clue: '🔊 Ouvir Pista', show_glow: '💡 Brilho Suave', hide_glow: '💡 Ocultar Brilho',
      read_aloud: '🔊 Ler em Voz Alta', pause_voice: '⏹ Pausar Voz', prev: '⬅ Anterior', next: 'Próximo ➡',
      all_packs: '⬅ Todos os Pacotes',
    },
  };
  function tUI(key) {
    return (UI_I18N[state.lang] && UI_I18N[state.lang][key]) || UI_I18N.en[key] || key;
  }

  const BILINGUAL_WORDS = {
    octopus: { es: 'El Pulpo', zh: '章鱼 (Zhāngyú)', pt: 'O Polvo' },
    parrotfish: { es: 'El Pez Loro', zh: '鹦嘴鱼 (Yīngzuǐyú)', pt: 'O Peixe-Papagaio' },
    manta: { es: 'La Mantarraya', zh: '蝠鲼 (Fúfèn)', pt: 'A Raia-Manta' },
    turtle: { es: 'La Tortuga', zh: '海龟 (Hǎiguī)', pt: 'A Tartaruga' },
    seal: { es: 'La Foca', zh: '海豹 (Hǎibào)', pt: 'A Foca' },
    fish: { es: 'El Pez', zh: '小鱼 (Xiǎoyú)', pt: 'O Peixe' },
    whale: { es: 'La Ballena', zh: '鲸鱼 (Jīngyú)', pt: 'A Baleia' },
    dolphin: { es: 'El Delfín', zh: '海豚 (Hǎitún)', pt: 'O Golfinho' },
    owl: { es: 'El Búho', zh: '猫头鹰 (Māotóuyīng)', pt: 'A Coruja' },
    monarch: { es: 'La Mariposa Monarca', zh: '帝王蝶 (Dìwángdié)', pt: 'Borboleta-Monarca' },
    butterfly: { es: 'La Mariposa', zh: '蝴蝶 (Húdié)', pt: 'A Borboleta' },
    grasshopper: { es: 'El Saltamontes', zh: '蚱蜢 (Zhàměng)', pt: 'O Gafanhoto' },
    robin: { es: 'El Petirrojo', zh: '知更鸟 (Zhīgēngniǎo)', pt: 'O Pisco-de-Peito-Ruivo' },
    fern: { es: 'El Helecho', zh: '蕨类植物 (Juélèi)', pt: 'A Samambaia' },
    rover: { es: 'El Explorador de Marte', zh: '火星车 (Huǒxīngchē)', pt: 'O Rover de Marte' },
    helicopter: { es: 'El Helicóptero', zh: '直升机 (Zhíshēngjī)', pt: 'O Helicóptero' },
    rock: { es: 'El Meteorito', zh: '陨石 (Yǔnshí)', pt: 'O Meteorito' },
    saturn: { es: 'Saturno', zh: '土星 (Tǔxīng)', pt: 'Saturno' },
    voyager: { es: 'La Sonda Voyager', zh: '旅行者探测器 (Lǚxíngzhě)', pt: 'A Sonda Voyager' },
    moon: { es: 'La Luna Helada', zh: '冰月 (Bīngyuè)', pt: 'A Lua Gelada' },
    brachiosaurus: { es: 'El Braquiosaurio', zh: '腕龙 (Wànlóng)', pt: 'O Braquiossauro' },
    't-rex': { es: 'El Tiranosaurio', zh: '霸王龙 (Bàwánglóng)', pt: 'O Tiranossauro' },
    nest: { es: 'El Nido de Dinosaurio', zh: '恐龙蛋窝 (Kǒnglóngwō)', pt: 'O Ninho de Dinossauro' },
    mammoth: { es: 'El Mamut Lanudo', zh: '猛犸象 (Měngmǎxiàng)', pt: 'O Mamute Lanoso' },
    fossil: { es: 'El Fósil Espiral', zh: '菊石化石 (Júshí)', pt: 'O Fóssil Espiral' },
    bridge: { es: 'El Puente de Arco', zh: '拱桥 (Gǒngqiáo)', pt: 'A Ponte em Arco' },
    crane: { es: 'La Grúa de Polea', zh: '滑轮起重机 (Huálún)', pt: 'O Guindaste' },
    wind: { es: 'La Turbina Eólica', zh: '风力涡轮机 (Fēnglì)', pt: 'A Turbina Eólica' },
    djembe: { es: 'El Tambor Djembe', zh: '非洲手鼓 (Shǒugǔ)', pt: 'O Tambor Djembê' },
    trumpet: { es: 'La Trompeta de Jazz', zh: '爵士小号 (Xiǎohào)', pt: 'O Trompete de Jazz' },
    fiddle: { es: 'El Violín Folclórico', zh: '民间小提琴 (Xiǎotíqín)', pt: 'O Violino Folclórico' },
    bumblebee: { es: 'El Abejorro', zh: '大黄蜂 (Dàhuángfēng)', pt: 'A Mamangaba' },
    sprout: { es: 'El Brote de Frijol', zh: '小豆芽 (Dòuyá)', pt: 'O Broto de Feijão' },
    earthworm: { es: 'La Lombriz de Tierra', zh: '蚯蚓 (Qiūyǐn)', pt: 'A Minhoca' },
    firehouse: { es: 'Los Bomberos', zh: '消防员 (Xiāofángyuán)', pt: 'Os Bombeiros' },
    librarian: { es: 'La Bibliotecaria', zh: '图书管理员 (Túshūguǎn)', pt: 'A Bibliotecária' },
    train: { es: 'El Tren', zh: '火车 (Huǒchē)', pt: 'O Trem' },
    anansi: { es: 'La Telaraña de Anansi', zh: '阿南西的蜘蛛网 (Zhīzhūwǎng)', pt: 'A Teia de Anansi' },
    peach: { es: 'El Durazno Gigante', zh: '大桃子 (Dàtáozi)', pt: 'O Pêssego Gigante' },
    coyote: { es: 'El Coyote y las Estrellas', zh: '郊狼的星空毯 (Xīngkōng)', pt: 'O Coiote das Estrelas' },
    measurer: { es: 'La Taza Medidora', zh: '量杯 (Liángbēi)', pt: 'O Copo Medidor' },
    bowl: { es: 'El Tazón Efervescente', zh: '泡泡碗 (Pàopàowǎn)', pt: 'A Tigela Borbulhante' },
    muffin: { es: 'Los Panquecitos', zh: '浆果松饼 (Sōngbǐng)', pt: 'Os Bolinhos' },
    cloud: { es: 'La Nube', zh: '云朵 (Yúnduǒ)', pt: 'A Nuvem' },
    airplane: { es: 'El Ala del Avión', zh: '飞机机翼 (Fēijī)', pt: 'A Asa do Avião' },
    rainbow: { es: 'El Arcoíris', zh: '彩虹 (Cǎihóng)', pt: 'O Arco-Íris' },
    tractor: { es: 'El Tractor', zh: '拖拉机 (Tuōlājī)', pt: 'O Trator' },
    hawk: { es: 'El Halcón', zh: '老鹰 (Lǎoyīng)', pt: 'O Falcão' },
    firefly: { es: 'La Luciérnaga', zh: '萤火虫 (Yínghuǒchóng)', pt: 'O Vaga-Lume' },
    fox: { es: 'El Zorro Dormido', zh: '小狐狸 (Xiǎohúli)', pt: 'A Raposa Dormindo' },
    cabin: { es: 'La Cabaña', zh: '小木屋 (Xiǎomùwū)', pt: 'A Cabana' },
    deer: { es: 'El Venado', zh: '小鹿 (Xiǎolù)', pt: 'O Cervo' },
    'north star': { es: 'La Estrella Polar', zh: '北极星 (Běijíxīng)', pt: 'A Estrela Polar' },
    dino: { es: 'El Dinosaurio', zh: '恐龙 (Kǒnglóng)', pt: 'O Dinossauro' },
  };

  function bilingualLabel(text) {
    if (!text || state.lang === 'en') return text;
    const low = String(text).toLowerCase();
    for (const [k, map] of Object.entries(BILINGUAL_WORDS)) {
      if (low.includes(k) && map[state.lang]) {
        return `${text} (${map[state.lang]})`;
      }
    }
    return text;
  }

  function getPacks() {
    const base = Array.isArray(window.SOVEREIGN_THEME_PACKS) ? window.SOVEREIGN_THEME_PACKS : [];
    let localCustom = [];
    try {
      const parsed = JSON.parse(window.localStorage.getItem(CUSTOM_PACKS_KEY) || '[]');
      if (Array.isArray(parsed)) localCustom = parsed;
    } catch {}
    const seen = new Set(base.map((p) => p.id));
    const extras = [];
    [...hubCustomPacks, ...localCustom].forEach((p) => {
      if (p && p.id && !seen.has(p.id)) {
        seen.add(p.id);
        extras.push(p);
      }
    });
    return [...base, ...extras];
  }

  function loadState() {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}');
      if (saved.p1) state.p1 = String(saved.p1).slice(0, 24);
      if (saved.p2) state.p2 = String(saved.p2).slice(0, 24);
      if (typeof saved.soundEnabled === 'boolean') state.soundEnabled = saved.soundEnabled;
      if (saved.foundByPackScene) state.foundByPackScene = saved.foundByPackScene;
      if (saved.stampsByPack) state.stampsByPack = saved.stampsByPack;
    } catch {}
    const params = new URLSearchParams(window.location.search);
    if (params.get('p1')) state.p1 = params.get('p1').slice(0, 24);
    if (params.get('p2')) state.p2 = params.get('p2').slice(0, 24);
    if (params.get('mode') && ['explorer', 'toddler', 'coop'].includes(params.get('mode'))) {
      state.playMode = params.get('mode');
    }
    if (params.get('pack')) {
      state.activePackId = params.get('pack');
    }
    if (params.get('tab') && ['ispy', 'powers', 'story', 'print'].includes(params.get('tab'))) {
      state.activeTab = params.get('tab');
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        p1: state.p1,
        p2: state.p2,
        soundEnabled: state.soundEnabled,
        foundByPackScene: state.foundByPackScene,
        stampsByPack: state.stampsByPack,
      }));
    } catch {}
  }

  function personal(text) {
    const crew = state.playMode === 'coop' ? `${state.p1} & ${state.p2}` : state.p1;
    return String(text || '')
      .replace(/\{P1\}/g, state.p1)
      .replace(/\{P2\}/g, state.p2)
      .replace(/\{CREW\}/g, crew);
  }

  function announce(msg) {
    const el = document.getElementById('studio-announcer');
    if (el) el.textContent = msg;
  }

  function buildWarmHallImpulse(ctx, seconds = 0.85) {
    const rate = ctx.sampleRate;
    const len = Math.floor(rate * seconds);
    const buf = ctx.createBuffer(2, len, rate);
    for (let ch = 0; ch < 2; ch++) {
      const data = buf.getChannelData(ch);
      for (let i = 0; i < len; i++) {
        const env = Math.pow(1 - i / len, 2.8);
        data[i] = (Math.random() * 2 - 1) * env * 0.42;
      }
    }
    return buf;
  }

  function ensureAudioReady() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) {
      audioCtx = new AC();
      const comp = audioCtx.createDynamicsCompressor();
      comp.threshold.value = -14;
      comp.ratio.value = 3.5;

      const dry = audioCtx.createGain();
      dry.gain.value = 0.82;

      const wet = audioCtx.createGain();
      wet.gain.value = 0.24;

      reverbNode = audioCtx.createConvolver();
      reverbNode.buffer = buildWarmHallImpulse(audioCtx, 0.85);

      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 3200;
      filter.Q.value = 0.6;

      filter.connect(dry);
      filter.connect(reverbNode);
      reverbNode.connect(wet);
      dry.connect(comp);
      wet.connect(comp);
      comp.connect(audioCtx.destination);
      audioMaster = filter;
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freqOrIdx, duration = 0.42, type = 'marimba') {
    if (!state.soundEnabled) return;
    try {
      const ctx = ensureAudioReady();
      if (!ctx || !audioMaster) return;
      const now = ctx.currentTime;
      const freq = typeof freqOrIdx === 'number' && freqOrIdx < 30
        ? PENTATONIC[Math.abs(freqOrIdx) % PENTATONIC.length]
        : (freqOrIdx || 392);

      // Acoustic Drum Membrane (Djembe / Taiko pitch drop)
      if (type === 'drum' || freq < 210) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * 1.45, now);
        osc.frequency.exponentialRampToValueAtTime(Math.max(55, freq * 0.68), now + 0.11);
        g.gain.setValueAtTime(0.001, now);
        g.gain.linearRampToValueAtTime(0.28, now + 0.008);
        g.gain.exponentialRampToValueAtTime(0.0008, now + Math.max(0.28, duration));
        osc.connect(g);
        g.connect(audioMaster);
        osc.start(now);
        osc.stop(now + duration + 0.05);
        return;
      }

      // Acoustic Rosewood Marimba / Kalimba (fundamental + fast-decaying harmonic overtone + soft mallet tap)
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const g1 = ctx.createGain();
      const g2 = ctx.createGain();
      osc1.type = 'sine';
      osc2.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.frequency.setValueAtTime(freq * (type === 'bell' ? 2.756 : 3.98), now);

      g1.gain.setValueAtTime(0.0008, now);
      g1.gain.linearRampToValueAtTime(0.18, now + 0.009);
      g1.gain.exponentialRampToValueAtTime(0.0008, now + duration);

      g2.gain.setValueAtTime(0.0005, now);
      g2.gain.linearRampToValueAtTime(0.055, now + 0.006);
      g2.gain.exponentialRampToValueAtTime(0.0004, now + duration * 0.28);

      osc1.connect(g1);
      osc2.connect(g2);
      g1.connect(audioMaster);
      g2.connect(audioMaster);

      osc1.start(now);
      osc2.start(now);
      osc1.stop(now + duration + 0.04);
      osc2.stop(now + duration + 0.04);
    } catch {}
  }

  function playCelebrationChord() {
    if (!state.soundEnabled) return;
    [0, 2, 4, 5, 7].forEach((idx, i) => {
      window.setTimeout(() => playTone(idx, 0.52, 'marimba'), i * 80);
    });
  }

  function pickWarmVoice() {
    try {
      if (!('speechSynthesis' in window)) return;
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return;
      const priority = ['Samantha', 'Karen', 'Google US English', 'Microsoft Aria', 'Moira', 'Tessa'];
      preferredVoice =
        priority.map((name) => voices.find((v) => v.name && v.name.includes(name))).find(Boolean) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en-us') && v.localService) ||
        voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('en')) ||
        null;
    } catch {}
  }

  let speechGen = 0;

  function stopSpeech() {
    speechGen += 1;
    try {
      if (activeVoiceAudio) {
        activeVoiceAudio.onended = null;
        activeVoiceAudio.onerror = null;
        activeVoiceAudio.pause();
        activeVoiceAudio.currentTime = 0;
        activeVoiceAudio = null;
      }
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch {}
  }

  function speakBrowserFallback(cleanText, myGen) {
    if (myGen !== speechGen || !state.soundEnabled || !cleanText) return;
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const bcpMap = { en: 'en-US', es: 'es-ES', zh: 'zh-TW', pt: 'pt-BR', fr: 'fr-FR' };
        const targetLang = bcpMap[state.lang] || 'en-US';
        const prefix = targetLang.slice(0, 2).toLowerCase();
        const voices = window.speechSynthesis.getVoices() || [];
        const langVoice =
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix) && /Natural|Neural|Enhanced|Premium|Samantha|Meijia|Paulina|Luciana/i.test(v.name)) ||
          voices.find((v) => v.lang && v.lang.toLowerCase().startsWith(prefix)) ||
          preferredVoice;
        const u = new SpeechSynthesisUtterance(cleanText);
        u.lang = targetLang;
        if (langVoice) u.voice = langVoice;
        u.rate = state.playMode === 'toddler' ? 0.88 : 0.95;
        u.pitch = 1.0;
        window.speechSynthesis.speak(u);
      }
    } catch {}
  }

  const hubTtsAudioCache = new Map();
  function speakViaLocalKokoro(cleanText, myGen) {
    if (myGen !== speechGen || !state.soundEnabled || !cleanText) return;
    const onHub = location.hostname === '127.0.0.1' || location.hostname === 'localhost' || location.hostname.endsWith('.ts.net');
    if (!onHub) {
      speakBrowserFallback(cleanText, myGen);
      return;
    }
    const cacheKey = `${state.lang || 'en'}|${cleanText}`;
    const cached = hubTtsAudioCache.get(cacheKey);
    if (cached) {
      const a = new Audio(cached);
      a.volume = 0.94;
      activeVoiceAudio = a;
      let fellBack = false;
      const failOnce = () => {
        if (fellBack || myGen !== speechGen) return;
        fellBack = true;
        if (activeVoiceAudio === a) activeVoiceAudio = null;
        speakBrowserFallback(cleanText, myGen);
      };
      a.onended = () => { if (activeVoiceAudio === a) activeVoiceAudio = null; };
      a.onerror = failOnce;
      a.play().catch(failOnce);
      return;
    }
    const speed = state.playMode === 'toddler' ? 0.88 : 0.96;
    fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: cleanText, voice: 'af_heart', lang: state.lang === 'zh' ? 'zh-tw' : (state.lang || 'en'), speed })
    })
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d) => {
        if (myGen !== speechGen || !state.soundEnabled) return;
        if (d && d.ok && d.audioDataUrl) {
          hubTtsAudioCache.set(cacheKey, d.audioDataUrl);
          const a = new Audio(d.audioDataUrl);
          a.volume = 0.94;
          activeVoiceAudio = a;
          let fellBack = false;
          const failOnce = () => {
            if (fellBack || myGen !== speechGen) return;
            fellBack = true;
            if (activeVoiceAudio === a) activeVoiceAudio = null;
            speakBrowserFallback(cleanText, myGen);
          };
          a.onended = () => { if (activeVoiceAudio === a) activeVoiceAudio = null; };
          a.onerror = failOnce;
          a.play().catch(failOnce);
        } else {
          speakBrowserFallback(cleanText, myGen);
        }
      })
      .catch(() => speakBrowserFallback(cleanText, myGen));
  }

  function slugAudio(s) {
    return String(s || '').toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
  }

  function packClip(packId, key) {
    const base = `./audio/packs/${packId}/${key}.mp3`;
    if (key && (key.startsWith('chapter_') || key.startsWith('reply_'))) {
      const p1Slug = slugAudio(state.p1);
      const p2Slug = slugAudio(state.p2);
      const isCustom = p1Slug && p1Slug !== 'explorer_1' && p1Slug !== 'explorer';
      if (isCustom) {
        const nameSlug = state.playMode === 'coop' && p2Slug && p2Slug !== 'explorer_2'
          ? `${p1Slug}_${p2Slug}`
          : p1Slug;
        return `./audio/packs_named/${nameSlug}/${packId}/${key}.mp3`;
      }
    }
    return base;
  }

  function speak(text, clipKey = null, onEnded = null) {
    if (!state.soundEnabled) return;
    const clean = personal(text).trim();
    if (!clean && !clipKey) return;
    stopSpeech();
    const myGen = speechGen;

    // Studio-First Playback: try personalized studio MP3 first, then generic studio MP3, then local Hub Kokoro-82M!
    const src = clipKey ? (clipKey.startsWith('./') ? clipKey : STUDIO_AUDIO_CLIPS[clipKey]) : null;
    const playAudioUrl = (url, onFail) => {
      const audio = new Audio(url);
      audio.volume = 0.94;
      activeVoiceAudio = audio;
      let fellBack = false;
      const failOnce = () => {
        if (fellBack || myGen !== speechGen) return;
        fellBack = true;
        if (activeVoiceAudio === audio) activeVoiceAudio = null;
        onFail();
      };
      audio.onended = () => {
        if (activeVoiceAudio === audio) activeVoiceAudio = null;
        if (onEnded && myGen === speechGen) onEnded();
      };
      audio.onerror = failOnce;
      audio.play().catch(failOnce);
    };

    if (src) {
      try {
        const fallbackGeneric = src.includes('/packs_named/')
          ? src.replace(/\/packs_named\/[^/]+\//, '/packs/')
          : null;
        playAudioUrl(src, () => {
          const onHub = location.hostname === '127.0.0.1' || location.hostname === 'localhost' || location.hostname.endsWith('.ts.net');
          if (fallbackGeneric && !onHub) {
            playAudioUrl(fallbackGeneric, () => { if (clean) speakViaLocalKokoro(clean, myGen); });
          } else if (clean) {
            speakViaLocalKokoro(clean, myGen);
          }
        });
        return;
      } catch {
        // Fall through cleanly
      }
    }
    if (clean) speakViaLocalKokoro(clean, myGen);
  }

  function getFoundList(packId, sceneId) {
    const key = `${packId}::${sceneId}`;
    if (!Array.isArray(state.foundByPackScene[key])) state.foundByPackScene[key] = [];
    return state.foundByPackScene[key];
  }

  function getStampList(packId) {
    if (!Array.isArray(state.stampsByPack[packId])) state.stampsByPack[packId] = [];
    return state.stampsByPack[packId];
  }

  let ambientRaf = null;

  function stopAmbientCanvas() {
    if (ambientRaf) {
      window.cancelAnimationFrame(ambientRaf);
      ambientRaf = null;
    }
  }

  function startAmbientCanvas(canvas, packId, sceneId) {
    stopAmbientCanvas();
    if (!canvas) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(r.width * dpr));
      canvas.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const mode =
      packId === 'cosmic-explorers' ? 'stars' :
      sceneId === 'winter-cabin' || sceneId === 'ice-age-tundra' ? 'snow' :
      sceneId === 'summer-fireflies' || packId === 'world-folktales-theater' ? 'fireflies' :
      'motes';

    const count = mode === 'stars' ? 38 : mode === 'snow' ? 34 : 22;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: mode === 'stars' ? 1.2 + Math.random() * 2.1 : mode === 'snow' ? 2 + Math.random() * 2.5 : 2 + Math.random() * 3.2,
      vx: (Math.random() - 0.5) * (mode === 'snow' ? 0.0005 : 0.00035),
      vy: mode === 'snow' ? 0.0007 + Math.random() * 0.0009 : (Math.random() - 0.5) * 0.0003,
      phase: Math.random() * Math.PI * 2,
    }));

    let last = performance.now();
    const tick = (now) => {
      if (!canvas.isConnected) {
        stopAmbientCanvas();
        return;
      }
      if (!document.hidden) {
        const dt = Math.min(40, now - last);
        last = now;
        const w = canvas.getBoundingClientRect().width;
        const h = canvas.getBoundingClientRect().height;
        ctx.clearRect(0, 0, w, h);

        for (const p of particles) {
          p.phase += dt * 0.0022;
          p.x = (p.x + p.vx * dt + 1) % 1;
          p.y = (p.y + p.vy * dt + 1) % 1;
          const alpha = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(p.phase));
          ctx.beginPath();
          ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
          if (mode === 'fireflies') {
            ctx.fillStyle = `rgba(255, 226, 130, ${alpha.toFixed(3)})`;
          } else if (mode === 'stars') {
            ctx.fillStyle = `rgba(255, 250, 235, ${alpha.toFixed(3)})`;
          } else if (mode === 'snow') {
            ctx.fillStyle = `rgba(255, 255, 255, ${(alpha * 0.85).toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(255, 248, 220, ${(alpha * 0.55).toFixed(3)})`;
          }
          ctx.fill();
        }
      }
      ambientRaf = window.requestAnimationFrame(tick);
    };
    ambientRaf = window.requestAnimationFrame(tick);
  }

  function renderSceneArtMarkup(scene) {
    const imgSrc = scene.image || `./art/${scene.id}.webp`;
    return `<img class="ispy-stage-img" src="${imgSrc}" alt="${scene.title} hand-painted watercolor storybook illustration" loading="eager" decoding="async" /><canvas class="ispy-ambient-canvas" aria-hidden="true"></canvas>`;
  }

  function renderLauncher() {
    document.body.dataset.calmNight = 'false';
    document.body.dataset.inPack = 'false';
    const launcher = document.getElementById('launcher-view');
    const workspace = document.getElementById('workspace-view');
    launcher.classList.remove('hidden');
    workspace.classList.add('hidden');
    updateStudioProgress();

    const catRow = document.getElementById('category-tabs');
    catRow.textContent = '';
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.category = cat.id;
      btn.setAttribute('aria-pressed', String(state.category === cat.id));
      btn.textContent = cat.label;
      btn.addEventListener('click', () => {
        state.category = cat.id;
        playTone(3);
        renderLauncher();
      });
      catRow.appendChild(btn);
    });

    const grid = document.getElementById('pack-grid');
    grid.textContent = '';
    const packs = getPacks().filter((p) => state.category === 'all' || p.category === state.category);
    packs.forEach((pack) => {
      const stamps = getStampList(pack.id).length;
      const card = document.createElement('article');
      card.className = 'pack-card';
      card.dataset.packId = pack.id;

      const artWrap = document.createElement('div');
      artWrap.className = 'pack-card-art-wrap';
      const firstScene = pack.scenes[0];
      const artImg = document.createElement('img');
      artImg.className = 'pack-card-art';
      artImg.src = (firstScene && firstScene.image) || `./art/${firstScene ? firstScene.id : pack.id}.webp`;
      artImg.alt = `${pack.title} watercolor storybook artwork`;
      artImg.loading = 'eager';
      artImg.decoding = 'async';
      const badge = document.createElement('span');
      badge.className = 'pack-card-art-badge';
      badge.textContent = stamps > 0 ? `⭐ ${stamps}/${pack.powers.length} Stamps` : pack.ageRange;
      artWrap.append(artImg, badge);

      const body = document.createElement('div');
      body.className = 'pack-card-body';

      const h3 = document.createElement('h3');
      h3.textContent = `${pack.emoji} ${pack.title}`;
      const desc = document.createElement('p');
      desc.textContent = pack.summary;

      const meta = document.createElement('div');
      meta.className = 'pack-meta';
      [
        `🔍 ${pack.scenes.length} Painted I Spy`,
        `⚡ ${pack.powers.length} Powers`,
        `🖨️ ${pack.printable.shortTitle}`,
      ].forEach((m) => {
        const s = document.createElement('span');
        s.textContent = m;
        meta.appendChild(s);
      });

      const actions = document.createElement('div');
      actions.className = 'pack-card-actions';
      const openBtn = document.createElement('button');
      openBtn.type = 'button';
      openBtn.className = 'btn-primary';
      openBtn.dataset.launchPack = pack.id;
      openBtn.textContent = '▶ Explore Pack';
      openBtn.addEventListener('click', () => openPack(pack.id, 'ispy'));

      const printBtn = document.createElement('button');
      printBtn.type = 'button';
      printBtn.className = 'btn-soft';
      printBtn.textContent = '🖨️ Printable';
      printBtn.addEventListener('click', () => openPack(pack.id, 'print'));

      actions.append(openBtn, printBtn);
      if (pack.id === 'cosmic-explorers') {
        const gameLink = document.createElement('a');
        gameLink.href = `./cosmic-game/?p1=${encodeURIComponent(state.p1)}&p2=${encodeURIComponent(state.p2)}`;
        gameLink.className = 'btn-accent';
        gameLink.style.cssText = 'display:inline-flex;align-items:center;min-height:44px;padding:0.45rem 0.9rem;border-radius:999px;text-decoration:none;font-weight:700;font-size:0.9rem;';
        gameLink.textContent = '🎮 Play 2P Game';
        actions.appendChild(gameLink);
      }

      body.append(h3, desc, meta, actions);
      card.append(artWrap, body);
      grid.appendChild(card);
    });
  }

  function openPack(packId, tab = 'ispy', pushHistory = true) {
    const pack = getPacks().find((p) => p.id === packId);
    if (!pack) {
      renderLauncher();
      return;
    }
    stopSpeech();
    if (state.breathTimer) {
      window.clearInterval(state.breathTimer);
      state.breathTimer = null;
      state.breathActive = false;
    }
    state.activePackId = pack.id;
    state.activeTab = tab;
    state.sceneIndex = 0;
    state.selectedTargetId = null;
    state.showHint = false;
    state.chapterIndex = 0;
    syncUrlState(pushHistory);
    playTone(5);
    renderWorkspace();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getActiveTarget(pack, scene) {
    const found = getFoundList(pack.id, scene.id);
    if (state.selectedTargetId) {
      const picked = scene.targets.find((t) => t.id === state.selectedTargetId && !found.includes(t.id));
      if (picked) return picked;
    }
    const next = scene.targets.find((t) => !found.includes(t.id)) || null;
    state.selectedTargetId = next ? next.id : null;
    return next;
  }

  function renderISpyTab(container, pack) {
    const scene = pack.scenes[state.sceneIndex] || pack.scenes[0];
    const found = getFoundList(pack.id, scene.id);
    const activeTarget = getActiveTarget(pack, scene);

    const sceneTabs = document.createElement('div');
    sceneTabs.className = 'pill-row';
    pack.scenes.forEach((sc, idx) => {
      const scFound = getFoundList(pack.id, sc.id);
      const done = sc.targets.every((t) => scFound.includes(t.id));
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-pressed', String(idx === state.sceneIndex));
      b.textContent = done ? `${sc.tabLabel} ✓` : sc.tabLabel;
      b.addEventListener('click', () => {
        stopSpeech();
        state.sceneIndex = idx;
        state.selectedTargetId = null;
        state.showHint = false;
        playTone(4);
        renderWorkspace();
      });
      sceneTabs.appendChild(b);
    });

    const promptBar = document.createElement('div');
    promptBar.className = 'ispy-prompt-bar';
    promptBar.id = 'pack-ispy-prompt-bar';

    const textCol = document.createElement('div');
    textCol.style.flex = '1 1 240px';
    const lbl = document.createElement('div');
    lbl.id = 'pack-ispy-label';
    lbl.style.fontWeight = '800';
    lbl.style.color = 'var(--astryx-brand)';
    const hint = document.createElement('div');
    hint.id = 'pack-ispy-hint';
    hint.style.fontSize = '0.88rem';
    hint.style.color = 'var(--astryx-text-muted)';

    if (activeTarget) {
      lbl.textContent = `I Spy (${found.length}/${scene.targets.length}): Can ${personal('{CREW}')} spot ${activeTarget.icon} ${activeTarget.label}?`;
      hint.textContent = personal(activeTarget.hint);
    } else {
      state.showHint = false;
      lbl.textContent = `🌟 Hooray, ${personal('{CREW}')}! You spotted all ${scene.targets.length} in ${scene.title}!`;
      hint.textContent = 'Tap Play Again to replay or Next Scene to keep exploring!';
    }
    textCol.append(lbl, hint);

    const btnCol = document.createElement('div');
    btnCol.style.display = 'flex';
    btnCol.style.flexWrap = 'wrap';
    btnCol.style.gap = '0.35rem';

    const clueBtn = document.createElement('button');
    clueBtn.type = 'button';
    clueBtn.id = 'btn-pack-clue';
    clueBtn.className = 'btn-soft';
    clueBtn.textContent = tUI('hear_clue');
    clueBtn.addEventListener('click', () => {
      playTone(4);
      promptBar.classList.add('pulse');
      window.setTimeout(() => promptBar.classList.remove('pulse'), 400);
      if (activeTarget) {
        const tid = slugAudio(activeTarget.id || activeTarget.label);
        speak(activeTarget.hint, packClip(pack.id, `hint_${state.sceneIndex}_${tid}`));
        announce(personal(activeTarget.hint));
      } else {
        speak(`Hooray ${personal('{CREW}')}! You spotted every single item in ${scene.title}!`, 'scene_complete');
      }
    });

    const glowBtn = document.createElement('button');
    glowBtn.type = 'button';
    glowBtn.id = 'btn-pack-glow';
    glowBtn.setAttribute('aria-pressed', String(Boolean(activeTarget && state.showHint)));
    glowBtn.textContent = activeTarget && state.showHint ? tUI('hide_glow') : tUI('show_glow');
    glowBtn.addEventListener('click', () => {
      if (activeTarget) {
        state.showHint = !state.showHint;
        playTone(3);
        renderWorkspace();
      } else {
        playTone(6);
        announce('All items in this scene are already spotted!');
      }
    });

    const resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.id = 'btn-pack-reset';
    resetBtn.textContent = '🔄 Play Again';
    resetBtn.addEventListener('click', () => {
      stopSpeech();
      state.foundByPackScene[`${pack.id}::${scene.id}`] = [];
      state.selectedTargetId = null;
      state.showHint = false;
      saveState();
      playTone(2);
      renderWorkspace();
    });

    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.id = 'btn-pack-next';
    nextBtn.textContent = '➡ Next Scene';
    nextBtn.addEventListener('click', () => {
      stopSpeech();
      state.sceneIndex = (state.sceneIndex + 1) % pack.scenes.length;
      state.selectedTargetId = null;
      state.showHint = false;
      playTone(5);
      renderWorkspace();
    });

    btnCol.append(clueBtn, glowBtn, resetBtn, nextBtn);
    promptBar.append(textCol, btnCol);

    const stage = document.createElement('div');
    stage.className = 'ispy-stage';
    stage.id = 'pack-ispy-stage';
    stage.setAttribute('role', 'button');
    stage.setAttribute('tabindex', '0');
    stage.setAttribute('aria-label', `${scene.title} interactive Seek and Count storybook painting`);
    stage.innerHTML = renderSceneArtMarkup(scene);
    const ambientCanvas = stage.querySelector('.ispy-ambient-canvas');
    window.requestAnimationFrame(() => startAmbientCanvas(ambientCanvas, pack.id, scene.id));

    const overlay = document.createElement('div');
    overlay.className = 'ispy-overlay';
    scene.targets.forEach((t) => {
      if (found.includes(t.id)) {
        const pin = document.createElement('div');
        pin.className = 'ispy-found-pin';
        pin.dataset.targetId = t.id;
        pin.style.left = `${Math.max(15, Math.min(85, t.cx))}%`;
        pin.style.top = `${Math.max(12, Math.min(88, t.cy))}%`;
        pin.textContent = `⭐ ${bilingualLabel(t.label)}`;
        overlay.appendChild(pin);
      }
    });
    if (activeTarget && state.showHint) {
      const ring = document.createElement('div');
      ring.className = 'ispy-hint-ring';
      ring.style.left = `${activeTarget.cx}%`;
      ring.style.top = `${activeTarget.cy}%`;
      ring.style.width = '18%';
      ring.style.height = '26%';
      overlay.appendChild(ring);
    }
    stage.appendChild(overlay);

    const handleTap = (clientX, clientY) => {
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const xPct = ((clientX - rect.left) / rect.width) * 100;
      const yPct = ((clientY - rect.top) / rect.height) * 100;

      const rip = document.createElement('div');
      rip.className = 'ispy-tap-ripple';
      rip.style.left = `${Math.max(4, Math.min(96, xPct))}%`;
      rip.style.top = `${Math.max(4, Math.min(96, yPct))}%`;
      overlay.appendChild(rip);
      window.requestAnimationFrame(() => {
        rip.style.transform = 'translate(-50%, -50%) scale(1.7)';
        rip.style.opacity = '0';
      });
      window.setTimeout(() => rip.remove(), 520);

      const hitRadius = rect.width < 540 ? 16 : 14;
      const near = (t) => Math.hypot(xPct - t.cx, yPct - t.cy) <= hitRadius;

      const cur = getActiveTarget(pack, scene);
      let hit = cur && near(cur) ? cur : scene.targets.find((t) => !found.includes(t.id) && near(t));
      if (hit) {
        found.push(hit.id);
        state.showHint = false;
        if (state.selectedTargetId === hit.id) state.selectedTargetId = null;
        advanceCoopTurn();
        saveState();
        const done = scene.targets.every((t) => found.includes(t.id));
        const hitClip = packClip(pack.id, `fact_${state.sceneIndex}_${slugAudio(hit.id || hit.label)}`);
        if (done) {
          playCelebrationChord();
          showToast(`🌟 Scene Complete! Every friend spotted in ${scene.title}!`);
          speak(`Awesome! You spotted ${hit.label}! ${hit.fact || ''}`, hitClip);
        } else {
          playTone(found.length + 3);
          showToast(`⭐ Spotted ${hit.icon} ${hit.label}!`);
          speak(`Awesome! You spotted ${hit.label}! ${hit.fact || ''}`, hitClip);
        }
        renderWorkspace();
        return;
      }

      const already = scene.targets.find((t) => found.includes(t.id) && near(t));
      if (already) {
        playTone(6);
        speak(`You already spotted ${already.label}! ${already.fact || ''}`, packClip(pack.id, `fact_${state.sceneIndex}_${slugAudio(already.id || already.label)}`));
        return;
      }

      if (cur) {
        state.showHint = true;
        playTone(1);
        speak(cur.hint, packClip(pack.id, `hint_${state.sceneIndex}_${slugAudio(cur.id || cur.label)}`));
        renderWorkspace();
      }
    };

    stage.addEventListener('click', (ev) => handleTap(ev.clientX, ev.clientY));
    stage.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        glowBtn.click();
      }
    });

    const chips = document.createElement('div');
    chips.className = 'pill-row';
    chips.style.marginTop = '0.75rem';
    chips.id = 'pack-ispy-chips';
    scene.targets.forEach((t) => {
      const isFound = found.includes(t.id);
      const isCurrent = Boolean(activeTarget && activeTarget.id === t.id);
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.className = `ispy-chip${isFound ? ' found' : ''}${isCurrent ? ' active' : ''}`;
      chip.dataset.targetId = t.id;
      chip.setAttribute('aria-pressed', String(isCurrent));
      const dispLbl = bilingualLabel(t.label); chip.textContent = isFound ? `✓ ${t.icon} ${dispLbl}` : `${t.icon} ${dispLbl}`;
      chip.addEventListener('click', () => {
        const tid = slugAudio(t.id || t.label);
        if (isFound) {
          playTone(6);
          speak(`Already spotted ${t.label}! ${t.fact || ''}`, packClip(pack.id, `fact_${state.sceneIndex}_${tid}`));
        } else {
          state.selectedTargetId = t.id;
          playTone(4);
          speak(t.hint, packClip(pack.id, `hint_${state.sceneIndex}_${tid}`));
          renderWorkspace();
        }
      });
      chips.appendChild(chip);
    });

    container.append(sceneTabs, promptBar, stage, chips);
  }

  function renderPowersTab(container, pack) {
    const stamps = getStampList(pack.id);
    const intro = document.createElement('p');
    intro.style.marginTop = '0';
    intro.innerHTML = `<strong>⚡ Explorer Passport (${stamps.length} / ${pack.powers.length} Stamps):</strong> Tap each Power or Tool below to activate it, hear its science fact, and earn your stamp!`;

    const grid = document.createElement('div');
    grid.className = 'powers-grid';
    pack.powers.forEach((pw, idx) => {
      const earned = stamps.includes(pw.id);
      const card = document.createElement('div');
      card.className = `power-card${earned ? ' earned' : ''}`;
      const h4 = document.createElement('h4');
      h4.style.margin = '0';
      h4.textContent = `${pw.icon} ${pw.name}`;
      const p = document.createElement('p');
      p.style.margin = '0';
      p.style.fontSize = '0.88rem';
      p.textContent = personal(pw.fact);
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = earned ? 'btn-soft' : 'btn-primary';
      btn.dataset.powerId = pw.id;
      btn.textContent = earned ? '⭐ Power Activated (Replay)' : '⚡ Activate Power';
      btn.addEventListener('click', () => {
        const isNew = !stamps.includes(pw.id);
        if (isNew) {
          stamps.push(pw.id);
          saveState();
        }
        advanceCoopTurn();
        const pClip = packClip(pack.id, `power_${slugAudio(pw.id || pw.name)}`);
        if (isNew && stamps.length === pack.powers.length) {
          playCelebrationChord();
          showToast(`🏆 All ${pack.powers.length} Powers unlocked in ${pack.title}!`);
          speak(`${pw.name} activated! ${pw.fact}`, pClip);
        } else {
          playTone(pw.tone || idx + 2, 0.42, pack.id === 'world-rhythms' ? 'bell' : 'marimba');
          showToast(`⚡ ${pw.name} activated!`);
          speak(`${pw.name} activated! ${pw.fact}`, pClip);
        }
        renderWorkspace();
      });
      card.append(h4, p, btn);
      grid.appendChild(card);
    });

    const quizBox = document.createElement('div');
    quizBox.className = 'quiz-box explorer-only';
    const qh = document.createElement('h4');
    qh.style.margin = '0 0 0.4rem';
    qh.textContent = `🏆 Friendly Science Matchup: ${pack.challenge.question}`;
    const qBtns = document.createElement('div');
    qBtns.className = 'pill-row';
    const verdict = document.createElement('p');
    verdict.id = 'pack-challenge-verdict';
    verdict.style.margin = '0.35rem 0 0';
    verdict.style.fontWeight = '700';
    pack.challenge.options.forEach((opt, optIdx) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = opt.label;
      b.addEventListener('click', () => {
        playTone(6);
        verdict.textContent = `✨ ${personal(opt.reply)}`;
        speak(opt.reply, packClip(pack.id, `reply_${optIdx}`));
      });
      qBtns.appendChild(b);
    });
    quizBox.append(qh, qBtns, verdict);
    container.append(intro, grid, quizBox);
  }

  function renderStoryTab(container, pack) {
    const ch = pack.story.chapters[state.chapterIndex] || pack.story.chapters[0];
    const card = document.createElement('div');
    card.className = 'story-card';

    const spreadScene = pack.scenes[state.chapterIndex % pack.scenes.length] || pack.scenes[0];
    if (spreadScene) {
      const spread = document.createElement('div');
      spread.className = 'story-art-spread';
      spread.innerHTML = `<img src="./art/${spreadScene.id}.webp" alt="${spreadScene.title} watercolor storybook illustration" />`;
      card.appendChild(spread);
    }

    const title = document.createElement('h3');
    title.style.margin = '0';
    title.textContent = `${pack.emoji} ${pack.story.title} — Chapter ${state.chapterIndex + 1} of ${pack.story.chapters.length}: ${ch.heading}`;
    const body = document.createElement('p');
    body.className = 'story-text';
    body.textContent = personal(ch.text);

    const controls = document.createElement('div');
    controls.className = 'pill-row';
    const readBtn = document.createElement('button');
    readBtn.type = 'button';
    readBtn.className = 'btn-primary';
    readBtn.textContent = tUI('read_aloud');
    readBtn.addEventListener('click', () => {
      playTone(4);
      speak(`${ch.heading}. ${ch.text}`, packClip(pack.id, `chapter_${state.chapterIndex}`));
    });
    const wholeBtn = document.createElement('button');
    wholeBtn.type = 'button';
    wholeBtn.className = 'btn-soft';
    wholeBtn.textContent = '📖 Read Whole Story';
    wholeBtn.addEventListener('click', () => {
      playTone(5);
      const playChapterFrom = (ci) => {
        if (ci >= pack.story.chapters.length) return;
        state.chapterIndex = ci;
        renderWorkspace();
        const curCh = pack.story.chapters[ci];
        speak(`${curCh.heading}. ${curCh.text}`, packClip(pack.id, `chapter_${ci}`), () => {
          if (ci + 1 < pack.story.chapters.length) {
            window.setTimeout(() => playChapterFrom(ci + 1), 450);
          }
        });
      };
      playChapterFrom(state.chapterIndex);
    });
    const stopBtn = document.createElement('button');
    stopBtn.type = 'button';
    stopBtn.textContent = tUI('pause_voice');
    stopBtn.addEventListener('click', () => stopSpeech());
    const prevBtn = document.createElement('button');
    prevBtn.type = 'button';
    prevBtn.textContent = tUI('prev');
    prevBtn.addEventListener('click', () => {
      stopSpeech();
      state.chapterIndex = (state.chapterIndex - 1 + pack.story.chapters.length) % pack.story.chapters.length;
      renderWorkspace();
    });
    const nextBtn = document.createElement('button');
    nextBtn.type = 'button';
    nextBtn.textContent = '➡ Next Chapter';
    nextBtn.addEventListener('click', () => {
      stopSpeech();
      state.chapterIndex = (state.chapterIndex + 1) % pack.story.chapters.length;
      renderWorkspace();
    });
    controls.append(readBtn, wholeBtn, stopBtn, prevBtn, nextBtn);
    card.append(title, body, controls);

    // Local Family Voice-Note Keepsake Recorder (100% in-browser, zero cloud upload)
    const vnBox = document.createElement('div');
    vnBox.className = 'story-card';
    const vnKey = `family_voicenote_${pack.id}`;
    const savedNote = localStorage.getItem(vnKey);
    vnBox.innerHTML = `<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.5rem;">
      <strong>🎙️ Family Voice-Note Keepsake (100% Local)</strong>
      <div style="display:flex;gap:0.4rem;flex-wrap:wrap;">
        <button type="button" id="btn-vn-rec" class="btn-soft">🎙️ Record 15s Note</button>
        <button type="button" id="btn-vn-play" class="btn-primary"${savedNote ? '' : ' style="display:none;"'}>▶ Play Family Note</button>
      </div>
    </div><div id="vn-status" style="font-size:0.84rem;color:var(--astryx-text-muted);margin-top:0.35rem;">${savedNote ? 'Saved family greeting ready on this device!' : 'Record a parent, grandparent, or sibling greeting for this world.'}</div>`;
    let recorder = null;
    let chunks = [];
    vnBox.querySelector('#btn-vn-rec').addEventListener('click', async () => {
      const recBtn = vnBox.querySelector('#btn-vn-rec');
      const st = vnBox.querySelector('#vn-status');
      if (recorder && recorder.state === 'recording') {
        recorder.stop();
        return;
      }
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        st.textContent = 'Microphone recording requires HTTPS or localhost.';
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = [];
        recorder = new MediaRecorder(stream);
        recorder.ondataavailable = (ev) => { if (ev.data.size) chunks.push(ev.data); };
        recorder.onstop = () => {
          stream.getTracks().forEach((t) => t.stop());
          const blob = new Blob(chunks, { type: 'audio/webm' });
          const reader = new FileReader();
          reader.onloadend = () => {
            try { localStorage.setItem(vnKey, reader.result); } catch {}
            vnBox.querySelector('#btn-vn-play').style.display = 'inline-flex';
            recBtn.textContent = '🎙️ Re-Record Note';
            st.textContent = '⭐ Family voice note saved locally on this device!';
            showToast('🎙️ Family voice note saved!');
          };
          reader.readAsDataURL(blob);
        };
        recorder.start();
        recBtn.textContent = '⏹ Stop Recording';
        st.textContent = 'Recording… speak warmly, then tap Stop (auto-stops at 15s).';
        window.setTimeout(() => { if (recorder && recorder.state === 'recording') recorder.stop(); }, 15000);
      } catch {
        st.textContent = 'Microphone permission was declined.';
      }
    });
    vnBox.querySelector('#btn-vn-play').addEventListener('click', () => {
      const dataUrl = localStorage.getItem(vnKey);
      if (!dataUrl) return;
      stopSpeech();
      const a = new Audio(dataUrl);
      activeVoiceAudio = a;
      a.play().catch(() => {});
    });
    container.appendChild(vnBox);

    // Special interactive calm breathing orb for Calm Bedtime & Seasons
    if (pack.id === 'calm-bedtime-seasons') {
      const calmBox = document.createElement('div');
      calmBox.className = 'story-card';
      calmBox.style.textAlign = 'center';
      const orb = document.createElement('div');
      orb.className = 'breath-orb';
      const cue = document.createElement('p');
      cue.style.fontWeight = '800';
      cue.textContent = 'Tap to begin gentle 4-second ocean/season breathing';
      const bBtn = document.createElement('button');
      bBtn.type = 'button';
      bBtn.className = 'btn-soft';
      bBtn.textContent = state.breathActive ? '🌙 Pause Breathing' : '🌙 Start Calm Breathing';
      bBtn.addEventListener('click', () => {
        if (state.breathTimer) {
          window.clearInterval(state.breathTimer);
          state.breathTimer = null;
          state.breathActive = false;
          cue.textContent = 'Breathing paused — sweet dreams!';
          bBtn.textContent = '🌙 Start Calm Breathing';
          return;
        }
        state.breathActive = true;
        bBtn.textContent = '🌙 Pause Breathing';
        let inhale = true;
        const step = () => {
          orb.style.transform = inhale ? 'scale(1.38)' : 'scale(0.86)';
          cue.textContent = inhale ? 'Breathe in slowly... (1, 2, 3, 4)' : 'Breathe out softly... (1, 2, 3, 4)';
          playTone(inhale ? 3 : 1, 0.6, 'marimba');
          speak('', inhale ? 'breathe_in' : 'breathe_out');
          inhale = !inhale;
        };
        step();
        state.breathTimer = window.setInterval(step, 4000);
      });
      calmBox.append(orb, cue, bBtn);
      container.append(card, calmBox);
      return;
    }

    // Special playable sound pads for World Rhythms
    if (pack.id === 'world-rhythms') {
      const padBox = document.createElement('div');
      padBox.className = 'story-card';
      padBox.innerHTML = '<h4 style="margin:0 0 0.5rem;">🥁 Playable World Instrument Pads</h4>';
      const pads = document.createElement('div');
      pads.className = 'pill-row';
      [
        { label: '🥁 Djembe Bass', freq: 138.0, type: 'drum' },
        { label: '🪘 Taiko Pulse', freq: 175.0, type: 'drum' },
        { label: '🎋 Andean Panpipe', freq: 440.0, type: 'marimba' },
        { label: '🎻 Celtic Harp', freq: 523.25, type: 'bell' },
        { label: '🎺 Chicago Brass', freq: 329.63, type: 'marimba' },
        { label: '🏝️ Steelpan Bell', freq: 659.25, type: 'bell' },
      ].forEach((inst) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn-soft';
        b.textContent = inst.label;
        b.addEventListener('click', () => playTone(inst.freq, 0.42, inst.type));
        pads.appendChild(b);
      });
      padBox.appendChild(pads);
      container.append(card, padBox);
      return;
    }

    container.appendChild(card);
  }

  function renderPrintTab(container, pack) {
    const topBar = document.createElement('div');
    topBar.className = 'pill-row no-print';
    const printBtn = document.createElement('button');
    printBtn.type = 'button';
    printBtn.className = 'btn-primary';
    printBtn.textContent = '🖨️ Print / Save PDF';
    printBtn.addEventListener('click', () => window.print());
    topBar.appendChild(printBtn);

    const sheet = document.createElement('div');
    sheet.className = 'print-sheet';
    sheet.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #2d5a3d;padding-bottom:0.5rem;margin-bottom:0.75rem;">
        <div>
          <h2 style="margin:0;font-family:Georgia,serif;color:#2d5a3d;">${pack.emoji} ${pack.printable.title}</h2>
          <div style="font-size:0.88rem;color:#526058;">Explorer Crew: <strong>${personal('{CREW}')}</strong> • Date: ___________________</div>
        </div>
        <div style="font-size:0.8rem;font-weight:700;color:#2d5a3d;">Zero-Egress Field Kit</div>
      </div>
      <p style="margin:0 0 0.65rem;font-size:0.95rem;">${personal(pack.printable.instructions)}</p>
      <div class="bingo-grid">
        ${pack.printable.tiles.map((tile) => `<div class="bingo-cell"><span style="font-size:1.55rem;">${tile.icon}</span><span>${tile.label}</span></div>`).join('')}
      </div>
      <div style="margin-top:1rem;padding:0.75rem;border:1.5px solid #d9d1c2;border-radius:10px;">
        <strong>✏️ Field Observation &amp; Wonder Sketch Box:</strong>
        <p style="margin:0.35rem 0 2.5rem;font-size:0.88rem;color:#526058;">${personal(pack.printable.prompt)}</p>
      </div>
    `;
    container.append(topBar, sheet);
  }

  function renderWorkspace() {
    const pack = getPacks().find((p) => p.id === state.activePackId);
    if (!pack) {
      renderLauncher();
      return;
    }
    document.body.dataset.calmNight = String(pack.id === 'calm-bedtime-seasons');
    document.body.dataset.inPack = 'true';
    document.getElementById('launcher-view').classList.add('hidden');
    const ws = document.getElementById('workspace-view');
    ws.classList.remove('hidden');

    document.getElementById('ws-title').textContent = `${pack.emoji} ${pack.title}`;
    document.getElementById('ws-subtitle').textContent = `${pack.ageRange} • ${pack.summary}`;

    const turnBadge = document.getElementById('coop-turn-badge');
    if (turnBadge) {
      if (state.playMode === 'coop') {
        turnBadge.classList.remove('hidden');
        turnBadge.textContent = `🌟 Next Turn: ${state.coopTurnIndex === 0 ? state.p1 : state.p2}`;
      } else {
        turnBadge.classList.add('hidden');
      }
    }

    const modeTabs = document.getElementById('ws-mode-tabs');
    modeTabs.textContent = '';
    [
      { id: 'ispy', label: '🔍 Seek & Count (I Spy)' },
      { id: 'powers', label: '⚡ Powers & Passport' },
      { id: 'story', label: '📖 Story & Audio' },
      { id: 'print', label: `🖨️ ${pack.printable.shortTitle}` },
    ].forEach((tab) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.dataset.wsTab = tab.id;
      b.setAttribute('aria-selected', String(state.activeTab === tab.id));
      b.setAttribute('aria-pressed', String(state.activeTab === tab.id));
      b.textContent = tab.label;
      b.addEventListener('click', () => {
        stopSpeech();
        state.activeTab = tab.id;
        syncUrlState(false);
        playTone(3);
        renderWorkspace();
      });
      modeTabs.appendChild(b);
    });

    const panel = document.getElementById('ws-panel');
    panel.textContent = '';
    if (pack.id === 'cosmic-explorers') {
      const gameBanner = document.createElement('div');
      gameBanner.className = 'ispy-prompt-bar no-print';
      gameBanner.style.background = 'var(--astryx-accent-soft)';
      gameBanner.style.borderColor = 'var(--astryx-accent)';
      gameBanner.innerHTML = `
        <div>
          <strong style="color:var(--astryx-accent);">🎮 Full Playable 2P Co-Op Platformer Ready!</strong>
          <div style="font-size:0.86rem;color:var(--astryx-text-muted);">Jump, glide, unlock Rover &amp; Space Power Discs, and rescue probes across Mars &amp; Saturn at 60Hz/120Hz!</div>
        </div>
        <a href="./cosmic-game/?p1=${encodeURIComponent(state.p1)}&p2=${encodeURIComponent(state.p2)}" class="btn-accent" style="display:inline-flex;align-items:center;min-height:44px;padding:0.45rem 0.95rem;border-radius:999px;text-decoration:none;font-weight:800;">🚀 Launch Cosmic Quest Game →</a>
      `;
      panel.appendChild(gameBanner);
    }
    if (state.activeTab === 'ispy') renderISpyTab(panel, pack);
    else if (state.activeTab === 'powers') renderPowersTab(panel, pack);
    else if (state.activeTab === 'story') renderStoryTab(panel, pack);
    else renderPrintTab(panel, pack);
  }

  function wireGlobalControls() {
    const p1Input = document.getElementById('input-p1');
    const p2Input = document.getElementById('input-p2');
    p1Input.value = state.p1;
    p2Input.value = state.p2;
    p1Input.addEventListener('input', () => {
      state.p1 = p1Input.value.trim() || 'Explorer 1';
      saveState();
      if (state.activePackId) renderWorkspace();
    });
    p2Input.addEventListener('input', () => {
      state.p2 = p2Input.value.trim() || 'Explorer 2';
      saveState();
      if (state.activePackId) renderWorkspace();
    });

    document.querySelectorAll('[data-play-mode-btn]').forEach((btn) => {
      const sync = () => {
        document.body.dataset.playMode = state.playMode;
        document.querySelectorAll('[data-play-mode-btn]').forEach((b) => {
          b.setAttribute('aria-pressed', String(b.dataset.playModeBtn === state.playMode));
        });
      };
      btn.addEventListener('click', () => {
        state.playMode = btn.dataset.playModeBtn;
        sync();
        playTone(4);
        if (state.activePackId) renderWorkspace();
      });
      sync();
    });

    const soundBtn = document.getElementById('btn-sound-toggle');
    if (soundBtn) {
      const syncSound = () => {
        soundBtn.setAttribute('aria-pressed', String(state.soundEnabled));
        soundBtn.textContent = state.soundEnabled ? '🔊 Sound On' : '🔇 Quiet Mode';
      };
      soundBtn.addEventListener('click', () => {
        state.soundEnabled = !state.soundEnabled;
        if (!state.soundEnabled) stopSpeech();
        else playTone(4);
        saveState();
        syncSound();
      });
      syncSound();
    }

    const langBtn = document.getElementById('btn-lang-toggle');
    if (langBtn) {
      const ORDER = ['en', 'es', 'zh', 'pt'];
      const LABELS = { en: '🌐 EN', es: '🌐 ES', zh: '🌐 中文', pt: '🌐 PT' };
      const TOASTS = {
        en: '🌐 Language: English',
        es: '🌐 Modo Bilingüe: Español activado',
        zh: '🌐 双语模式：中文 (Mandarin) 已开启',
        pt: '🌐 Modo Bilíngue: Português ativado',
      };
      if (!ORDER.includes(state.lang)) state.lang = 'en';
      const syncLang = () => {
        langBtn.textContent = LABELS[state.lang] || '🌐 EN';
        langBtn.setAttribute('aria-pressed', String(state.lang !== 'en'));
      };
      langBtn.addEventListener('click', () => {
        const idx = ORDER.indexOf(state.lang);
        state.lang = ORDER[(idx + 1) % ORDER.length];
        try { window.localStorage.setItem('sovereign_lang_v1', state.lang); } catch {}
        syncLang();
        playTone(5);
        try { new Audio(`./audio/arcade/lang_${state.lang}.mp3`).play().catch(() => {}); } catch {}
        showToast(TOASTS[state.lang]);
        if (state.activePackId) renderWorkspace();
        else renderLauncher();
      });
      syncLang();
    }

    // Unlock Web Audio reliably on iOS Safari / Android Chrome first pointer gesture
    window.addEventListener('pointerdown', () => {
      if (state.soundEnabled) ensureAudioReady();
    }, { once: true, passive: true });

    if ('speechSynthesis' in window) {
      pickWarmVoice();
      window.speechSynthesis.onvoiceschanged = pickWarmVoice;
    }

    document.getElementById('btn-morning-exercise')?.addEventListener('click', () => {
      const pack = getPacks().find((p) => p.id === state.activePackId);
      const dlg = document.getElementById('morning-exercise-dialog');
      if (!pack || !dlg) return;
      const sc = pack.scenes[state.sceneIndex] || pack.scenes[0];
      document.getElementById('me-title').textContent = `🏫 Morning Exercise: ${pack.emoji} ${pack.title}`;
      const img = document.getElementById('me-img');
      img.src = sc.image || `./art/${sc.id}.webp`;
      img.alt = sc.title;
      const qs = [
        { k: '1. Observe Closely', q: `What details, textures, or living patterns do you notice first in ${sc.title}?` },
        { k: '2. Socratic Wonder', q: pack.challenge ? pack.challenge.question : `How do the characters or tools here help their community?` },
        { k: '3. Real-World Bridge', q: `Where could we look for something like ${pack.powers[0]?.name || pack.title} in our own neighborhood or classroom today?` },
      ];
      const qBox = document.getElementById('me-questions');
      qBox.innerHTML = qs.map((item) => `<div style="padding:0.85rem;border-radius:14px;background:var(--astryx-surface);border:1.5px solid var(--astryx-border);"><strong style="color:var(--astryx-brand);display:block;margin-bottom:0.25rem;">${item.k}</strong><span>${item.q}</span></div>`).join('');
      if (!dlg.open) dlg.showModal();
    });
    document.getElementById('btn-close-me')?.addEventListener('click', () => {
      const dlg = document.getElementById('morning-exercise-dialog');
      if (dlg && dlg.open) dlg.close();
    });

    document.getElementById('btn-share-pack')?.addEventListener('click', () => {
      syncUrlState(false);
      const link = window.location.href;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link).then(() => {
          playTone(5);
          showToast('🔗 Direct link to this Theme Pack copied!');
        }).catch(() => {
          showToast('🔗 Link ready in your address bar!');
        });
      } else {
        showToast('🔗 Link ready in your address bar!');
      }
    });

    document.getElementById('btn-next-pack')?.addEventListener('click', () => {
      const packs = getPacks();
      const idx = packs.findIndex((p) => p.id === state.activePackId);
      const next = packs[(idx + 1) % packs.length];
      if (next) openPack(next.id, state.activeTab, true);
    });

    document.getElementById('btn-back-launcher').addEventListener('click', () => {
      stopSpeech();
      state.activePackId = null;
      syncUrlState(true);
      playTone(2);
      renderLauncher();
    });

    // Browser / Android Back button navigation
    window.addEventListener('popstate', () => {
      stopSpeech();
      const params = new URLSearchParams(window.location.search);
      const pid = params.get('pack');
      const tab = params.get('tab') || 'ispy';
      if (pid) {
        openPack(pid, tab, false);
      } else {
        state.activePackId = null;
        renderLauncher();
      }
    });

    // Keyboard shortcuts: Escape returns to launcher; ArrowLeft/ArrowRight navigates scenes or chapters
    window.addEventListener('keydown', (ev) => {
      if (ev.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(ev.target.tagName)) return;
      if (ev.key === 'Escape' && state.activePackId) {
        ev.preventDefault();
        document.getElementById('btn-back-launcher')?.click();
      } else if (state.activePackId && state.activeTab === 'story' && (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft')) {
        const pack = getPacks().find((p) => p.id === state.activePackId);
        if (!pack) return;
        ev.preventDefault();
        const delta = ev.key === 'ArrowRight' ? 1 : -1;
        state.chapterIndex = (state.chapterIndex + delta + pack.story.chapters.length) % pack.story.chapters.length;
        renderWorkspace();
      }
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    loadState();
    wireGlobalControls();
    if (state.activePackId) renderWorkspace();
    else renderLauncher();
    if (window.location.pathname.startsWith('/packs/')) {
      fetch('/api/custom-packs').then((r) => r.ok ? r.json() : null).then((d) => {
        if (d && Array.isArray(d.packs) && d.packs.length) {
          hubCustomPacks = d.packs;
          if (!state.activePackId) renderLauncher();
        }
      }).catch(() => {});
    }
  });
})();
