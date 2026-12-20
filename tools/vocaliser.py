"""Ajoute les voyelles (nikoud) aux textes de Rachi et Tossafot avec le Nakdan de Dicta.

Sefaria ne diffuse Rachi et Tossafot que sans voyelles (édition de Vilna). Ce script envoie
chaque commentaire au Nakdan (genre « rabbinique »), garde la vocalisation la plus probable
de chaque mot et écrit src/nikud-commentaires.json (référence -> texte vocalisé).
Les commentaires déjà vocalisés sont conservés : relancer le script après l'ajout d'un folio.
Usage : python3 -X utf8 tools/vocaliser.py
"""
import json
import re
import time
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'src/data.json'
OUT = ROOT / 'src/nikud-commentaires.json'
API = 'https://nakdan-2-0.loadbalancer.dicta.org.il/api'


def vocalise(text):
    body = json.dumps({'task': 'nakdan', 'genre': 'rabbinic', 'data': text, 'addmorph': True,
                       'keepqq': False, 'nodageshdefmem': False, 'patachma': False,
                       'keepmetagim': True}).encode()
    req = urllib.request.Request(API, data=body, headers={'Content-Type': 'application/json'})
    with urllib.request.urlopen(req, timeout=60) as resp:
        words = json.load(resp)
    out = []
    for w in words:
        if w.get('sep') or not w.get('options'):
            out.append(w['word'])
        else:
            out.append(w['options'][0][0].replace('|', ''))
    return ''.join(out)


def tidy(text):
    """Affichage habituel : « סֻוֽכָּה » -> « סוּכָּה » ; pas de meteg sur les lettres-voyelles ו et י."""
    text = text.replace('\u05BB\u05D5\u05BD', '\u05D5\u05BC')
    return re.sub('([\u05D5\u05D9])\u05BD', r'\1', text)


def main():
    data = json.loads(DATA.read_text())
    done = json.loads(OUT.read_text()) if OUT.exists() else {}
    rows = [r for page in data.values() for s in page['segments']
            for kind in ('rashi', 'tosafot') for r in s['sources'][kind]]
    todo = [r for r in rows if r['ref'] not in done]
    for i, r in enumerate(todo, 1):
        done[r['ref']] = tidy(vocalise(r['he']))
        print(f'{i}/{len(todo)} {r["ref"]}')
        OUT.write_text(json.dumps(done, ensure_ascii=False, indent=1))
        time.sleep(0.4)
    done = {k: tidy(v) for k, v in done.items()}
    OUT.write_text(json.dumps(done, ensure_ascii=False, indent=1))
    print(f'{len(done)} commentaires vocalisés dans {OUT.relative_to(ROOT)}')


if __name__ == '__main__':
    main()
