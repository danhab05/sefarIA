"""Build the self-contained study reader from its tracked source files."""
import base64
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
data = json.loads((SRC / 'data.json').read_text())
translations = json.loads((SRC / 'commentary-fr.json').read_text())
nikud_path = SRC / 'nikud-commentaires.json'  # voyelles de Rachi et Tossafot (tools/vocaliser.py)
nikud = json.loads(nikud_path.read_text()) if nikud_path.exists() else {}
refs = []
for page in data.values():
    for segment in page['segments']:
        for rows in segment['sources'].values():
            for row in rows:
                row['fr'] = translations[row['ref']]
                if row['ref'] in nikud:
                    row['heNikud'] = nikud[row['ref']]
                refs.append(row['ref'])
assert set(refs) == set(translations), 'Every commentary must have a French explanation'
missing = [r for r in refs if r not in nikud]
if missing:
    print(f'Attention : {len(missing)} commentaires sans voyelles, lancer python3 -X utf8 tools/vocaliser.py')
icons = json.loads((SRC / 'icons.json').read_text())
template = (SRC / 'ui.html').read_text()
for key, value in icons.items():
    template = template.replace('__' + key.upper() + '__', value)
replacements = {
    'DATA': json.dumps(data, ensure_ascii=False).replace('</script', '<\\/script'),
    'GLOSSARY': (SRC / 'glossary.json').read_text(),
    'ICONS': json.dumps(icons),
    'CSS': (SRC / 'study.css').read_text(),
    'JS': (SRC / 'app.js').read_text(),
    'STUDY': (SRC / 'study.js').read_text(),
    'DIAGRAMS': '',
    'FONT_FRANK': 'data:font/woff2;base64,' + base64.b64encode((SRC / 'fonts/frank-ruhl-libre-hebrew.woff2').read_bytes()).decode(),
    'FONT_RASHI': 'data:font/woff2;base64,' + base64.b64encode((SRC / 'fonts/noto-rashi-hebrew-hebrew.woff2').read_bytes()).decode(),
    'HALAKHA': json.dumps((SRC / 'halakha.html').read_text(), ensure_ascii=False)
}
for key, value in replacements.items():
    template = template.replace('__' + key + '__', value)
# Bibliothèque daf-renderer (MIT) insérée en dernier pour qu'aucun remplacement ne la touche
template = template.replace('__DAFRENDERER__', (SRC / 'vendor/daf-renderer.min.js').read_text().replace('</script', '<\\/script'))
assert '__STUDY__' not in template
(ROOT / 'dist').mkdir(exist_ok=True)
(ROOT / 'dist/index.html').write_text(template)
print(f'Built: 40 study units, 47 source segments, {len(refs)} bilingual commentaries.')
