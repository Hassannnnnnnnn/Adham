"""Synthesised soundtrack + SFX for an episode (no external samples needed).
Usage: python3 audio.py <cues.json> <out.wav>
cues.json: {"duration": 22, "calm_until": 12.45, "sfx": [[time, "whoosh"|"boom"|"buzz"|"pop"|"pencil"|"sparkle"|"riser", dur?], ...]}
"""
import json, sys
import numpy as np
import wave

SR = 44100
cfg = json.load(open(sys.argv[1]))
D = cfg['duration']
N = int(D * SR)
L = np.zeros(N); R = np.zeros(N)
rng = np.random.default_rng(1)

def add(sig, t, gain=1.0, pan=0.0):
    i = int(t * SR); j = min(N, i + len(sig))
    if i >= N: return
    s = sig[: j - i] * gain
    L[i:j] += s * (1 - max(0, pan)); R[i:j] += s * (1 + min(0, pan))

def env(n, a=0.01, r=0.2):
    e = np.ones(n); na = max(1, int(a * SR)); nr = max(1, min(n, int(r * SR)))
    e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e

def tone(f, d, kind='sine'):
    t = np.arange(int(d * SR)) / SR
    if kind == 'sine': return np.sin(2 * np.pi * f * t)
    if kind == 'tri': return 2 / np.pi * np.arcsin(np.sin(2 * np.pi * f * t))
    if kind == 'saw': return 2 * ((f * t) % 1) - 1

def lowpass(x, a):  # one-pole
    y = np.empty_like(x); acc = 0.0
    for i, v in enumerate(x): acc += a * (v - acc); y[i] = acc
    return y

def note(m): return 440 * 2 ** ((m - 69) / 12)

bpm = 92; beat = 60 / bpm
calm = cfg.get('calm_until', D)
end_music = cfg.get('music_end', D)
start_music = cfg.get('music_start', 0.0)
# progression Am F C G (minor-ish, hopeful)
prog = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]
t = start_music; bar = 0
while t < end_music:
    ch = prog[bar % 4]
    d = beat * 4
    energetic = t >= calm
    # pad
    for m in ch:
        s = (tone(note(m), d, 'tri') + 0.3 * tone(note(m + 12), d)) * env(int(d * SR), 0.3, 0.6)
        add(s, t, 0.045 if not energetic else 0.05, pan=rng.uniform(-.4, .4))
    # bass
    for k in range(4 if energetic else 2):
        bd = beat * (1 if energetic else 2)
        s = tone(note(ch[0] - 24), bd * 0.9, 'saw'); s = lowpass(s, 0.05) * env(len(s), 0.005, 0.15)
        add(s, t + k * bd, 0.22 if energetic else 0.14)
    # arp (music-box) in calm part
    if not energetic:
        for k in range(8):
            m = ch[k % 3] + 12 + (12 if k % 4 == 3 else 0)
            s = tone(note(m), 0.35) * np.exp(-np.arange(int(.35 * SR)) / SR * 9)
            add(s, t + k * beat / 2, 0.06, pan=0.3 if k % 2 else -0.3)
    # drums
    if energetic:
        for k in range(8):
            tk = t + k * beat / 2
            if k % 2 == 0:  # kick
                n = int(0.25 * SR); tt = np.arange(n) / SR
                s = np.sin(2 * np.pi * (50 + 120 * np.exp(-tt * 30)) * tt) * np.exp(-tt * 12)
                add(s, tk, 0.55)
            if k in (2, 6):  # snare/clap
                n = int(0.18 * SR); s = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 22)
                add(s, tk, 0.16)
            n = int(0.05 * SR); s = rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 80)  # hat
            add(np.diff(s, prepend=0), tk + beat / 4, 0.07, pan=0.3)
    t += d; bar += 1

