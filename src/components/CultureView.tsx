import { Pause, Play, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const DECLARATIONS = [
  'Awaken. Come Forth. Step Out. Be Seen.',
  'You were made to stand out.',
  'Phaneros says Go!',
  'The invisible has become increasingly inevitable.',
  'Courage to be different. Power to be seen.',
  'The Unimaginable. The Unthinkable. The Impossible Done!',
];

const SONIC_STUDIES = [
  {
    id: 'signal-pulse',
    title: 'Study 01 — Green Signal Pulse',
    tempo: '96 BPM · Lagos Night Studio',
    freq: 146.83,
    harmony: 220,
  },
  {
    id: 'order-drone',
    title: 'Study 02 — The Order Monolith',
    tempo: '74 BPM · Architectural Ambient',
    freq: 110,
    harmony: 164.81,
  },
  {
    id: 'step-out',
    title: 'Study 03 — Step Out Cadence',
    tempo: '108 BPM · Runway Movement',
    freq: 196,
    harmony: 293.66,
  },
];

export function CultureView() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscNodesRef = useRef<OscillatorNode[]>([]);

  const stopAudio = () => {
    oscNodesRef.current.forEach((osc) => {
      try {
        osc.stop();
        osc.disconnect();
      } catch {
        // already stopped
      }
    });
    oscNodesRef.current = [];
    setPlayingId(null);
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const toggleTrack = (study: (typeof SONIC_STUDIES)[number]) => {
    if (playingId === study.id) {
      stopAudio();
      return;
    }
    stopAudio();

    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new Ctx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.06, ctx.currentTime);
      masterGain.connect(ctx.destination);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(study.freq, ctx.currentTime);

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(study.harmony, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(420, ctx.currentTime);

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(masterGain);

      osc1.start();
      osc2.start();
      oscNodesRef.current = [osc1, osc2];
      setPlayingId(study.id);
    } catch {
      setPlayingId(study.id);
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16">
      <div className="border-b border-white/10 pb-8 space-y-3">
        <p className="text-xs uppercase tracking-[0.18em] text-[#A37F3F]">
          Expression, Sound &amp; Movement
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          PHANEROS CULTURE
        </h1>
        <p className="max-w-2xl text-sm text-white/75">
          Declarations, visual studies, sonic atmosphere, and creative direction shaping the Phaneros universe.
        </p>
      </div>

      {/* Brand Declarations Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {DECLARATIONS.map((statement, i) => (
          <div
            key={statement}
            className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141716]/90 p-6 min-h-[160px]"
          >
            <span className="font-mono-tabular text-xs text-[#A37F3F]">
              0{i + 1}
            </span>
            <p className="font-display text-xl font-bold leading-snug text-white">
              {statement}
            </p>
          </div>
        ))}
      </div>

      {/* Visual & Sonic Studio */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-white">
              Campaign Lexicon — Signal State
            </h2>
            <span className="text-xs text-[#E05A36] font-semibold">Live Doctrine</span>
          </div>
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0E0F11] px-4 py-3">
              <span className="text-sm font-medium text-white">Red says Stop</span>
              <span className="h-3 w-3 rounded-full bg-[#E05A36]" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0E0F11] px-4 py-3">
              <span className="text-sm font-medium text-white">Amber says be alert</span>
              <span className="h-3 w-3 rounded-full bg-[#D4AF37]" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#A37F3F]/40 bg-[#123524] px-4 py-3">
              <span className="text-sm font-bold text-white">Green says Phanerooooo!</span>
              <span className="h-3 w-3 rounded-full bg-white" aria-hidden="true" />
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 rounded-xl border border-white/10 bg-[#141716]/90 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-[#A37F3F]" aria-hidden="true" />
              <h2 className="font-display text-xl font-bold text-white">
                Sonic Atmosphere Studies
              </h2>
            </div>
            <span className="text-xs text-white/55">Web Audio Synth</span>
          </div>
          <div className="space-y-3 pt-2">
            {SONIC_STUDIES.map((study) => {
              const active = playingId === study.id;
              return (
                <div
                  key={study.id}
                  className="flex items-center justify-between rounded-lg border border-white/10 bg-[#0E0F11] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-white">{study.title}</p>
                    <p className="text-xs text-white/55">{study.tempo}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleTrack(study)}
                    aria-label={active ? `Pause ${study.title}` : `Play ${study.title}`}
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#A37F3F] bg-[#A37F3F] text-[#0E0F11]'
                        : 'border-white/20 bg-white/5 text-white hover:border-[#A37F3F]'
                    }`}
                  >
                    {active ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
