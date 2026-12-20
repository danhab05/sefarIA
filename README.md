# Soucca · Étude bilingue

[Ouvrir le site](https://soucca-lecture-mobile.danhabib011.chatgpt.site)

Le lecteur couvre les folios 2a, 2b et 3a du traité Soucca. Les 40 passages regroupent 47 segments du Talmud et 77 commentaires de Rachi et Tossafot. Sur grand écran, les commentaires encadrent la Guémara. Sur téléphone, ils se déplient sous chaque passage.

## Lire le site en local

Ouvrir `dist/index.html` dans un navigateur. Les textes, les schémas, le lexique et la recherche sont intégrés dans le fichier. Les liens vers Sefaria nécessitent une connexion. Le navigateur conserve les favoris, la position et les préférences sur chaque appareil.

## Modifier le lecteur

Modifier les fichiers de `src/`, puis exécuter la commande suivante à la racine du dépôt avec Python 3 en UTF-8. Aucune bibliothèque externe n’est nécessaire.

```sh
python3 -X utf8 build.py
```

Le script vérifie que chaque commentaire a une explication française et régénère `dist/index.html`. Enregistrer les sources modifiées et la page générée dans le même commit. Le dossier `dist/` peut être servi par un hébergeur statique. La mise en ligne du site actuel est indépendante de ce dépôt.

| Fichier dans `src/` | Contenu |
| --- | --- |
| `ui.html`, `study.css`, `icons.json` | Structure, styles et icônes |
| `app.js` | Navigation, recherche, favoris et préférences |
| `study.js` | Mise en page des folios, schémas et synthèses |
| `data.json` | Passages, références, textes hébreux, français et notes |
| `commentary-fr.json` | Explications françaises classées par référence Sefaria |
| `glossary.json`, `halakha.html` | Lexique et repères halakhiques |

## Sources et crédits

Les textes hébreux et araméens proviennent de Sefaria pour [Soucca 2a](https://www.sefaria.org/Sukkah.2a), [2b](https://www.sefaria.org/Sukkah.2b) et [3a](https://www.sefaria.org/Sukkah.3a). Le Talmud suit la *William Davidson Edition — Vocalized Aramaic*, sous [licence CC BY-NC](https://creativecommons.org/licenses/by-nc/4.0/). Les commentaires hébreux de Rachi et de Tossafot suivent l’édition de Vilna, indiquée comme appartenant au domaine public par Sefaria.

La traduction pédagogique de la Guémara et les notes proviennent du document d’étude initial, adapté au découpage de Sefaria. Les explications françaises de Rachi et de Tossafot condensent certains développements. Cette édition indépendante conserve le texte hébreu complet des commentaires et renvoie à leurs références. Les schémas ne sont pas à l’échelle.
