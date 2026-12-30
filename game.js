
(() => {
  const story = window.STORY_DATA;
  const assets = window.IMAGE_ASSETS;

  const imgClosed = document.getElementById('img-closed');
  const imgOpen = document.getElementById('img-open');
  const titleScreen = document.getElementById('title-screen');
  const startBtn = document.getElementById('start-btn');
  const dialogueWrap = document.getElementById('dialogue-wrap');
  const chapterLabel = document.getElementById('chapter-label');
  const locationLabel = document.getElementById('location-label');
  const speakerName = document.getElementById('speaker-name');
  const speakerRole = document.getElementById('speaker-role');
  const dialogueText = document.getElementById('dialogue-text');
  const continueHint = document.getElementById('continue-hint');
  const choicesWrap = document.getElementById('choices-wrap');
  const talkingDot = document.getElementById('talking-dot');
  const endingScreen = document.getElementById('ending-screen');
  const endingCode = document.getElementById('ending-code');
  const endingTitle = document.getElementById('ending-title');
  const endingDesc = document.getElementById('ending-desc');
  const replayBtn = document.getElementById('replay-btn');
  const restartBtn = document.getElementById('restart-btn');
  const muteBtn = document.getElementById('mute-btn');
  const backBtn = document.getElementById('back-btn');

  let state = { trust: 0, control: 0, force: 0, diplomacy: 0 };
  let historyStack = [];
  let currentNodeId = null;
  let typingTimer = null;
  let mouthTimer = null;
  let isTyping = false;
  let fullText = '';
  let charIndex = 0;
  let audioCtx = null;
  let masterGain = null;
  let muted = false;
  let currentVoiceAudio = null;

  function initAmbientAudio() {
    if (audioCtx) {
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return;
    }
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioCtx = new AudioContext();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = muted ? 0 : 0.22;
    masterGain.connect(audioCtx.destination);

    // Subtle noir rain (filtered white noise)
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) output[i] = Math.random() * 2 - 1;
    const rain = audioCtx.createBufferSource();
    rain.buffer = noiseBuffer;
    rain.loop = true;
    const rainFilter = audioCtx.createBiquadFilter();
    rainFilter.type = 'bandpass';
    rainFilter.frequency.value = 1100;
    rainFilter.Q.value = 0.65;
    const rainGain = audioCtx.createGain();
    rainGain.gain.value = 0.16;
    rain.connect(rainFilter);
    rainFilter.connect(rainGain);
    rainGain.connect(masterGain);
    rain.start();

    // Deep luxury cold-night drone pad
    [55, 82.41, 130.81].forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      osc.type = idx === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      const filter = audioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = idx === 0 ? 140 : 280;
      const g = audioCtx.createGain();
      g.gain.value = idx === 0 ? 0.14 : 0.04;
      osc.connect(filter);
      filter.connect(g);
      g.connect(masterGain);
      osc.start();
    });
  }

  function playSoftTick() {
    if (!audioCtx || muted) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.value = 180 + Math.random() * 35;
    g.gain.setValueAtTime(0.015, now);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.03);
    osc.connect(g);
    g.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.032);
  }

  function setFrame(closedKey, openKey) {
    const cSrc = assets[closedKey] || closedKey;
    const oSrc = assets[openKey] || openKey || cSrc;
    if (imgClosed.getAttribute('src') !== cSrc) imgClosed.src = cSrc;
    if (imgOpen.getAttribute('src') !== oSrc) imgOpen.src = oSrc;
    imgClosed.classList.add('active');
    imgOpen.classList.remove('active');
  }

  function startMouthAnim(hasDistinctOpen) {
    stopMouthAnim();
    if (!hasDistinctOpen) return;
    let isOpen = false;
    talkingDot.classList.add('active');
    mouthTimer = setInterval(() => {
      isOpen = !isOpen;
      if (isOpen) {
        imgOpen.classList.add('active');
        imgClosed.classList.remove('active');
      } else {
        imgClosed.classList.add('active');
        imgOpen.classList.remove('active');
      }
    }, 155);
  }

  function stopMouthAnim() {
    if (mouthTimer) { clearInterval(mouthTimer); mouthTimer = null; }
    imgClosed.classList.add('active');
    imgOpen.classList.remove('active');
    talkingDot.classList.remove('active');
  }

  function stopVoice() {
    if (currentVoiceAudio) {
      currentVoiceAudio.pause();
      currentVoiceAudio = null;
    }
  }

  function showNode(nodeId, pushHistory = true) {
    const node = story.nodes[nodeId];
    if (!node) return;
    if (pushHistory && currentNodeId && currentNodeId !== nodeId) {
      historyStack.push(currentNodeId);
    }
    currentNodeId = nodeId;
    endingScreen.classList.remove('visible');
    choicesWrap.innerHTML = '';
    clearInterval(typingTimer);
    stopMouthAnim();
    stopVoice();

    chapterLabel.textContent = node.chapter || '';
    locationLabel.textContent = node.location || '';
    speakerName.textContent = node.speaker || '';
    speakerRole.textContent = node.role ? `• ${node.role}` : '';

    setFrame(node.closed, node.open);
    const hasDistinctOpen = node.closed !== node.open;

    fullText = node.text || '';
    charIndex = 0;
    dialogueText.textContent = '';
    continueHint.textContent = '';
    isTyping = true;

    startMouthAnim(hasDistinctOpen);

    typingTimer = setInterval(() => {
      charIndex++;
      dialogueText.textContent = fullText.slice(0, charIndex);
      if (charIndex % 4 === 0) playSoftTick();
      if (charIndex >= fullText.length) {
        finishTyping(node);
      }
    }, 28);
  }

  function finishTyping(node) {
    clearInterval(typingTimer);
    isTyping = false;
    dialogueText.textContent = fullText;
    stopMouthAnim();

    if (node.choices && node.choices.length > 0) {
      continueHint.textContent = 'Seçim yapın';
      node.choices.forEach(ch => {
        const btn = document.createElement('button');
        btn.className = 'choice-btn';
        btn.innerHTML = `<span>${ch.label}</span><span class="choice-hint">${ch.hint || ''}</span>`;
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          if (ch.effects) {
            Object.entries(ch.effects).forEach(([k, v]) => { state[k] = (state[k] || 0) + v; });
          }
          showNode(ch.target);
        });
        choicesWrap.appendChild(btn);
      });
    } else if (node.ending) {
      continueHint.textContent = 'Sonu gör ▸';
    } else {
      continueHint.textContent = 'Devam et ▸';
    }
  }

  function advance() {
    if (!currentNodeId) return;
    const node = story.nodes[currentNodeId];
    if (isTyping) {
      finishTyping(node);
      return;
    }
    if (node.choices && node.choices.length > 0) return;
    if (node.ending) {
      endingCode.textContent = node.ending.code;
      endingTitle.textContent = node.ending.title;
      endingDesc.textContent = node.ending.desc;
      endingScreen.classList.add('visible');
      return;
    }
    if (node.next) showNode(node.next);
  }

  function resetGame() {
    state = { trust: 0, control: 0, force: 0, diplomacy: 0 };
    historyStack = [];
    currentNodeId = null;
    endingScreen.classList.remove('visible');
    dialogueWrap.classList.remove('hidden');
    showNode('s1_intro', false);
  }

  startBtn.addEventListener('click', () => {
    initAmbientAudio();
    titleScreen.classList.add('hidden');
    resetGame();
  });
  dialogueWrap.addEventListener('click', advance);
  replayBtn.addEventListener('click', resetGame);
  restartBtn.addEventListener('click', (e) => { e.stopPropagation(); resetGame(); });
  backBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (historyStack.length > 0) showNode(historyStack.pop(), false);
  });
  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    muted = !muted;
    muteBtn.textContent = muted ? 'Ses: Kapalı' : 'Ses: Açık';
    if (masterGain && audioCtx) masterGain.gain.setTargetAtTime(muted ? 0 : 0.22, audioCtx.currentTime, 0.15);
  });
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' || e.code === 'Enter') {
      if (!titleScreen.classList.contains('hidden')) return;
      if (endingScreen.classList.contains('visible')) return;
      e.preventDefault();
      advance();
    }
  });

  // Subtle rain particle canvas
  const canvas = document.getElementById('rain-canvas');
  const ctx = canvas.getContext('2d');
  let drops = [];
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    drops = Array.from({ length: 90 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      len: 12 + Math.random() * 18,
      speed: 7 + Math.random() * 6,
      alpha: 0.08 + Math.random() * 0.22
    }));
  }
  function drawRain() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.lineWidth = 1;
    for (const d of drops) {
      ctx.strokeStyle = `rgba(195,215,240,${d.alpha})`;
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 1.5, d.y + d.len);
      ctx.stroke();
      d.y += d.speed;
      d.x -= 0.7;
      if (d.y > canvas.height) { d.y = -20; d.x = Math.random() * canvas.width; }
    }
    requestAnimationFrame(drawRain);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();
  drawRain();

  // Set initial title backdrop
  setFrame('car_closed', 'car_closed');
})();
