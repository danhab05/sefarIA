# Soucca · Étude bilingue

[Ouvrir le site](https://sefaria.danhabib.dev)

Le lecteur couvre les folios 2a, 2b et 3a du traité Soucca. Les 40 passages regroupent 47 segments du Talmud et 77 commentaires de Rachi et Tossafot. Sur grand écran, les commentaires encadrent la Guémara. Sur téléphone, ils se déplient sous chaque passage.

Deux présentations au choix, en haut de la lecture : **Étude bilingue** (hébreu, français et commentaires côte à côte) et **Page du Talmud** (le daf en hébreu seul, mis en page exactement comme l’édition de Vilna : Guémara au centre, Rachi côté reliure, Tossafot côté extérieur, qui l’entourent puis passent dessous ; toucher un passage de la Guémara, de Rachi ou de Tossafot affiche sa traduction et ses commentaires dans un panneau à droite (en bas sur téléphone), la page restant visible). Les voyelles de l’hébreu peuvent être retirées d’un bouton, et Rachi et Tossafot affichés en écriture Rachi ou en lettres carrées ; le panneau d’explication garde toujours les voyelles et les lettres carrées. Thème clair ou sombre au choix.

## Lire le site en local

Ouvrir `dist/index.html` dans un navigateur. Les textes, les schémas, le lexique et la recherche sont intégrés dans le fichier. Les liens vers Sefaria nécessitent une connexion. Le navigateur conserve les favoris, la position et les préférences sur chaque appareil.

## Modifier le lecteur

Modifier les fichiers de `src/`, puis exécuter la commande suivante à la racine du dépôt avec Python 3 en UTF-8. Aucune bibliothèque externe n’est nécessaire.

```sh
python3 -X utf8 build.py
```

Le script vérifie que chaque commentaire a une explication française et régénère `dist/index.html`. Enregistrer les sources modifiées et la page générée dans le même commit. Le site est servi par Coolify (nginx, voir `Dockerfile`) : chaque push sur `main` le redéploie sur https://sefaria.danhabib.dev.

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

Les voyelles de Rachi et de Tossafot n’existent pas dans l’édition de Sefaria : elles sont ajoutées automatiquement par le [Nakdan de Dicta](https://nakdan.dicta.org.il) (script `tools/vocaliser.py`, résultat dans `src/nikud-commentaires.json`, à relancer après l’ajout d’un folio) et peuvent contenir des erreurs.

Polices hébraïques intégrées à la page (licence [SIL Open Font License](https://openfontlicense.org)) : [Frank Ruhl Libre](https://fonts.google.com/specimen/Frank+Ruhl+Libre) pour la Guémara (lettres carrées) et [Noto Rashi Hebrew](https://fonts.google.com/specimen/Noto+Rashi+Hebrew) pour Rachi et Tossafot (écriture Rachi). La présentation « Page du Talmud » reproduit la mise en page de l'édition de Vilna avec la bibliothèque [daf-renderer](https://github.com/GT-Jewish-DH/daf-renderer) (licence MIT, copie dans `src/vendor/`).

La traduction pédagogique de la Guémara et les notes proviennent du document d’étude initial, adapté au découpage de Sefaria. Les explications françaises de Rachi et de Tossafot condensent certains développements. Cette édition indépendante conserve le texte hébreu complet des commentaires et renvoie à leurs références. Les schémas ne sont pas à l’échelle.
