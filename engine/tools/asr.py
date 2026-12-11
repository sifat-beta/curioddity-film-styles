"""Word timings for the voiceover (never trust a pasted transcript's timestamps).
usage: python tools/asr.py audio/vo.wav words.json ["comma, separated, names and terms the script uses"]
Local faster-whisper medium.en (downloads the model once, ~1.5 GB, to ~/.cache/huggingface).
"""
import json, sys
from faster_whisper import WhisperModel
prompt = sys.argv[3] if len(sys.argv) > 3 else None
m = WhisperModel('medium.en', device='cpu', compute_type='int8')
segs, _ = m.transcribe(sys.argv[1], word_timestamps=True, beam_size=5, vad_filter=False, initial_prompt=prompt)
W = [dict(w=w.word.strip(), s=round(w.start, 2), e=round(w.end, 2)) for sg in segs for w in sg.words]
json.dump(W, open(sys.argv[2], 'w'), indent=0); print(len(W), 'words; last', W[-1])
