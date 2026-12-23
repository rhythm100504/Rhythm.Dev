"use client";

class WorldAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private padInterval: number | null = null;
  private enabled = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.12;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public setEnabled(next: boolean): void {
    this.enabled = next;
    if (next) {
      const ctx = this.ensureContext();
      if (!ctx || !this.masterGain) return;
      this.masterGain.gain.setTargetAtTime(0.14, ctx.currentTime, 0.25);
      this.playAmbientChord();
      if (this.padInterval === null) {
        this.padInterval = window.setInterval(() => {
          if (this.enabled) {
            this.playAmbientChord();
          }
        }, 4200);
      }
    } else {
      if (this.padInterval !== null) {
        window.clearInterval(this.padInterval);
        this.padInterval = null;
      }
      if (this.ctx && this.masterGain) {
        this.masterGain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.2);
      }
    }
  }

  private playAmbientChord(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const scale = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25];
    const note = scale[Math.floor(Math.random() * scale.length)];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(note, now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.16, now + 0.8);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 3.8);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 4.0);
  }

  public playBlockClick(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(420, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.06);

    env.gain.setValueAtTime(0.18, now);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.08);
  }

  public playXpChime(): void {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    const now = ctx.currentTime;

    [659.25, 880].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.07);

      env.gain.setValueAtTime(0.001, now + idx * 0.07);
      env.gain.linearRampToValueAtTime(0.14, now + idx * 0.07 + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.07 + 0.28);

      osc.connect(env);
      env.connect(this.masterGain!);
      osc.start(now + idx * 0.07);
      osc.stop(now + idx * 0.07 + 0.3);
    });
  }
}

export const worldAudio = new WorldAudioEngine();
