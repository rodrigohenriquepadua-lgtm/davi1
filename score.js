// EPISÓDIO 01: O chamado de Davi.
// A partitura controla os mesmos tempos da imagem, da música e da narração.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = false;
  const clock = makeClock({ bpm: 96, offset: 0 });
  const { T, BEAT } = clock;
  const DURATION = 28;

  const S = {
    amanhecer: [0, 5],
    pastoreio: [0, 9],
    chamado: [9, 13],
    encontro: [13, 18],
    caminhada: [18, 25],
    fim: [25, DURATION],
  };

  const { chords, chordAt } = makeChords(clock, {
    G: { notes: ['G3', 'B3', 'D4'], bass: 'G2' },
    D: { notes: ['A3', 'D4', 'F#4'], bass: 'D2' },
    Em: { notes: ['G3', 'B3', 'E4'], bass: 'E2' },
    C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, [
    [0, 0, 4, 'G'], [1, 0, 4, 'D'], [2, 0, 4, 'Em'], [3, 0, 4, 'C'],
    [4, 0, 4, 'G'], [5, 0, 4, 'D'], [6, 0, 4, 'Em'], [7, 0, 4, 'C'],
    [8, 0, 4, 'G'], [9, 0, 4, 'D'], [10, 0, 4, 'C'],
  ]);

  const david = {
    startX: 0.34,
    endX: 0.48,
    play: 999,
    notes: [],
  };

  const ev = {
    sun: 0,
    walk: 18,
    arrive: 25,
    call: 9.2,
    turn: 11.2,
    chord: 25.0,
    peace: 25.0,
    title: 25.0,
    end: DURATION,
  };
  const markers = { call: ev.call, turn: ev.turn, arrive: ev.arrive, title: ev.title, end: ev.end };

  const vo = [
    { at: 0.7, text: 'Na terra de Belém, o jovem Davi cuidava das ovelhas de seu pai.', voice: 'pt-br', who: 'narrador' },
    { at: 6.0, text: 'Enquanto o rebanho pastava, Davi vigiava atentamente cada animal.', voice: 'pt-br', who: 'narrador' },
    { at: 10.0, text: 'Então, uma voz conhecida chamou por ele: Davi! Davi!', voice: 'pt-br', who: 'narrador' },
    { at: 14.0, text: 'Era seu pai, Jessé, que precisava falar com ele.', voice: 'pt-br', who: 'narrador' },
    { at: 18.5, text: 'Davi respondeu ao chamado e começou a voltar para casa.', voice: 'pt-br', who: 'narrador' },
    { at: 25.2, text: 'Ele ainda não sabia o que o esperava. Uma grande missão estava prestes a começar.', voice: 'pt-br', who: 'narrador' },
  ];

  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, S, m, chords, chordAt, harp: [], david, ev, markers, vo };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
