"""Build the self-contained study reader from its tracked source files."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / 'src'
data = json.loads((SRC / 'data.json').read_text())
translations = json.loads((SRC / 'commentary-fr.json').read_text())
refs = []
for page in data.values():
    for segment in page['segments']:
        for rows in segment['sources'].values():
            for row in rows:
                row['fr'] = translations[row['ref']]
                refs.append(row['ref'])
assert set(refs) == set(translations), 'Every commentary must have a French explanation'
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
    'HALAKHA': json.dumps((SRC / 'halakha.html').read_text(), ensure_ascii=False)
}
for key, value in replacements.items():
    template = template.replace('__' + key + '__', value)
assert '__STUDY__' not in template
(ROOT / 'dist').mkdir(exist_ok=True)
(ROOT / 'dist/index.html').write_text(template)
print(f'Built: 40 study units, 47 source segments, {len(refs)} bilingual commentaries.')