# ---------- SFX ----------
def sfx(kind, d=None):
    if kind == 'whoosh':
        d = d or 0.45; n = int(d * SR); x = rng.standard_normal(n)
        e = np.sin(np.linspace(0, np.pi, n)) ** 2
        return lowpass(x, 0.12) * e * 1.4
    if kind == 'boom':
        d = d or 1.2; n = int(d * SR); tt = np.arange(n) / SR
        return (np.sin(2 * np.pi * (35 + 70 * np.exp(-tt * 8)) * tt) * np.exp(-tt * 3.5)
                + lowpass(rng.standard_normal(n), .08) * np.exp(-tt * 6) * .8)
    if kind == 'buzz':
        d = d or 0.18; tt = np.arange(int(d * SR)) / SR
        return np.sign(np.sin(2 * np.pi * 160 * tt)) * 0.3 * env(len(tt), 0.005, 0.03)
    if kind == 'pop':
        d = d or 0.12; tt = np.arange(int(d * SR)) / SR
        return np.sin(2 * np.pi * (500 + 900 * tt / d) * tt) * np.exp(-tt * 35)
    if kind == 'pencil':
        d = d or 2.0; n = int(d * SR); x = rng.standard_normal(n)
        hp = x - lowpass(x, 0.3)
        tt = np.arange(n) / SR; strokes = 0.5 + 0.5 * np.sign(np.sin(2 * np.pi * 3.3 * tt))
        return hp * strokes * 0.25 * env(n, 0.05, 0.1)
    if kind == 'sparkle':
        out = np.zeros(int(0.9 * SR))
        for i, m in enumerate([84, 88, 91, 96]):
            s = tone(note(m), 0.5) * np.exp(-np.arange(int(.5 * SR)) / SR * 8)
            k = int(i * 0.08 * SR); out[k:k + len(s)] += s
        return out * 0.5
    if kind == 'riser':
        d = d or 1.0; n = int(d * SR); tt = np.arange(n) / SR
        f = 200 + 1200 * (tt / d) ** 2
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.4 + lowpass(rng.standard_normal(n), .2) * .5) * (tt / d) ** 2
    if kind == 'click':
        n = int(0.03 * SR); return rng.standard_normal(n) * np.exp(-np.arange(n) / SR * 200)
    if kind == 'siren':
        d = d or 2.0; tt = np.arange(int(d * SR)) / SR
        f = np.where((tt * 2.2) % 1 < .5, 680, 960)
        return np.sin(2 * np.pi * np.cumsum(f) / SR) * 0.5 * env(len(tt), 0.05, 0.3)
    if kind == 'rewind':
        d = d or 0.8; n = int(d * SR); tt = np.arange(n) / SR
        f = 2400 - 1800 * tt / d + 300 * np.sin(2 * np.pi * 18 * tt)
        return (np.sin(2 * np.pi * np.cumsum(f) / SR) * .35 + (rng.standard_normal(n) - lowpass(rng.standard_normal(n), .3)) * .25) * env(n, .02, .1)
    if kind == 'sting':
        out = 0
        for m in [36, 37, 48, 49, 55]:
            out = out + tone(note(m), 1.6, 'saw')
        out = lowpass(out, .08) * np.exp(-np.arange(len(out)) / SR * 1.8)
        return out * .5 + sfx('boom', 1.6)[:len(out)] * .7
    if kind == 'drone':
        d = d or 3.0; tt = np.arange(int(d * SR)) / SR
        x = tone(note(33), d, 'saw') + tone(note(33) * 1.01, d, 'saw')
        return lowpass(x, .03) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.5 * tt)) * env(len(tt), .4, .6)
    if kind == 'heart':
        n = int(0.5 * SR); tt = np.arange(n) / SR
        b = np.sin(2 * np.pi * 55 * tt) * np.exp(-tt * 18)
        out = np.zeros(n); out += b; k = int(.18 * SR); out[k:] += b[:n - k] * .7
        return out
    if kind == 'cricket':
        d = d or 2.0; tt = np.arange(int(d * SR)) / SR
        gate = (((tt * 6.5) % 1) < 0.32) * (((tt * 1.1) % 1) < 0.62)
        return np.sin(2 * np.pi * 4300 * tt) * (0.6 + 0.4 * np.sin(2 * np.pi * 90 * tt)) * gate * 0.35
    if kind == 'meow':
        d = d or 0.7; n = int(d * SR); tt = np.arange(n) / SR
        f = 480 + 380 * np.sin(np.pi * tt / d) ** 1.5
        ph = np.cumsum(f) / SR * 2 * np.pi
        return (np.sin(ph) + 0.5 * np.sin(2 * ph) + 0.25 * np.sin(3 * ph)) * env(n, .06, .25) * 0.45
    if kind == 'thump':
        n = int(0.22 * SR); tt = np.arange(n) / SR
        return np.sin(2 * np.pi * 75 * tt) * np.exp(-tt * 22) + rng.standard_normal(n) * np.exp(-tt * 90) * .3
    raise ValueError(kind)

gains = {'cricket': .6, 'meow': .6, 'thump': .8, 'siren': .25, 'rewind': .5, 'sting': .9, 'drone': .5, 'heart': .9, 'whoosh': .35, 'boom': .9, 'buzz': .5, 'pop': .35, 'pencil': .5, 'sparkle': .35, 'riser': .35, 'click': .6}
for c in cfg['sfx']:
    t0, kind = c[0], c[1]; d = c[2] if len(c) > 2 else None
    add(sfx(kind, d), t0, gains[kind])

# master: fade out, normalise
fade = int(1.2 * SR); L[-fade:] *= np.linspace(1, 0, fade); R[-fade:] *= np.linspace(1, 0, fade)
st = np.stack([L, R], 1); st = np.tanh(st * 1.2); st /= np.abs(st).max() / 0.89
w = wave.open(sys.argv[2], 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
w.writeframes((st * 32767).astype('<i2').tobytes()); w.close()
print('audio ->', sys.argv[2])
