"""Train the browser mask estimator. See README.md for prerequisites."""
from pathlib import Path
import argparse
import json
import numpy as np
from sklearn.neural_network import MLPClassifier
from tinysoundfont import Synth

rng = np.random.default_rng(319)
s = Synth(samplerate=16000)
sf = s.sfload("node_modules/generaluser/GeneralUser.sf2")
window = np.sin(np.pi*(np.arange(2048)+.5)/2048)


def voice():
    """Gliding, vibrato-rich vowel tones with varying formants."""
    vowels = [(750,1200,2600),(500,1850,2500),(310,2200,3000),
              (450,850,2400),(320,850,2200)]
    pitch = rng.integers(45,73)
    chunks = []
    for _ in range(4):
        t = np.arange(8000)/16000
        target = np.clip(pitch+rng.integers(-6,7),41,80)
        midi = target+(pitch-target)*np.exp(-t/.025)
        midi += rng.uniform(.08,.52)*np.sin(2*np.pi*rng.uniform(4,7)*t)
        freq = 440*2**((midi-69)/12)
        phase = np.cumsum(freq)*(2*np.pi/16000)
        centers = np.array(vowels[rng.integers(5)])*rng.uniform(.85,1.22)
        a = np.zeros_like(t)
        for h in range(1,min(36,int(7600/freq.max()))):
            gain = .06
            for center,width in zip(centers,[110,140,200]):
                gain += 1/(1+((freq*h-center)/width)**2)
            a += gain*np.sin(phase*h)/h**.85
        a *= np.minimum(1,t/.04)*np.minimum(1,(.5-t)/.045)
        chunks.append(a)
        pitch = target
    return np.concatenate(chunks)


def ensemble(labels=None, vocals=True):
    parts = []
    for p, programs in enumerate([range(24,32),range(32,39),[0],range(6),[52,53,54]]):
        if p==4 and not vocals:
            break
        s.sounds_off()
        s.generate(4000)
        s.program_select(0,sf,128 if p==2 else 0,int(rng.choice(programs)),p==2)
        chunks = []
        if p==4 and (labels is not None or rng.random()<.7):
            a=voice()
            level=rng.uniform(.06,.14) if labels is not None or rng.random()>.18 else 0
            parts.append(a*level/(a.std()+.0001))
            continue
        current=[]
        for beat in range(8):
            if (labels is not None and (p==2 or beat%2==0)) or (labels is None and rng.random()<.72):
                s.notes_off()
                root = int(rng.integers([40,28,35,41,45][p],[78,55,48,80,79][p]))
                notes = [root]
                if p==2:
                    notes = rng.choice([36,36,38,38,42,44,46,49,51,45],size=rng.integers(1,4))
                elif p in (0,3) and rng.random()<.53:
                    notes += [root+int(rng.choice([3,4])),root+7]
                if labels is not None:
                    if p==2:
                        notes = [int(rng.choice([36,38,42]))]
                    elif p==0:
                        notes = [root]
                    current = [int(n) for n in notes]
                for n in notes:
                    s.noteon(0,int(n),int(rng.integers(62,125)))
            if labels is not None:
                labels[p].append(current)
            chunks.append(np.frombuffer(s.generate(4000),np.float32).reshape(-1,2).mean(1))
        a = np.concatenate(chunks)
        parts.append(a*rng.uniform(.03,.11)/(a.std()+.0001))
    return np.array(parts)


def examples(vocals):
    parts = ensemble(vocals=vocals)
    frames = np.lib.stride_tricks.sliding_window_view(parts,2048,axis=1)[:,::512]
    spectra = np.fft.rfft(frames*window)
    mag = abs(spectra.sum(0))
    t = rng.integers(4,len(mag)-4,1300)
    k = np.array([rng.choice(1025,p=row/row.sum()) for row in mag[t]**.85+1e-6])
    base = mag[t,k]+1e-8
    features = [np.log2(k+1)-5, np.log(base/(mag[t].max(1)+1e-8)+.0001)]
    def add(value):
        features.append(np.log(.01+value/base))
    for delta in [-4,-2,-1,1,2,4]:
        add(mag[t+delta,k])
    for delta in [-6,-3,-2,-1,1,2,3,6]:
        add(mag[t,np.clip(k+delta,0,1024)])
    for ratio in [.25,1/3,.5,2/3,1.5,2,3,4,5]:
        bins = np.floor(k*ratio+.5).astype(int)
        add(np.where(bins>1024,0,mag[t,np.minimum(bins,1024)]))
    for lo,hi in [(0,16),(16,40),(40,120),(120,400),(400,1025)]:
        add(mag[:,lo:hi].max(1)[t])
    # Frequency drift around the central peak, before and after this frame.
    for delta in ([-3,-1,1,3] if vocals else []):
        for shift in [-2,2]:
            add(mag[t+delta,np.clip(k+shift,0,1024)])
    return np.array(features,dtype=np.float32).T,abs(spectra[:,t,k]).argmax(0)


if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument('--instruments-only',action='store_true')
    vocals=not parser.parse_args().instruments_only
    count=420 if vocals else 240
    x,y = map(np.concatenate,zip(*(examples(vocals) for _ in range(count))))
    net = MLPClassifier((48,24) if vocals else (32,16), batch_size=512, max_iter=48 if vocals else 38, early_stopping=True,
                        random_state=19,verbose=True)
    net.fit(x,y)
    weights = [[w.T.flatten().tolist(),b.tolist()] for w,b in zip(net.coefs_,net.intercepts_)]
    Path('ai/vocal-mask.json' if vocals else 'ai/mask.json').write_text(json.dumps(weights))
    out=Path("node_modules/evaluation")
    out.mkdir(exist_ok=True)
    for i in range(10):
        if not vocals:
            ensemble(vocals=False).astype('<f4').tofile(out / f"ensemble-{i}.raw")
            continue
        labels=[[],[],[],[]]
        ensemble(labels).astype('<f4').tofile(out / f"vocals-{i}.raw")
        (out / f"vocals-{i}.json").write_text(json.dumps(labels))
