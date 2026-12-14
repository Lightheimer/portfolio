"""Musique de fond originale du portfolio (« Lumière lente »), entièrement synthétisée : aucun échantillon,
aucune œuvre existante, donc aucun droit de tiers. Ré mineur, 70 BPM, 32 mesures, bouclable sans couture.
Sortie : fond.wav (stéreo 44,1 kHz), à normaliser et encoder ensuite avec ffmpeg."""
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve
from scipy.io import wavfile

SR = 44100
BPM = 70
BEAT = 60 / BPM
BAR = 4 * BEAT
NBARS = 32
N = int(round(NBARS * BAR * SR))
rng = np.random.default_rng(7)

def hz(midi):
    return 440.0 * 2 ** ((midi - 69) / 12)

# Accords (MIDI) : Dm  Bb  F  C | Dm  Bb  Gm  A
D, Bb, F, C, Gm, A = 50, 46, 53, 48, 55, 57
CHORDS = [
    [50, 57, 62, 65],      # Dm
    [46, 53, 58, 62],      # Bb
    [53, 57, 60, 65],      # F
    [48, 55, 60, 64],      # C
    [50, 57, 62, 65],      # Dm
    [46, 53, 58, 62],      # Bb
    [43, 50, 55, 58],      # Gm
    [45, 52, 57, 61],      # A
]

L = np.zeros(N)
R = np.zeros(N)

def add(sig, start, pan=0.0, gain=1.0):
    """Ajoute un signal mono à la position start (secondes), en boucle (bouclage sans couture)."""
    i = int(start * SR)
    idx = (np.arange(len(sig)) + i) % N
    gl = gain * np.cos((pan + 1) * np.pi / 4)
    gr = gain * np.sin((pan + 1) * np.pi / 4)
    np.add.at(L, idx, sig * gl)
    np.add.at(R, idx, sig * gr)

def env_adsr(n, a, r):
    e = np.ones(n)
    na, nr = int(a * SR), int(r * SR)
    e[:na] = np.linspace(0, 1, na) ** 2
    e[-nr:] *= np.linspace(1, 0, nr) ** 2
    return e

def saw(f, t, detune_cents=0.0):
    ff = f * 2 ** (detune_cents / 1200)
    ph = (ff * t + rng.random()) % 1.0
    return 2 * ph - 1

LP_PAD = butter(4, 1100, "low", fs=SR, output="sos")
LP_STR = butter(4, 2600, "low", fs=SR, output="sos")
HP = butter(2, 60, "high", fs=SR, output="sos")
LP_BELL = butter(2, 4200, "low", fs=SR, output="sos")

def pad(chord, dur, octave_shift=0, bright=False):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.zeros(n)
    for m in chord:
        f = hz(m + octave_shift)
        for c in (-7, 0, 7):
            s += saw(f, t, c)
    s = sosfilt(LP_STR if bright else LP_PAD, s)
    lfo = 0.85 + 0.15 * np.sin(2 * np.pi * 0.11 * t + rng.random() * 6)
    return s * lfo * env_adsr(n, 1.6, 1.8) / (len(chord) * 3)

def piano(m, dur=3.2):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = hz(m)
    s = np.zeros(n)
    for k, amp in enumerate([1.0, 0.45, 0.22, 0.12, 0.06], start=1):
        fk = f * k * (1 + 0.0004 * k * k)
        s += amp * np.sin(2 * np.pi * fk * t) * np.exp(-t * (1.6 + 0.9 * k))
    att = np.minimum(1, t / 0.006)
    return s * att * 0.5

def bell(m, dur=4.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = hz(m)
    idx = 1.1 * np.exp(-t * 3.0)
    s = np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 2.0 * t))
    s = sosfilt(LP_BELL, s)
    return s * np.exp(-t * 1.1) * np.minimum(1, t / 0.008) * 0.3

def bass(m, dur):
    n = int(dur * SR)
    t = np.arange(n) / SR
    s = np.sin(2 * np.pi * hz(m) * t) + 0.25 * np.sin(2 * np.pi * hz(m) * 2 * t)
    return s * env_adsr(n, 0.4, 1.2) * 0.55

