// Sounds are generated in the browser, so there are no audio files to load or license.
(() => {
  let ctx, out;
  let muted = localStorage.getItem("muted") === "true";

  function start() {
    if (!ctx) {
      ctx = new AudioContext();
      out = ctx.createGain();
      out.gain.value = 0.5;
      out.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume();
  }

  function envelope(volume, at, length) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(volume, at + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    g.connect(out);
    return g;
  }

  function tone(from, to, length, volume, delay = 0, type = "sine") {
    const at = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(from, at);
    o.frequency.exponentialRampToValueAtTime(to, at + length);
    o.connect(envelope(volume, at, length));
    o.start(at);
    o.stop(at + length + 0.02);
  }

  function noise(filterType, freq, length, volume, delay = 0) {
    const at = ctx.currentTime + delay;
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    const src = ctx.createBufferSource();
    const f = ctx.createBiquadFilter();
    src.buffer = buffer;
    f.type = filterType;
    f.frequency.value = freq;
    src.connect(f).connect(envelope(volume, at, length));
    src.start(at);
  }

  const sounds = {
    tap() { noise("bandpass", 1900, 0.03, 0.5); tone(340, 190, 0.07, 0.35, 0, "triangle"); },
    pick() { noise("bandpass", 1500, 0.03, 0.4); tone(300, 210, 0.07, 0.3, 0, "triangle"); tone(520, 880, 0.13, 0.22, 0.05); },
    putBack() { tone(640, 330, 0.12, 0.2); noise("lowpass", 500, 0.06, 0.6, 0.1); tone(170, 95, 0.1, 0.4, 0.1, "triangle"); },
    boing() { tone(170, 460, 0.13, 0.4); tone(460, 230, 0.2, 0.3, 0.12); tone(250, 330, 0.12, 0.12, 0.3); },
    bell() { tone(2093, 2090, 1.5, 0.22); tone(5777, 5770, 0.7, 0.07); tone(11300, 11290, 0.25, 0.03); },
    lamp() { noise("highpass", 2600, 0.018, 0.5); noise("bandpass", 1300, 0.03, 0.6, 0.07); },
    swish() { noise("bandpass", 900, 0.22, 0.25); noise("bandpass", 1500, 0.16, 0.14, 0.07); },
    pour() { tone(150, 520, 0.3, 0.3); noise("lowpass", 900, 0.32, 0.25); tone(520, 700, 0.14, 0.14, 0.24); },
    beep() { tone(1319, 1319, 0.09, 0.14, 0, "triangle"); tone(1760, 1760, 0.12, 0.14, 0.09, "triangle"); },
    clunk() { noise("lowpass", 420, 0.13, 1); tone(150, 55, 0.2, 0.7, 0, "triangle"); noise("lowpass", 700, 0.07, 0.5, 0.15); tone(210, 110, 0.09, 0.3, 0.15, "triangle"); noise("lowpass", 800, 0.04, 0.25, 0.26); },
  };

  window.Sound = {
    get muted() { return muted; },
    toggle() {
      muted = !muted;
      localStorage.setItem("muted", muted);
      if (!muted) this.play("tap");
      return muted;
    },
    play(name) {
      if (muted) return;
      start();
      sounds[name]();
    },
  };
})();
