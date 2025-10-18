let audioContext: AudioContext | null = null;

const getAudioContext = (): AudioContext | null => {
  if (typeof window === 'undefined') return null;
  if (!audioContext) {
    try {
      audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    } catch (e) {
      console.error("Web Audio API is not supported in this browser", e);
      return null;
    }
  }
  return audioContext;
};

const playFrequency = (ctx: AudioContext, frequency: number, duration: number, startTime: number) => {
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);

  oscillator.type = 'square';
  oscillator.frequency.setValueAtTime(frequency, ctx.currentTime);

  gainNode.gain.setValueAtTime(1, ctx.currentTime + startTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startTime + duration);

  oscillator.start(ctx.currentTime + startTime);
  oscillator.stop(ctx.currentTime + startTime + duration);
};

export const playHydrationSound = (): void => {
  const ctx = getAudioContext();
  if (!ctx) return;
  playFrequency(ctx, 900, 0.18, 0);
};

export const playCompletionSound = (): void => {
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playFrequency(ctx, 1400, 0.22, 0);
  playFrequency(ctx, 900, 0.22, 0.25);
  playFrequency(ctx, 1400, 0.22, 0.5);
  playFrequency(ctx, 900, 0.22, 0.75);
};

export const playExerciseCompletionSound = (): void => {
    const ctx = getAudioContext();
    if (!ctx) return;
    playFrequency(ctx, 1200, 0.15, 0);
};