def section_gain(bar):
    """Intensité par mesure : 0-3 nappe seule, 4-11 + piano, 12-19 + basse et cordes, 20-27 + cloches, 28-31 retour au calme."""
    return bar

for bar in range(NBARS):
    chord = CHORDS[bar % 8]
    t0 = bar * BAR
    # Nappe : toujours là, plus douce au début et à la fin pour boucler.
    g = 0.55 if (bar < 4 or bar >= 28) else 0.75
    add(pad(chord, BAR + 1.8), t0, pan=-0.15, gain=g)
    add(pad(chord, BAR + 1.8), t0 + 0.01, pan=0.15, gain=g * 0.9)
    # Piano en arpèges (croches), à partir de la mesure 4, jusqu'à la 27.
    if 4 <= bar < 28:
        root = chord[0] + 12
        pattern = [0, 7, 12, 15 if chord in (CHORDS[0], CHORDS[6]) else 16, 12, 7, 19, 12]
        if chord == CHORDS[1] or chord == CHORDS[2] or chord == CHORDS[3] or chord == CHORDS[7]:
            pattern = [0, 7, 12, 16, 12, 7, 19, 12] if chord != CHORDS[7] else [0, 7, 12, 16, 12, 7, 19, 12]
        for i, iv in enumerate(pattern):
            vel = 0.75 if i % 4 == 0 else 0.5
            add(piano(root + iv), t0 + i * BEAT / 2 + rng.normal(0, 0.006), pan=0.25 * np.sin(i), gain=vel)
    # Basse et cordes hautes : mesures 12 à 27.
    if 12 <= bar < 28:
        add(bass(chord[0] - 12, BAR + 0.6), t0, gain=0.8)
        add(pad(chord, BAR + 1.8, octave_shift=12, bright=True), t0, pan=0.0, gain=0.32)
    # Cloches : un motif simple, mesures 20 à 27.
    if 20 <= bar < 28:
        motif = {0: [69, 65], 1: [65, 62], 2: [69, 72], 3: [67, 64], 4: [69, 65], 5: [70, 69], 6: [67, 62], 7: [64, 61]}
        for j, note in enumerate(motif[bar % 8]):
            add(bell(note + 12), t0 + j * 2 * BEAT, pan=0.35 if j else -0.35, gain=0.45)

# Réverbération : réponse impulsionnelle synthétique (bruit à décroissance exponentielle), convolution circulaire.
ir_len = int(3.8 * SR)
tt = np.arange(ir_len) / SR
irL = rng.normal(0, 1, ir_len) * np.exp(-tt * 1.7)
irR = rng.normal(0, 1, ir_len) * np.exp(-tt * 1.7)
lp_ir = butter(2, 5000, "low", fs=SR, output="sos")
irL, irR = sosfilt(lp_ir, irL), sosfilt(lp_ir, irR)
irL /= np.sqrt(np.sum(irL ** 2)); irR /= np.sqrt(np.sum(irR ** 2))

def circ_conv(x, ir):
    """Convolution circulaire : la queue de réverbération de la fin retombe sur le début (boucle sans couture)."""
    n = len(x)
    y = fftconvolve(x, ir)
    out = y[:n].copy()
    out[: len(y) - n] += y[n:]
    return out

wetL, wetR = circ_conv(L, irL), circ_conv(R, irR)
outL = sosfilt(HP, 0.62 * L + 0.55 * wetL)
outR = sosfilt(HP, 0.62 * R + 0.55 * wetR)
st = np.stack([outL, outR], axis=1)
st /= np.max(np.abs(st)) + 1e-9
st = np.tanh(st * 1.4) / np.tanh(1.4)
wavfile.write("fond.wav", SR, (st * 0.89 * 32767).astype(np.int16))
print("ok", round(N / SR, 1), "s")

# Encodage utilisé pour le site (public/musique/lumiere-lente.m4a) :
#   ffmpeg -i fond.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11" -c:a aac -b:a 160k -movflags +faststart lumiere-lente.m4a
