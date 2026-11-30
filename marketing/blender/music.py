"""Synthesise a ~24s minimal electronic bed (120 BPM) for the advert. Usage: python3 music.py out.wav"""
import sys
import wave

import numpy as np

SR = 44100
BPM = 120
BEAT = 60 / BPM
DUR = 24.0
n = int(SR * DUR)
t = np.arange(n) / SR
mix = np.zeros((n, 2))


def note(m):
    return 440 * 2 ** ((m - 69) / 12)


def add(sig, start, ch=(1, 1)):
    i = int(start * SR)
    j = min(n, i + len(sig))
    if i >= n:
        return
    mix[i:j, 0] += sig[: j - i] * ch[0]
    mix[i:j, 1] += sig[: j - i] * ch[1]


def env(length, a=0.005, r=0.2):
    k = np.arange(int(length * SR)) / SR
    return np.minimum(1, k / a) * np.exp(-k / r)


def lowpass(x, cutoff):
    # one-pole
    a = np.exp(-2 * np.pi * cutoff / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for i, v in enumerate(x):
        acc = (1 - a) * v + a * acc
        y[i] = acc
    return y


# Chords (Fmaj9 – Am7 – Dm9 – Bbmaj7 feel): bright, optimistic, two bars each
CHORDS = [[53, 57, 60, 64, 67], [57, 60, 64, 67, 71], [50, 57, 60, 64, 65], [46, 53, 57, 60, 65]]
BAR = BEAT * 4
rng = np.random.default_rng(7)

# Pad: detuned saws through a soft lowpass, chord per 2 bars
for bar in range(int(DUR / BAR) + 1):
    ch = CHORDS[(bar // 2) % 4]
    start = bar * BAR
    L = BAR + 0.3
    k = np.arange(int(L * SR)) / SR
    pad = np.zeros_like(k)
    for m in ch:
        for det in (-0.08, 0.0, 0.08):
            f = note(m + 12 + det)
            pad += 2 * ((k * f) % 1) - 1
    pad = lowpass(pad / (len(ch) * 3), 1400 + 600 * np.sin(bar))
    shape = np.minimum(1, k / 0.25) * np.minimum(1, (L - k) / 0.3)
    add(pad * shape * 0.16, start, (0.9, 1.0) if bar % 2 else (1.0, 0.9))

# Pluck arpeggio on 8ths (from bar 1)
for step in range(int(DUR / (BEAT / 2))):
    st = step * BEAT / 2
    if st < BAR * 1:
        continue
    ch = CHORDS[(int(st // BAR) // 2) % 4]
    m = ch[[0, 2, 4, 3, 1, 3, 4, 2][step % 8]] + 24
    k = np.arange(int(0.35 * SR)) / SR
    s = np.sin(2 * np.pi * note(m) * k) + 0.4 * np.sin(2 * np.pi * note(m) * 2 * k)
    pan = 0.5 + 0.35 * np.sin(step * 0.9)
    add(s * env(0.35, 0.002, 0.09) * 0.07, st, (1 - pan + 0.3, pan + 0.3))

# Kick on every beat from bar 2, with a breakdown bar 9
for b in range(int(DUR / BEAT)):
    st = b * BEAT
    bar = int(st // BAR)
    if bar < 2 or bar == 9:
        continue
    L = 0.4
    k = np.arange(int(L * SR)) / SR
    f = 45 + 110 * np.exp(-k * 30)
    ph = 2 * np.pi * np.cumsum(f) / SR
    add(np.sin(ph) * env(L, 0.001, 0.12) * 0.55, st)

# Bass: root on offbeats
for b in range(int(DUR / BEAT)):
    st = b * BEAT + BEAT / 2
    bar = int(st // BAR)
    if bar < 2:
        continue
    m = CHORDS[(bar // 2) % 4][0] - 12
    k = np.arange(int(0.3 * SR)) / SR
    s = np.tanh(2.2 * np.sin(2 * np.pi * note(m) * k))
    add(s * env(0.3, 0.004, 0.14) * 0.18, st)

# Hats: 16ths with accent, clap on 2 & 4
for s16 in range(int(DUR / (BEAT / 4))):
    st = s16 * BEAT / 4
    bar = int(st // BAR)
    if bar < 1 or bar == 9:
        continue
    L = 0.05
    noise = rng.standard_normal(int(L * SR))
    noise = noise - lowpass(noise, 7000)
    vel = 0.05 if s16 % 2 else 0.025
    add(noise * env(L, 0.001, 0.012) * vel, st, (0.8, 1.0))
    if s16 % 16 in (4, 12) and bar >= 2:
        cl = rng.standard_normal(int(0.2 * SR))
        cl = lowpass(cl, 3000) - lowpass(cl, 900)
        add(cl * env(0.2, 0.002, 0.05) * 0.5, st)

# Riser into the final CTA (~19.5s) and a soft end
k = np.arange(int(2.0 * SR)) / SR
riser = rng.standard_normal(len(k))
riser = lowpass(riser, 4000) * (k / 2.0) ** 2 * 0.12
add(riser, 17.5)

mix = np.tanh(mix * 1.4) * 0.85
fade = np.minimum(1, np.minimum(t / 0.3, (DUR - t) / 1.5))
mix *= fade[:, None]
out = (mix * 32767).astype(np.int16)
with wave.open(sys.argv[1], "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(out.tobytes())
print("ok", out.shape)
