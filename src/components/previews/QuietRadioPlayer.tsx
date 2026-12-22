import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';

type SoundMode = 'rain' | 'chimes' | 'breeze';

const MODES: Array<{ id: SoundMode; label: string; desc: string }> = [
  { id: 'rain', label: 'window rain', desc: 'soft pink-noise droplets filtered through glass' },
  { id: 'chimes', label: 'evening chimes', desc: 'slow pentatonic glass notes drifting in the room' },
  { id: 'breeze', label: 'tape breeze', desc: 'warm low-passed air hum like an open afternoon window' },
];

const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33];

export function QuietRadioPlayer() {
  const [playing, setPlaying] = useState(false);
  const [mode, setMode] = useState<SoundMode>('rain');
  const [volume, setVolume] = useState(0.45);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const sourceRef = useRef<AudioNode | null>(null);
  const chimeTimerRef = useRef<number | null>(null);

  const stopAudio = () => {
    if (chimeTimerRef.current !== null) {
      window.clearInterval(chimeTimerRef.current);
      chimeTimerRef.current = null;
    }
    if (sourceRef.current) {
      try {
        if ('stop' in sourceRef.current && typeof sourceRef.current.stop === 'function') {
          sourceRef.current.stop();
        }
        sourceRef.current.disconnect();
      } catch {
        // Already stopped
      }
      sourceRef.current = null;
    }
  };

  useEffect(() => {
    if (masterGainRef.current && audioCtxRef.current) {
      masterGainRef.current.gain.setTargetAtTime(
        playing ? volume * 0.45 : 0,
        audioCtxRef.current.currentTime,
        0.12
      );
    }
  }, [volume, playing]);

  useEffect(() => {
    if (!playing) {
      stopAudio();
      return;
    }

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    if (!masterGainRef.current) {
      masterGainRef.current = ctx.createGain();
      masterGainRef.current.connect(ctx.destination);
    }
    masterGainRef.current.gain.setValueAtTime(volume * 0.45, ctx.currentTime);

    stopAudio();

    if (mode === 'rain' || mode === 'breeze') {
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      let b0 = 0;
      let b1 = 0;
      let b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.95 * b2 + white * 0.048;
        data[i] = (b0 + b1 + b2 + white * 0.04) * 1.4;
      }

      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = mode === 'rain' ? 'bandpass' : 'lowpass';
      filter.frequency.value = mode === 'rain' ? 1150 : 340;
      filter.Q.value = mode === 'rain' ? 0.65 : 0.9;

      noise.connect(filter);
      filter.connect(masterGainRef.current);
      noise.start();
      sourceRef.current = noise;
    } else {
      const triggerChime = () => {
        if (!masterGainRef.current) return;
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        const freq = PENTATONIC[Math.floor(Math.random() * PENTATONIC.length)];
        osc.type = 'sine';
        osc.frequency.value = freq;
        const now = ctx.currentTime;
        env.gain.setValueAtTime(0.0001, now);
        env.gain.exponentialRampToValueAtTime(0.28, now + 0.06);
        env.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
        osc.connect(env);
        env.connect(masterGainRef.current);
        osc.start(now);
        osc.stop(now + 2.9);
      };

      triggerChime();
      chimeTimerRef.current = window.setInterval(triggerChime, 2100);
    }

    return () => {
      stopAudio();
    };
  }, [playing, mode]);

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const currentMode = MODES.find((m) => m.id === mode)!;

  return (
    <div className="rounded-xl border border-[var(--color-line)] bg-[#f4efe4] p-6">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'pause quiet radio' : 'play quiet radio'}
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-[var(--color-line-strong)] bg-[var(--color-paper)] text-[var(--color-ink)] transition-transform duration-150 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[var(--color-sage)]"
          >
            {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 translate-x-0.5" />}
          </button>

          <div>
            <p className="font-display text-xl text-[var(--color-ink)]">{currentMode.label}</p>
            <p className="text-xs text-[var(--color-ink-soft)]">{currentMode.desc}</p>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-xs text-[var(--color-ink-soft)]">
          <Volume2 className="h-4 w-4 shrink-0" />
          <input
            type="range"
            min={0.05}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="radio volume"
            className="w-24 accent-[var(--color-sage)]"
          />
          <span className="w-8 font-mono text-[11px] tabular-nums">{Math.round(volume * 100)}%</span>
        </label>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-3">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setMode(m.id)}
            className={`rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
              mode === m.id
                ? 'border-[var(--color-sage)] bg-[var(--color-paper)] text-[var(--color-ink)] font-medium'
                : 'border-[var(--color-line)] bg-transparent text-[var(--color-ink-soft)] hover:bg-[var(--color-paper)]/60'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
    </div>
  );
}
