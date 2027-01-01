import json
import numpy as np
from scipy.io import wavfile
from faster_whisper import WhisperModel

sr, x = wavfile.read('tools/song_16k.wav')
x = x.astype(np.float32) / 32768.0
m = WhisperModel('medium', device='cpu', compute_type='int8')
segs, _ = m.transcribe(x, language='id', word_timestamps=True, vad_filter=False)

out = []
for s in segs:
    row = {
        'start': round(s.start, 2),
        'end': round(s.end, 2),
        'text': s.text.strip(),
        'words': [
            {'w': w.word.strip(), 's': round(w.start, 2), 'e': round(w.end, 2)}
            for w in (s.words or [])
        ],
    }
    out.append(row)
    print(f"{row['start']:6.2f} - {row['end']:6.2f} : {row['text']}")

with open('tools/lyrics_timestamps.json', 'w', encoding='utf-8') as f:
    json.dump(out, f, ensure_ascii=False, indent=2)
