// EPISÓDIO 01: O chamado de Davi.
// A engine compartilhada permanece intacta. Este arquivo contém apenas a narrativa visual.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio, Subs = globalThis.Subs;
  const CAST = globalThis.CAST;
  const SCENES = globalThis.SCENES;
  const { clamp, lerp, ease } = U;
  const { ev, david: DV } = S;
  const W = G.W, H = G.H;
  const K = Math.min(W, H) / 1080;
  const GROUND = Math.round((H * 800) / 1080);
  const INK = G.C.ink;
  const SCALE = 1.12;
  let SUBS = [];

  function davidX(t) {
    const k = clamp((t - ev.walk) / (ev.arrive - ev.walk));
    return lerp(W * DV.startX, W * DV.endX, ease.inOutCubic(k));
  }

  function sheep(ctx, t) {
    const positions = [
      [0.20, 0.00, 0.82, '#F4F0E7'],
      [0.73, 0.04, 0.76, '#D9D2C5'],
      [0.58, 0.10, 0.92, '#F8F5EE'],
      [0.31, 0.12, 0.66, '#B89572'],
    ];
    positions.forEach(([fx, dy, sc, fur], i) => {
      const bob = t < ev.call ? Math.sin(t * 1.8 + i) * 2 : 0;
      CAST.sheep(ctx, {
        x: W * fx, y: GROUND + (95 + dy * 100) * K + bob,
        scale: sc * K, flip: i % 2 ? -1 : 1, fur,
        faceColor: '#514238', resting: t > ev.arrive,
        blink: (t + i * 0.7) % 4.2 > 4.0,
      });
    });
  }

  function drawStaff(ctx, x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#70451F';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -190);
    ctx.quadraticCurveTo(8, -90, 0, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, -190);
    ctx.quadraticCurveTo(34, -210, 40, -176);
    ctx.stroke();
    ctx.restore();
  }

  function drawDavid(ctx, t) {
    const walking = t >= ev.walk && t < ev.arrive;
    const phase = walking ? Math.PI * S.clock.beatPos(t) : null;
    const x = davidX(t);
    CAST.stickman(ctx, {
      x, y: GROUND + 175 * K, scale: K * SCALE,
      outfit: 'tunic', shirtColor: '#E8D7B5', accentColor: '#A14D32',
      hairStyle: 'shepherd', hairColor: '#4E2F1B', expr: t > ev.call ? 'surprised' : 'peaceful',
      walkPhase: phase, bob: walking ? 8 * Math.abs(Math.sin(phase)) : 0,
      leftArm: { elbow: [-28, 34], hand: [-20, 76] },
      rightArm: { elbow: [24, 36], hand: [18, 72] },
      drawFront: (c, p) => drawStaff(c, 40, p.shY + 150, 0.82),
    });
  }

  function drawJesse(ctx, t) {
    if (t < ev.call - 0.6) return;
    const enter = ease.outCubic(clamp((t - ev.call + 0.6) / 2.8));
    const x = lerp(W * 1.18, W * 0.76, enter);
    const walking = t < ev.turn + 1.0;
    CAST.stickman(ctx, {
      x, y: GROUND + 175 * K, scale: K * 1.18,
      outfit: 'tunic', shirtColor: '#B8A18A', accentColor: '#6D4937',
      hairStyle: 'grandpa', hairColor: '#6C6258', expr: t < ev.turn ? 'happy' : 'peaceful',
      walkPhase: walking ? Math.sin(t * 2.4) * 0.7 : null,
      leftArm: { elbow: [-30, 26], hand: [-44, 58] },
      rightArm: t < ev.turn ? { elbow: [40, -5], hand: [78, -48] } : { elbow: [22, 35], hand: [18, 70] },
    });
  }

  function callAccent(ctx, t) {
    if (t < ev.call || t > ev.call + 2.6) return;
    const p = 1 - (t - ev.call) / 2.6;
    G.text(ctx, 'DAVI!', W * 0.77, H * 0.42, {
      size: 76 * K, fam: 'Bungee', weight: 400, color: '#FFF8E7',
      align: 'center', alpha: p, stroke: INK, strokeW: 5 * K,
    });
  }

  function title(ctx, t) {
    if (t < ev.title) return;
    const a = ease.outCubic(clamp((t - ev.title) / 0.8));
    G.text(ctx, 'O CHAMADO DE DAVI', W / 2, S.SAFE.y + 180 * K, {
      size: 66 * K, fam: 'Bungee', weight: 400, color: '#FFF7DF',
      align: 'center', alpha: a, stroke: INK, strokeW: 5 * K,
    });
    G.text(ctx, 'EPISÓDIO 01', W / 2, S.SAFE.y + 250 * K, {
      size: 34 * K, fam: 'Inter', weight: 700, color: '#FFF7DF', align: 'center', alpha: a,
    });
  }

  Studio.film({
    async init() {
      const VO = await Studio.loadJSON('out/voice.json');
      SUBS = Subs.fromVoice(VO, { maxWords: 6 });
    },
    draw(ctx, t) {
      if (t < 0.15) return;
      const daylight = ease.inOutQuad(clamp((t - 0.4) / 3.0));
      const sunRise = ease.outQuad(clamp(t / 4.0));
      SCENES.camp(ctx, t, { W, H, groundY: GROUND, daylight, sunRise, foreground: true });
      sheep(ctx, t);
      drawDavid(ctx, t);
      drawJesse(ctx, t);
      callAccent(ctx, t);
      title(ctx, t);
      Subs.draw(ctx, t, SUBS, { style: 'box', size: 46 });
    },
    fadeOut: 0.7,
    post: { paper: 0.3, vignette: 0.22, grain: 0.04 },
  });
})();
