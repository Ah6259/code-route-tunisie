# Mémoire du projet — Code de la route Tunisie

## EN TOUT PREMIER (24/11/2026, problème vu par Ahmed)
- La mémoire générale, les « update workflow » et le journal de TOUS les sites sont dans le dépôt PRIVÉ **`Ah6259/projets-ahmed`**
  (le dépôt général), PAS ici. Une session ouverte sur ce seul dépôt ne voit donc pas le dernier travail d'Ahmed (le 24/11, une session
  a répondu « dernier update workflow : 22/11 » alors qu'il y en avait deux le jour même dans projets-ahmed).
- **Au début de CHAQUE session, avant de répondre quoi que ce soit** : si `../projets-ahmed` n'existe pas, le brancher
  (`add_repo` Ah6259/projets-ahmed, puis `git clone --depth 30 https://github.com/Ah6259/projets-ahmed ../projets-ahmed`) ; sinon `git pull` ;
  puis `python3 "debut de session.py" code-route` dans `../projets-ahmed` et en résumer le résultat à Ahmed.
- « Dernier workflow / dernière mise à jour » = regarder `git log` de projets-ahmed ET de ce dépôt (toutes branches), jamais un seul.

Fichier lu automatiquement par Claude Code au début de chaque session dans ce dossier.
**Dépôt PUBLIC (prévu) : rien de personnel ni de secret ici.** À tenir à jour avec README et GUIDE à chaque modification importante.

## Qui et comment travailler
- Propriétaire : Ahmed (compte GitHub `Ah6259`), débutant. Expliquer simplement, **en français**.
- **Demander l'accord d'Ahmed avant de modifier le site** (sauf s'il dit « fais »). **Demander avant d'installer un logiciel.**
- Appliquer les **règles communes à tous ses sites** : `regles communes a tous les sites.md` dans le dossier parent des projets.
- Ahmed veut un site **automatique**, qui reste en vie seul le plus longtemps possible.

## État (05/10/2026)
- Construit **localement** dans `site/`. **Pas publié, pas de dépôt GitHub, pas de commit** : les questions doivent
  d'abord être relues par un **moniteur d'auto-école**.
- Adresse prévue : https://ah6259.github.io/code-route-tunisie/ (dépôt `Ah6259/code-route-tunisie`, GitHub Pages, branche main).
- Pages : accueil, `lecons/` (`?theme=1..10`), `panneaux/`, `entrainement/` (`?theme=1..10`, `?erreurs=1` = « Mes erreurs »),
  `examen/`, `amendes/`, `permis/` (démarches, décret 2000-142), `a-propos/`, et `relecture/` (moniteur : hors menu, noindex).
  Français + arabe (`?lang=ar`). Menu commun en haut (`MENU_SITE` dans `assets/page.js`).
- Ouvert depuis le PC (file://) : `page.js` ajoute « index.html » aux liens « dossier/ » (le test le vérifie).

## Contenus ajoutés le 05/10/2026
- **Leçons** : `assets/lecons.js` (10 leçons écrites par nous, article cité, « à retenir », photo + schéma `lecon-*.svg`).
- **Panneaux** : `node tools/construire_panneaux.mjs` fabrique `assets/panneaux/*.svg` + `assets/panneaux.js` (31 panneaux,
  6 familles du décret 2000-150). Dessins faits par nous : **à comparer aux annexes A-H officielles** (pas encore trouvées).
- **Amendes** : `assets/amendes.js`. Barème 2025 **lu** : loi 2024-48, **article 49** (pas 45), JORT n° 149 : 20/40/60 DT.
  Le **décret de répartition** des contraventions n'est pas trouvé → aucun montant par infraction (seulement l'ancienne
  catégorie 2010-262, sur 5). Quand on le trouve : `decret_repartition_trouve: true` + catégorie 2025 de chaque ligne.
  `montants_autorises` = seuls montants que le test laisse afficher.
- **Photos réelles** (Wikimedia Commons, licences libres) : `assets/photos/*.webp` (≤ 150 Ko) + crédits `assets/photos.js`
  (affichés sous chaque photo et dans À propos). Preuves : `../preuves conditions d'utilisation/2026-10-05/photos/`
  (pages de licence, SHA-256, script `telecharger_photos.py`). Plaques floutées (accueil, leçon 5).
- **Permis** : jamais une photo de vrai permis. `assets/illustrations/permis-specimen.svg` = dessin SPÉCIMEN / نموذج,
  sans emblème, sans « République », sans numéro (le test le vérifie), posé sur des photos (accueil, page permis, aperçu).
- **Relecture** : `REGLES_SITE.relecture` (false = pas de bandeau). Page `relecture/` : toutes les questions + leçons,
  OK / À corriger gardé dans le navigateur, bilan WhatsApp. Lien « Signaler une erreur » (WhatsApp) sur questions et leçons.
- **Sécurité** (consigne commune) : robots.txt (Google oui, robots d'IA non, `/relecture/` non), meta `noai, noimageai`,
  CSP en meta (aucun script dans les pages : tout est dans `assets/pages.js`), `assets/protection.js` (anti-copie, source
  ajoutée au texte copié, anti-cadre).
- **Protection renforcée (07/10/2026, Ahmed : « fiches, examens, images = notre propriété »)** : filigrane SVG
  « © Code de la route Tunisie · ah6259.github.io » sur `.protege`, `figure.photo`, `.hero-visuel` ; copie BLOQUÉE dans
  le contenu protégé (presse-papiers = mention seule) ; flou (`html.cache-capture`) quand la fenêtre perd la main ou à
  « Impr. écran » (+ presse-papiers vidé) ; impression = page blanche « Contenu protégé » ; `assets/questions.js` BROUILLÉ
  (XOR + base64, décodé au chargement, par construire_questions.mjs). Limite dite à Ahmed : la capture d'un téléphone ne
  peut pas être bloquée par un site (le filigrane la signe). Preuve d'auteur : `node tools/preuve_auteur.mjs` → empreintes
  SHA-256 + COPIE de `../questions/` dans le dépôt PRIVÉ code-route-pass (`preuves-auteur/`) — à relancer et pousser après
  chaque ajout de contenu (le dossier questions/ n'est sinon que sur le PC).

## Questions
- Source : `../questions/questions-v1.json` (126 questions, hors du dossier `site/`). Format dans `../questions/LISEZ-MOI.md`.
- `node tools/construire_questions.mjs` fabrique `assets/questions.js` (à relancer après chaque modification des questions).
- **Choix de prudence** : les questions `"a_verifier": true` (8) ne sont **pas publiées du tout** (ni entraînement, ni examen).
  Quand le moniteur les valide : `"a_verifier": false`, relancer le script.
- Champ facultatif `"image"` : schéma SVG dans `assets/illustrations/` (montre la situation, jamais la réponse).
- Examen : `EXAMEN = {nb:30, parTheme:3, seuil:24}` dans `assets/quiz.js` — **chiffres à confirmer** auprès d'une auto-école.
- Une réponse compte seulement si elle est complète (toutes les bonnes cases, aucune fausse).

## Date unique
- `assets/regles.js` (`REGLES_SITE`) : année, « texte vérifié le », dernière surveillance, adresse/taille/empreinte du PDF officiel.
  **Aucune date jj/mm/aaaa ailleurs** (le test le vérifie). Titres/meta : `python tools/changer_annee.py ANCIENNE NOUVELLE`.

## Robots (.github/workflows/)
- `tests.yml` : à chaque push, test automatique ; échec → issue GitHub.
- `surveillance.yml` : le 3 du mois ; vérifie le PDF officiel (transport.tn), met à jour la date, commit (= battement de cœur) ;
  texte changé/disparu → issue « questions à revoir ». Groupe de concurrence `robots-site`.
- Détails et marche à suivre en cas d'alerte : README, « Plan de continuité ».

## Avant chaque publication / après chaque modification
1. `node tools/test_site.mjs` (255 vérifications) puis `node tools/test_sw.mjs` (service worker) et `node tools/test_avis.mjs` (Votre avis). jsdom : `npm install --no-save --no-package-lock jsdom` (une fois par PC).
1 bis. **Visiteur simulé** (règle générale du 18/10/2026, outil commun copié tel quel) : `python3 tools/visiteur_simule.py` (aussi dans tests.yml) — liens/images morts, pages à 390 px dans Chromium, et `tools/scenarios-visiteur.json` : entraînement et examen blanc répondus jusqu'au score, amendes, panneaux, 10 leçons FR + AR (toujours `lang=` dans l'adresse : la langue choisie est gardée). Jamais de « % » dans un scénario (l'outil plante). 18/10 : il a montré que « toujours cocher le 1er choix » donnait 22 / 30 (bonne réponse en 1er dans 94 questions sur 117) → `melangerChoix()` dans quiz.js mélange l'ordre des choix (test dans test_site.mjs).
2. Changer le `?v=` des fichiers `assets/` dans **toutes** les pages (le test vérifie qu'il est le même partout).
3. `bash tools/captures.sh` (ou `bash tools/captures.sh amendes`) : captures 340/390 px FR et AR dans `captures/`
   (non publié), servies par `python -m http.server 8917` (lancé par le script) — les regarder.
4. Texte arabe : nombres et mots latins isolés (`iso()`, `isoAr()`, `frac()` pour « 25 / 30 », `<bdi dir="ltr">`).
5. Image d'aperçu `assets/og-image-v4.jpg` (modèle `tools/og-image.html`, photo + carte SPÉCIMEN) : si on la change,
   **nouveau nom** (`og-image-v5.jpg`) et mettre à jour toutes les pages. Toujours en **JPEG < 250 Ko** (capture PNG puis
   conversion Pillow qualité 88) : au-delà, WhatsApp n'affiche qu'une petite vignette. L'ancien `og-image-v2.png` n'est plus utilisé.
6. Statistiques **GoatCounter** (anonymes, sans cookies, 05/10/2026) sur les 8 pages publiques, **jamais sur `relecture/`** :
   compteur partagé `https://prix-eaux-tunisie.goatcounter.com` (pages séparées par chemin) ; CSP : `script-src` + `https://gc.zgo.at`,
   `connect-src` / `img-src` + le compteur. Mentionné dans À propos. Le test le vérifie.
7. Installation sur le téléphone : `manifest.webmanifest` avec `"id": "/code-route-tunisie/"` (UNIQUE : tous les sites d'Ahmed
   partagent l'origine ah6259.github.io ; sans id, Chrome disait « cette page est déjà installée »), icônes `assets/icons/`
   (192, 512, maskable) tirées de `assets/logo.svg`. Lien sur chaque page ; vérifié par le test.
8. **Service worker** (05/10/2026, installation complète Chrome/Android + iPhone) : `sw.js` à la racine, portée `/code-route-tunisie/`,
   enregistré à la fin de `assets/page.js` (https seulement, try/catch). **Réseau d'abord** pour les pages HTML et les données (le cache
   ne sert que hors connexion ; sinon page « Hors connexion » FR+AR) ; CSS/JS/images avec `?v=` : cache puis mise à jour en arrière-plan.
   Jamais en cache : non-GET, autres origines, autres sites d'Ahmed, **`relecture/`**. Caches `code-route-tunisie-<CACHE_VERSION>`
   (on ne supprime QUE les nôtres : origine partagée). Vieille version bloquée sur un téléphone → changer `CACHE_VERSION`.
   Meta iPhone (`apple-mobile-web-app-capable`, `-title` « Code route ») sur chaque page.
   Test : `node tools/test_sw.mjs` (faux navigateur ; accepte un dossier en argument pour tester une copie sabotée).

9. **Votre avis** (05/10/2026, règle d'Ahmed : sur chacun de ses sites) : section `#avis` sur l'accueil (carte FR + AR, note 😀🙂😐🙁
   facultative, message obligatoire ≤ 1000 caractères, e-mail facultatif), lien « Votre avis » dans le pied de page (`page.js`).
   Envoi par `assets/avis.js` (fichier externe, `fetch` vers `https://formspree.io/f/mwlpakqj`, Accept JSON) seulement au clic ;
   champs cachés `site` = « Code de la route Tunisie », `page` = adresse, `_subject`, piège `_gotcha`. CSP : `connect-src` et
   `form-action` + `https://formspree.io` sur toutes les pages. Le service worker laisse passer formspree.io (autre origine, POST).
   Formspree gratuit = 50 envois/mois pour TOUS les sites (même formulaire). Test : `node tools/test_avis.mjs` (envoi simulé ;
   accepte un dossier en argument), aussi dans tests.yml.

## Reste à faire avant publication
- Relecture des 126 questions par un moniteur ; confirmer 30 questions / 24 bonnes réponses.
- Trouver le **décret** qui répartit les contraventions dans les 3 catégories de 2025 ; vérifier l'article 49 sur iort.gov.tn.
- Version arabe officielle du code.
- Annexes A à H du décret 2000-150 (modèles officiels des panneaux) : comparer nos 31 dessins.
- Démarches actuelles ATTT (inscription en ligne, contrat d'auto-école 2025) : marquées « à vérifier » sur `permis/`.
- Puis : dépôt public, GitHub Pages, Search Console + sitemap, moyen de signaler une erreur (formulaire).

## Images des questions (05/10/2026, décision d'Ahmed)
- **Chaque question publiée a une image** (comme l'examen officiel) : le test bloque la publication sinon.
- Schémas dessinés par `tools/construire_schemas.mjs` (SVG 320 × 200 dans `assets/illustrations/q-*.svg`, style du site :
  vue de dessus, bleu = votre voiture, orange = les autres, panneaux repris de `assets/panneaux/`). Le script écrit aussi le
  champ `image` dans `../questions/questions-v1.json` ; ensuite `node tools/construire_questions.mjs`, changer le `?v=` des pages.
- **Un schéma montre la situation, jamais la réponse** (pas de chiffre de vitesse, distance, points ; pas d'objet qui trahit
  la réponse). Nouvelle question = nouveau schéma dans `S` + ligne dans `ASSOC`.
- Page Examen (06/10/2026) : bandeau = dessin maison `assets/illustrations/examen-ecran.svg` (écran + boîtier 3 boutons, sans texte ni emblème) + légende FR/AR ;
  encadré `#examen-officiel` (écran, boîtier, ~30 questions, ~demi-heure « selon les guides », source non officielle). Pendant l'examen
  blanc seulement, réponses aux couleurs du boîtier : `.boitier` + `bouton-rouge/orange/vert` (A/B/C, D neutre) ; l'entraînement garde
  ses couleurs (rouge/vert = faux/juste à la correction).

## Mise à jour du 05/10/2026 (soir)
- **Icône (famille commune des 5 sites)** : un seul symbole en aplats 2-3 tons, accent doré `#F2B33D`, sans texte ni brillance (règle d'Ahmed : jamais d'effet « image IA » ni de clip-art). Ce site : **route en S avec tirets dorés**. Source = `assets/logo.svg` ; PNG 192/512 = dessin arrondi, maskable 512 et iPhone 180 = même dessin sur carré plein, symbole à 78 %. Générateur (hors dépôt) : `_claude code project/icones des sites - generateur.py`. Changer l'icône → renouveler `CACHE_VERSION` de `sw.js`.
- **« Gratuit » mis en avant** (titres Google, descriptions, aperçus de partage, manifeste), seulement là où c'est vrai. Depuis le 06/10/2026 la partie payante (Pass Examen) est visible partout (règles communes § 11).
- **Aperçus WhatsApp** : tous les sites sont réglés pareil (1200 × 630, JPEG léger). WhatsApp sur PC fait de petites vignettes : envoyer les liens depuis le téléphone (ou transférer un message préparé sur le téléphone).
- **Règle d'Ahmed : tout tourne sur internet (GitHub), sans son PC ni son intervention, « même s'il meurt ».**
- Page Amendes : lien vers le site officiel du ministère des Finances (consulter et payer ses amendes : CIN, carte de séjour, matricule fiscal, immatriculation ; reçu, SMS, centre d'appel 81 100 700).
- **Vérification des 127 questions (05/10/2026)** : rapport privé `../verification des questions 2026-10-05.md`. **Alcool corrigé : 0,3 g/l** (0 g/l stagiaires, poids lourds, transport, moniteurs ; décret gouvernemental 2016-292, confirmé par l'ISST) dans la question T7-001, la leçon, la page Amendes et l'illustration ; nouvelle question T7-013 (0 g/l stagiaires). Ceinture : obligatoire partout depuis le 27/04/2017, à l'arrière depuis le 27/01/2018 (T8-012 publiée, réponse corrigée). Téléphone : 60 DT (T7-009 réécrite). SAMU 190 et panneau « 50 » publiés. **123 questions publiées**, 4 en attente : T9-010 et T9-011 (secourisme : moniteur ou secouriste), T10-010 (feu rouge : règle en cours de changement), T10-013 (catégories d'amendes : sources contradictoires).
- 56 questions ne reposent que sur le texte officiel de 2012 (points, peines, pneus, durée du stage) : à faire relire par un moniteur ; l'alcool a montré que des règles ont changé.
- Accueil (05/10/2026, demande d'Ahmed) : raccourci « Entraînement » ajouté en tête des rubriques (6 au lieu de 5) ; les 3 badges « texte officiel / gratuit / français et arabe » retirés (inutiles, déjà dans le titre). Test mis à jour.
- Rubriques de l'accueil (05/10/2026) : images en couleur `assets/illustrations/rub-<nom>.svg` (même style que les thèmes, fond pastel), à la place des icônes au trait.
- **Carte permis (05/10/2026, décision d'Ahmed)** : le dessin SPÉCIMEN est remplacé (accueil et page Permis) par le **spécimen officiel du nouveau permis publié par l'ATTT** (données fictives « BEN FOULEN »), `assets/specimen/permis-specimen-attt.webp`, recadré et remis aux vraies proportions depuis l'image parue dans la presse le 21/02/2023. Crédit « image ATTT » affiché. **Pas de licence libre** : si l'ATTT ou le journal demande le retrait, remettre `assets/illustrations/permis-specimen.svg` (toujours utilisé dans l'image d'aperçu). Exception voulue par Ahmed à la règle « pas d'emblème de l'État » (le spécimen montre le drapeau).
- Affichage (06/10/2026) : `[hidden]{display:none!important}` vérifié par le test (écrans de l'examen et du Pass) ; **pas de faux boutons** : CSS des anciens badges retiré, et le test vérifie sur toutes les pages qu'aucune carte avec icône n'est sans lien.
- Images changées sans changer de nom : toujours ajouter `?v=` à leur adresse (sinon les téléphones gardent l'ancienne jusqu'à 10 min ou plus). Fait pour le spécimen du permis le 05/10/2026.

## Pass Examen (partie payante, 06/10/2026, accord écrit d'Ahmed)
- **Gratuit pour toujours** : leçons, panneaux, amendes, entraînement par thème, **1 examen blanc par jour** (compté sur
  l'appareil : `localStorage` `crt-examen-gratuit-v1` = jour du dernier examen gratuit TERMINÉ ; stockage impossible = permis).
- **Pass Examen** : examens blancs illimités, statistiques par thème (page examen, `#stats`), « Mes erreurs »
  (`entrainement/?erreurs=1`, réservé au Pass depuis le 06/10/2026), bouton « Écouter » (synthèse vocale du téléphone :
  promis seulement « selon votre téléphone »). **9 DT / 7 jours, 19 DT / 30 jours, 29 DT / 90 jours** (essai gratuit SUPPRIMÉ le 20/10/2026, décision d'Ahmed)
  (une fois par téléphone), pas de renouvellement automatique, aucune période payée remboursée, vendeur = « l'éditeur du site »
  (JAMAIS le nom de la société), prix non annoncés TTC.
- Pages : `pass/` (prix et avantages, bouton « Paiement » <details> D17/IZI 24 321 390, motif = numéro de commande depuis le 25/11/2026 (avant : nom + téléphone),
  bouton vert WhatsApp, « J'ai un code » `#code-acces`, formulaire Formspree `mwlpakqj`), `pass/conditions/`.
  Bouton doré « Pass Examen » dans l'en-tête (page.js, classe `entete-pass`, `.actif` = coché), gros bouton doré dans le
  bandeau de l'accueil (`#cta-pass-zone`), carte `#fin-gratuit` à la fin d'un examen gratuit, écran `#examen-utilise`.
- Code : `assets/pass.js` (chargé par TOUTES les pages juste après page.js). Code d'accès = 8 caractères sans O/0/I/1.
  `donnees/pass.json` (public) = `sel`, `tours` (100 000), `codes: [{h, fin}]` : h = PBKDF2-SHA-256(code, sel) ; fin = dernier
  jour inclus. AUCUNE donnée personnelle (le test le vérifie). Le navigateur calcule l'empreinte (crypto.subtle), garde le code
  (`crt-pass-v1`), revérifie au plus 1 fois par jour (code arrêté/expiré = effacé ; pas de réseau = gardé jusqu'à la fin).
  Rien n'est demandé au réseau si aucun code n'est gardé. sw.js : `.json` = réseau d'abord.
- **Activation** : dépôt PRIVÉ `Ah6259/code-route-pass` (dossier local `../pass (prive)/`), bouton « pass » dans l'application
  GitHub (paye 7-30-90 / offert / arret / liste ; plus d'action « essai » depuis le 20/10/2026) + nettoyage chaque nuit (3h15). Il écrit ici `donnees/pass.json` avec la clé de
  déploiement « robot-pass » (secret `CLE_SITE` du dépôt privé ; secours : `JETON_SITE`). Voir son README.
- **Limite honnête** : un code peut être partagé entre plusieurs téléphones (acceptable pour ce prix ; `arret` s'il est publié).
  Le Pass est gardé dans le navigateur : navigateur vidé = retaper le code. GitHub Pages met jusqu'à 10 min à publier un code.

## Examen blanc (06/10/2026) : chrono, séries, permis à points
- **Durée** : aucune durée officielle trouvée (décret 2000-142 muet ; un guide parle d'« environ une demi-heure »). Donc
  chronomètre = **temps écoulé** (`#chrono`), avec la phrase « L'examen officiel n'impose pas de durée connue ». Pas de compte
  à rebours tant qu'une durée officielle n'est pas trouvée. 30 questions / 24 : toujours « à confirmer ».
- **Plusieurs examens** : « Nouvel examen au hasard » (3 par thème, en évitant les questions des 2 derniers examens ;
  `ids` gardés pour les 3 derniers) + « Série 1 » à « Série 10 » (tirage fixe `serieExamen(n)`, `NB_SERIES` dans quiz.js ;
  les séries changent si on ajoute des questions). Répartition officielle par thème : inconnue (nous : 3 par thème).
- **Permis à points** : écrit dans le Code (art. 78) et le décret 2000-144 (25 points) mais **pas appliqué** ; nouveau projet
  annoncé depuis 2021 (25 points, 18 débutants), pas adopté. 6 questions de points dépubliées (`a_verifier: true` : T7-011,
  T10-001 à T10-005), T9-009 et T10-012 corrigées, leçons 7 et 10 et page Amendes réécrites. Sauvegarde :
  `../questions/questions-v1.sauvegarde-2026-10-06.json`. Détails : `../verification des questions 2026-10-05.md` (ajout du 06/10).
  **117 questions publiées**. Un test bloque toute question publiée sur les points.
- Captures Edge 500 px : la CSP interdit `eval` → les actions de capture appellent les fonctions globales directement.
- **Bouton « Partager »** (06/10/2026, demande d'Ahmed) : icône ronde `.partager` dans `.entete-boutons` de toutes les pages, juste avant le bouton de langue (page.js, FR+AR ; la règle d'affichage du bouton Pass est inchangée) ; menu de partage du téléphone (`navigator.share`), sinon WhatsApp (`wa.me`) avec l'adresse sans `#` ni `?lang` ; clic compté `partage/<page>` dans GoatCounter. Test : `boutonPartager()` dans test_site.mjs.

- **Vidéo de présentation** (06/10/2026) : `assets/video/presentation.mp4`, 1080 × 1920, + couverture et aperçu 1200 × 630 (`apercu-video.jpg`). Musique de fond : J. S. Bach, Aria des Variations Goldberg (enregistrement Musopen, CC0, Wikimedia Commons ; preuve dans le dossier privé `videos (outil)/preuves musique/`). Page **`video/`** (lecteur + gros bouton « Ouvrir le site » + Partager, og:video / og:image) : réglages `tools/page_video.json`, fabriquée par node tools/page_video.mjs (à relancer si À propos change). Le bouton « Partager » envoie un LIEN : la page vidéo + l'adresse du site dans le texte (`window.partagerLien`, bloc « vidéo de présentation » en fin du JS commun), jamais le fichier. Test `node tools/test_video.mjs`.
  Pour la refaire : `python fabriquer.py code-route` puis `python brancher_partage.py code-route` dans le dossier PRIVÉ du PC `videos (outil)/`.

- **Langue en mémoire (06/10/2026)** : la mémoire du navigateur (localStorage) est PARTAGÉE par tous les sites d'ah6259.github.io : `page.js` n'accepte que « fr » ou « ar » (sinon langue par défaut). Ne jamais écrire une autre valeur sous la clé « langue ».

- **Adresse depuis le 11/10/2026 : https://code.clicvia.com/** (domaine clicvia.com d'Ahmed, ligne DNS `CNAME code → ah6259.github.io` nuage gris, fichier `CNAME`). L'ancienne adresse ah6259.github.io/code-route-tunisie/ redirige seule. Site à la racine « / » : `BASE_SITE` de assets/page.js (sw.js, vidéo) ; GoatCounter garde le préfixe `/code-route-tunisie`. Si l'outil vidéo réécrit le bloc VIDEO_SITE, remettre `"base": BASE_SITE` et l'ORIGINE code.clicvia.com.

- **Visibilité Google (12/10/2026, règle commune § 8)** : liens vers nos autres sites en `https://<site>.clicvia.com/` (jamais `ah6259.github.io`), lien « Tous nos services » → https://clicvia.com/ dans le pied de page, `robots.txt` avec ligne Sitemap, `sitemap.xml` daté, JSON-LD sur l'accueil, clé IndexNow `377f054ba9c5ed40d6796adc8d87d1e8.txt` à la racine (ne pas supprimer : robot `indexnow` du portail). Contrôle : `node "outils visibilite/controle.mjs"` (dépôt projets-ahmed). Sitemap envoyé dans Search Console par Ahmed le 12/10/2026.

- **Google + Bing (12/10/2026)** : sitemap envoyé par Ahmed dans Google Search Console et dans Bing Webmaster Tools (site clicvia.com/), indexation de l'accueil demandée. Pour un nouveau site : mêmes gestes, voir `nouveau site - procedure.md` § 4 étape 5 (dépôt projets-ahmed).

- **Page Facebook Clicvia (12/10/2026)** : https://www.facebook.com/1327283777142447 — le robot `facebook` du dépôt du portail (`Ah6259.github.io`, `tools/facebook.mjs`, chaque jour 18h05) publie tout seul une page de ce site à son tour (titre, description et image `og:image` lus sur la page : les garder soignés). Ahmed ne publie rien à la main. Détail et dépannage : `nouveau site - procedure.md` § 4 étape 6 (dépôt projets-ahmed).

- **18/10/2026 (Pass : case du code, leçon de l'immobilier)** : sur `pass/`, la carte « J'ai un code » (`#code-acces`, champ `#code-saisie`, formulaire `#code-form`) est maintenant EN HAUT, juste sous `#pass-etat`, avant l'offre — visible quel que soit l'état du téléphone (aucun code, autre code gardé, code payé, code expiré, essai utilisé) ; un code tapé remplace l'ancien (`crt-pass-v1`). Lien « J'ai déjà un code d'accès » (`htmlLienCode()` de pass.js) ajouté sous « Mes erreurs » et sous la carte de fin d'examen gratuit (`#fin-gratuit`). Texte caché périmé « l'essai commence quand vous tapez votre code » retiré (l'essai de 2 jours est immédiat et réel). Messages « code expiré » : « ci-dessous ». Version `?v=20261018b`. Tests « Pass : … » dans test_site.mjs (5 états + remplacement du code + essai réel).

- **19/10/2026 — Visiteur simulé : contrôle des ESPACES (règle commune § 29)** : nouvelle copie commune installée, 0 anomalie, aucun défaut d'espace sur ce site.

- **20/10/2026 — Rappel de fin du Pass (demande d'Ahmed ; pas de Telegram ni d'e-mail, la page parle au client)** : `afficherRappel()` de `assets/pass.js`
  met sous l'en-tête un bandeau `#rappel-pass` (au plus 1 fois par jour, mémoire `crt-pass-rappel-v1`) : « Merci pour votre inscription ! Votre Pass
  se termine le JJ/MM/AAAA » à J-7 (Pass court de début connu — essai, code activé depuis ce jour (`depuis`) : dernier quart seulement), bouton doré
  « Renouveler mon Pass » (`pass/#offre`), lien « Donner mon avis » (`#avis` de l'accueil), croix ; après la fin (≤ 30 jours) : « terminé — merci ! » une fois.
  FR + AR, testé dans test_site.mjs (bloc `rappelPass`) ; versions 20261020c. Seuls les codes payés comptent (jamais un ancien essai).

- **20/10/2026 — Plus AUCUN essai gratuit (décision écrite d'Ahmed : « Enlève tous les essais gratuits », comme l'immobilier le 15/10)** :
  section `#essai-immediat` et bouton « Commencer mes 2 jours gratuits » retirés de `pass/`, mentions retirées (titres, descriptions, og, JSON-LD,
  conditions § 3 devenu « Durée », accueil). Un essai déjà commencé sur un téléphone (`crt-essai-v1`) va jusqu'à sa fin (`essaiActif()` gardé).
  Robot privé code-route-pass : action « essai » refusée (« plus d'essai gratuit depuis le 20/10/2026 »), retirée du bouton « pass ».
  Test : aucune page ne parle d'essai gratuit (FR + AR).

- **RÈGLE D'AHMED (25/10/2026, règle commune § 44) : la page « Comment fonctionne le site ? » (`a-propos/`, FR + AR, h1 « Comment fonctionne le site ? » / « كيف يعمل الموقع؟ ») est mise à jour à CHAQUE modification visible, dans le même envoi** (nouvelle fonction, fonction changée ou retirée). Carte `#fonctionnement` en haut de la page (à quoi sert le site, chaque fonction en une ligne, gratuit / Pass Examen, vos données, mises à jour automatiques, site indépendant), puis les sections sources / méthode / limites / photos. Liens : pied de page de toutes les pages (`page.js`, « Comment fonctionne le site ? »), accueil (`#lien-fonctionnement` sous « Comment ça marche ? » et lien du bas). **Test `FONCTIONS` dans `tools/test_site.mjs`** (repère dans le code -> phrase attendue dans la page) : une fonction présente mais non expliquée = test rouge = publication bloquée. Nouvelle fonction = une ligne dans `FONCTIONS` + son explication FR + AR. Versions 20261025a.

- **27/10/2026 — Lien vers l'immobilier (« fais » d'Ahmed, visibilité Google)** : Google n'avait enregistré aucune page d'immobilier.clicvia.com (Search Console
  via OpenSEO). Ce site, déjà bien vu par Google, y renvoie : phrase « Nos autres services gratuits : Immobilier en Tunisie… » écrite dans l'accueil
  (`.autres-services`, sous les liens du bas) + « Immobilier en Tunisie » dans le pied de page (page.js). Versions 20261027a.

- **08/11/2026 — plan SEO d'Ahmed appliqué à ce site (phase 2 ; contrôle commun `outils visibilite/controle_seo.mjs` de projets-ahmed ;
  plan : `consignes des taches/seo-code.md`)** : titres des 10 pages publiques ramenés à <= 70 caractères et descriptions à <= 165 (les
  anciens faisaient 77 à 111 et 191 à 289 : Google les coupait) ; « gratuit » gardé dans chaque titre où c'est vrai ; test « SEO : titre de
  10 à 70 caractères et description de 40 à 170 » dans test_site.mjs (289 vérifications). Reste (phase 2 point 7) : une adresse par langue
  (chaque page mêle français et arabe sous lang="fr"), méthode de robot/langues.py de l'immobilier — Code de la route est le 2e site du
  plan d'Ahmed après l'Immobilier.

- **08/11/2026 — UNE ADRESSE PAR LANGUE (plan SEO d'Ahmed, phase 2 point 7, « fais » d'Ahmed ; méthode de l'Immobilier)** : les 10 pages
  publiques (accueil, leçons, panneaux, entraînement, examen, amendes, permis, à propos, pass, pass/conditions) sont maintenant ÉCRITES
  dans `tools/sources/<chemin>/index.html` (bilingues, spans data-l comme avant) et FABRIQUÉES par `python tools/construire.py` :
  `<chemin>/index.html` = français seul (lang="fr", data-langue-fixe="fr", data-autre-langue) et `ar/<chemin>/index.html` = arabe seul
  (lang="ar" dir="rtl", titre et description arabes de `TEXTES_AR`, canonical ar/…, fichiers pris à la racine : data-racine un niveau
  plus bas, data-site = dossier des pages), hreflang fr / ar / x-default sur les deux, FAQ JSON-LD (française) retirée de la page arabe.
  **Ne plus modifier `<chemin>/index.html` ni `ar/` à la main** : modifier la source puis construire (le robot `tests` vérifie que les pages
  fabriquées sont à jour). `video/` et `relecture/` gardent une seule adresse (`?lang=ar`). `assets/page.js` : sur une page à langue fixe, la
  langue est celle de l'adresse ; le bouton de langue ouvre l'autre adresse (`data-autre-langue`, mêmes paramètres et ancre, crochet
  `window.allerVers` pour les tests) ; un ancien lien `?lang=ar` renvoie vers ar/ ; une langue gardée dans le téléphone renvoie seulement
  si le visiteur vient d'une page du site (jamais depuis Google ou un lien partagé, jamais pour un robot ni dans un cadre) ; liens des pages
  de l'en-tête / du pied / de pass.js = `window.racinePages()` (dossier des pages), fichiers = `data-racine`. Plan du site : 10 FR + 10 AR +
  video/, dates `lastmod` (date du dernier changement de chaque page). Tests : `page(…, { lang: "ar" })` ouvre ar/<chemin> ; bloc « une adresse
  par langue » (une langue par page, hreflang, canonical, titres <= 70 uniques, liens valides, bouton de langue, renvois) ; test_avis et
  test_video adaptés ; scénarios du visiteur simulé en arabe sur `ar/…`. Version `?v=20261108a`.

- **17/11/2026 — page 404 commune + liens Confidentialité / Conditions (liste des « 20 points » d'Ahmed)** : `404.html` + `404.js` à la racine
  (modèle `outils communs/page-404/` de projets-ahmed : le modifier là-bas puis `installer.py site "Code de la route Tunisie" "#1F5FA8"`) ;
  pied (assets/page.js) : liens https://clicvia.com/confidentialite/ et /conditions/ (versions ar/ sur les pages arabes) ; test_site.mjs
  bloque si la 404 ou un lien manque (pages FR et ar/) ; 404.html exclue de test_sw / test_avis (page autonome). Version `?v=20261117a`.

- **19/11/2026 — QR CODE À PARTAGER (Ahmed : « les élèves peuvent se le partager pendant leur pause au lycée »)** : carte `#qr` sur l'accueil
  (source `tools/sources/index.html`, après les thèmes) : QR noir sur blanc de https://code.clicvia.com/ (page française) ou /ar/ (page arabe),
  « code.clicvia.com » dessous, bouton « Télécharger le QR code » (PNG 1024 px, à envoyer ou imprimer). Images fabriquées par
  `python tools/qr_code.py` (segno, sur le PC ; `assets/qr/`). Ligne « QR code » dans « Comment fonctionne le site ? » (FR + AR) + FONCTIONS ;
  test « QR code à partager » (chaque langue a SON QR, fichiers présents, adresse codée). Version `?v=20261119a`. Leçon : aucune date jj/mm/aaaa
  dans un commentaire HTML (le test l'attrape).

- **21/11/2026 — mode sombre lisible (Ahmed, tous les sites)** : bloc final de `assets/style.css` : en sombre, texte foncé sur les boutons
  d'accent devenus clairs (`.btn` dont « Examen blanc » et « Télécharger le QR code », « Envoyer », menu actif, lettres des réponses), bandeau
  du haut plus foncé, `.partage` vert plus foncé, fonds blancs codés en dur -> `--carte`. Mode clair inchangé. Contrôle « contraste < 3 » : 3 -> 0.
  Version `?v=20261121a`. (`node tools/page_video.mjs` réparé le 21/11/2026 : il ne recopie plus la langue fixe de la page modèle ; test n° 7 de test_video.mjs.)
- **21/11/2026 — mode CLAIR plus lisible (accord d'Ahmed : « foncer un peu »)** : bloc clair `:root` de `assets/style.css` : `--orange` #E8731A -> #A84E0A
  (« Examen blanc (30 questions) », montants des amendes), `.partage` #1FAF5A et `.btn-wa` #1F9D55 -> #15803D. Version `?v=20261121b`. Contrôle `--clair --seuil 4.5` : 0 ; sombre : 0.

- **21-22/11/2026 — ANNÉE QUI CHANGE TOUTE SEULE + SEO (demande d'Ahmed)** : `tools/annee.py` = règle unique : du 1er janvier au 31 octobre
  « N », du 1er novembre au 31 décembre « N-N+1 » (en novembre 2026 toutes les recherches qui amènent des visiteurs contiennent « 2026 »,
  les élèves cherchent l'année suivante avant janvier). Dans `tools/sources/` et `TEXTES_AR` l'année s'écrit `{{ANNEE}}` (titres de
  l'accueil, examen, entraînement, leçons ; h1 de l'accueil) ; `tools/construire.py` la remplace et vérifie que chaque titre tient
  (≤ 70) avec « 2026-2027 ». `REGLES_SITE.annee` = année CIVILE du pied « © » (séparée de la date de vérification). Robot
  `.github/workflows/annee.yml` le 1er et le 2 de chaque mois (5h11 Tunis) : `python tools/annee.py --appliquer` (année civile, ?v= si
  regles.js change, pages FR + ar/ + plan du site), tests, enregistrement seulement si quelque chose change. `tools/changer_annee.py`
  supprimé (il modifiait les pages fabriquées, défaites ensuite par construire.py) ; `surveiller_source.py` refait maintenant les pages.
  Test test_site.mjs : même règle Python / JS sur 5 dates fixes, année des titres = règle du jour (`CODE_ROUTE_DATE=AAAA-MM-JJ` pour
  essayer une autre date), aucune année ≥ 2026 écrite en dur dans les sources ni TEXTES_AR. `python tools/construire.py --verifier` existe.
  Amendes : titre « barème 2025 » (jamais l'année future : la loi de finances peut changer les montants). SEO (Search Console : seul
  l'accueil a des affichages, position ~9 ; les autres pages « découvertes, non indexées ») : liens des rubriques écrits dans la page
  (visibles sans JavaScript), FAQ + JSON-LD « Où télécharger le code de la route en PDF ? » (texte officiel IORT 2012 sur transport.tn,
  règles changées depuis). Version ?v=20261122a.

- **24/11/2026 — E-MAIL OBLIGATOIRE dans le formulaire du Pass (règle d'Ahmed, tous les Pass)** : champ `#pass-email` (`type="email" name="email" required`)
  juste après le téléphone dans `tools/sources/pass/index.html` (FR + AR fabriqués par construire.py) ; `assets/pass.js` refuse l'envoi sans e-mail
  ou avec un e-mail invalide, l'envoie à Formspree et l'ajoute à `pour_activer` (un e-mail automatique enverra bientôt le code et les étapes du paiement).
  Conditions du Pass (données gardées) et note du formulaire mentionnent l'e-mail. Tests dans test_site.mjs (champ FR/AR, sans e-mail, e-mail invalide,
  envoi). Aucune adresse e-mail écrite dans le code (le test « aucun secret ni adresse e-mail » l'interdit). Version `?v=20261124a`.

- **25/11/2026 — PARCOURS COMMUN DU PASS (décision d'Ahmed, règle commune § 70 ; référence : `outils communs/pass-commun/CONSIGNES.md` de projets-ahmed)** :
  le code est créé AU FORMULAIRE par `assets/pass.js` (`nouveauCodeCommande()`, `crypto.getRandomValues`, MÊME alphabet et longueur que les codes
  d'accès : 8 caractères sans O/0/I/1, affiché `ABCD-EF23`) = « numéro de commande » ; envoyé à Formspree (`code`, objet de l'e-mail, ligne
  `pour_activer … ; code: ABCD-EF23`). Bloc « Dernière étape » (`#apres-pass`) : code en gros + « C'est votre numéro de commande… », 3 étapes du
  paiement (motif = le code ; en arabe 24321390 sans espaces), bouton WhatsApp pré-rempli avec le code, « Ensuite », filet « code oublié dans le
  motif ? », bouton « Nouvelle commande ». Mémoire du téléphone `pass-commande` = {code, formule, date} seulement, 60 jours : au retour sur pass/,
  bandeau « Votre commande en attente » en haut + paiement + WhatsApp, code essayé tout seul (`reprendreCommande()` : activé = Pass ouvert et clé
  effacée ; sinon « En attente de votre paiement »). Phrase « Vous le recevez aussi par e-mail » dans le code mais CACHÉE (`EMAIL_AUTO = false` :
  l'e-mail automatique n'est pas encore en service ; le test vérifie qu'elle n'est pas visible). Activation : dépôt privé code-route-pass, bouton
  « pass », action `paye` + **code** + nom + téléphone (+ jours) -> ce code est activé tel quel (mauvais format ou doublon refusés ; code seul =
  prolongation comme avant ; sans code = le robot en crée un comme avant). Conditions § 3-4-9, « Comment ça marche ? » et « Comment fonctionne le
  site ? » (FR + AR, ligne FONCTIONS « numéro de commande ») mis à jour. Tests : bloc `parcoursCommande()` de test_site.mjs (FR + AR). Version `?v=20261125a`.

- **25/11/2026 (soir, demande d'Ahmed)** : le message WhatsApp de la preuve de paiement contient le code ET le NOM (« Voici ma preuve de paiement —
  Code de la route Tunisie — code <CODE> — <nom> — <formule> » / « هذا وصل الدفع — … — الرمز <CODE> — <nom> — <formule> ») ; le nom vient du
  formulaire au moment de l'envoi, JAMAIS de la mémoire `pass-commande` (au retour, bandeau = code + formule seulement). Étiquette « E-mail » seule et
  erreur « Indiquez votre e-mail. » : la promesse « vous y recevez votre code et les étapes du paiement » (`.email-auto`, cachée) et l'erreur longue ne
  servent que si `EMAIL_AUTO = true`. Tests FR + AR (sabotage vérifié). Version `?v=20261125b`.

- **25/11/2026 — E-MAIL AUTOMATIQUE EN SERVICE (A.17, méthode `outils communs/email-clients/BRANCHER-UN-SITE.md` de projets-ahmed, modèle Alerte Concours)** :
  `assets/pass.js` : `EMAIL_AUTO = true`, `envoyerEmail()` envoie (sans attendre, jamais bloquant) au service `https://api-email.clicvia.com/inscription`
  le JSON `{ site: "code-route", langue, nom, email, code: "ABCD-EF23", formule: "30 jours - 19 DT" }` juste avant Formspree (jamais si le piège
  est rempli) -> e-mail au client (code, prix, paiement, WhatsApp, page du Pass) dans la langue de la page, Ahmed en copie. Promesses « vous y recevez
  votre code… » / « Vous le recevez aussi par e-mail » affichées ; CSP de `pass/` (+ `https://api-email.clicvia.com` dans connect-src) ; Resend cité
  (formulaire, conditions, « Comment fonctionne le site ? » FR + AR + ligne FONCTIONS). Tests : le JSON est passé au VRAI `verifier()` (worker.js +
  sites.json de projets-ahmed s'il est à côté ; sinon sauté). Retour en arrière : `EMAIL_AUTO = false`. Version `?v=20261125c`.

- **25/11/2026 — Pass : MODULE COMMUN du parcours d'achat (PASS.1, règle commune § 70.8 ; `outils communs/pass-commun/` de projets-ahmed)** :
  la page pass/ (FR + ar/) charge `assets/pass.js` (codes d'accès, Pass ouvert, rappels : inchangé), puis **`assets/pass-commun.js`** (COPIE EXACTE
  du module de projets-ahmed, empreinte `assets/pass-commun.empreinte` : NE JAMAIS LA MODIFIER ICI ; on améliore le module puis
  `python3 "outils communs/pass-commun/synchroniser.py"`), puis **`assets/pass-reglages.js`** (propre au site : nom, 3 formules + texte arabe,
  code `PASS.alphabet` / `PASS.longueur` affiché ABCD-EF23, textes du site, `pour_activer` avec `jours`, `dejaActif`, `essayerCode` = `activerCode()`,
  `passOuvert` « Votre paiement est validé… », au retour `auRetour` remonte la « Dernière étape » en haut (zone `#commande-attente` créée avant
  « J'ai un code », ligne `#cmd-attente`, titre caché), « Nouvelle commande » = `form.reset()`). Source `tools/sources/pass/index.html` : les 2 scripts
  + attributs `data-code`, `data-email-auto`, `data-etat-commande`. Ancien code du formulaire retiré de pass.js. Rien ne change pour le visiteur
  (comparaison avant / après FR + AR) ; différence voulue : e-mail automatique UNE fois par commande (même après une panne de Formspree).
  Tests : bloc « module commun du Pass » de test_site.mjs (empreinte, copie identique si projets-ahmed est à côté — variable `PROJETS_AHMED` —,
  scripts dans l'ordre, module branché), `page(…, { avant })` pour le faux réseau du retour. Version `?v=20261125d`.

- **25/11/2026 — ENCADRÉS VERS LE PASS + CLICS COMPTÉS (décision d'Ahmed : amener vers la page d'achat, PAS DE GRATUITÉ : aucun essai ni formule gratuite, prix inchangés ; modèle Alerte Concours)** :
  CR.1 : encadré `#encadre-pass` (`<!--encadre-pass-->…<!--/encadre-pass-->`, sources `tools/sources/lecons|panneaux|amendes/index.html`) : « Testez-vous en conditions
  réelles : examens blancs illimités avec le Pass Examen (dès 9 DT) » / « اختبر نفسك في ظروف حقيقية… », vrai bouton `.btn` « Voir le Pass Examen » -> `../pass/`
  (reste dans ar/ sur une page arabe), prix 9/19/29 DT ; leçons : juste sous `#lecon` (fin de chaque leçon) ; caché si un Pass est actif. Le bouton doré caché de
  l'en-tête reste comme avant (CR.2 non demandé). C.1 : `assets/page.js` compte chaque clic vers pass/ (FR ou ar/, jamais depuis pass/) en ÉVÉNEMENT GoatCounter
  `/code-route-tunisie/clic/<nom>` (seulement si `goatcounter.count` existe) : nom = `data-clic` (pass-lecon, pass-panneaux, pass-amendes, pass-accueil = questions de
  l'accueil, pass-a-propos) sinon l'endroit (pass-entete, pass-pied, pass-fin-examen, pass-examen-du-jour, pass-erreurs, pass-renouveler, pass-autre) ; `window.nomClicPass`.
  « Comment fonctionne le site ? » FR + AR + 2 lignes FONCTIONS ; bloc « 2 bis » de test_site.mjs (+ sabotages vérifiés) ; test des amendes : prix du Pass exclus.
  Version `?v=20261125g` (relecture/ aussi).

## 25/11/2026 — plan Google (B.2 + B.3, « fais » d'Ahmed après la chute Google d'octobre)
- **lastmod HONNÊTE** : `sitemap()` de tools/construire.py passe le plan par `tools/lastmod.py` (outil COMMUN, copié tel quel) : date du
  dernier VRAI changement du contenu de chaque page (empreinte du titre, de la description, du texte et des images, SANS menus, pied,
  scripts, ?v= ni dates) gardée dans `donnees/lastmod.json` (à enregistrer avec les pages) ; page noindex = hors du plan. Test :
  `python3 tools/test_lastmod.py donnees/lastmod.json` (dans tests.yml ; données inventées + vrai plan ; vérifié par sabotage).
- **Accueil** : partie « L'examen du code de la route en Tunisie » (3 courts paragraphes FR + AR, faits de la page Permis, décret 2000-142),
  lisible sans JavaScript.

## 28/11/2026 — encadrés vers le Pass sur Entraînement et Permis (audit en ligne § 71, « fais tout » d'Ahmed ; pas de gratuité, prix inchangés)
- `tools/sources/entrainement/index.html` : encadré `#encadre-pass` juste sous `#quiz` : « Prêt pour l'examen ? Examens blancs illimités dans les conditions
  réelles avec le Pass Examen (dès 9 DT) » / « مستعد للامتحان؟ … », bouton « Voir le Pass Examen » -> `../pass/`, `data-clic="pass-entrainement"`, prix 9/19/29 DT.
  Caché si un Pass est actif ET sur l'écran « Mes erreurs » réservé au Pass (`#erreurs-pass`, qui présente déjà le Pass : `rendreEntrainement()` de quiz.js).
- `tools/sources/permis/index.html` : même encadré sous l'étape « 3. L'examen » (avant l'étape 4) : « Préparez l'épreuve du code : examens blancs illimités avec
  le Pass Examen (dès 9 DT) » / « استعد لاختبار الكود: … », `data-clic="pass-permis"`.
- `examen/` : rien ajouté (fonction payante elle-même ; ses liens vers pass/ — `#examen-utilise`, `#fin-gratuit` — étaient déjà comptés par endroit).
- page.js : titres GoatCounter des 2 nouveaux noms ; « Comment fonctionne le site ? » FR + AR + ligne FONCTIONS ; bloc « 2 bis » de test_site.mjs étendu
  (texte par page et langue, place dans la page, visible / caché avec Pass, caché sur « Mes erreurs », clic compté FR + AR, rien sans GoatCounter) ;
  7 sabotages vérifiés. Version `?v=20261128a` (relecture/ aussi).

## 29/11/2026 — une page = une seule langue, y compris les textes CACHÉS (règle commune § 73, « corrige maintenant » d'Ahmed)
- Défauts vus par `controle_seo.mjs` : pages `ar/` avec des alt français (« Autoroute en Tunisie… » de l'accueil, « Dessin : écran d'examen… »
  d'examen/, « Spécimen officiel du nouveau permis… » de l'accueil et de permis/) et `title` / `aria-label` « Voir comment faire » (« ? » du paiement, pass/).
- Mécanisme : dans `tools/sources/`, un texte caché (alt, aria-label, title, placeholder) s'écrit en français suivi de `data-ar-<attribut>="…"` ;
  `attributs_langue()` de tools/construire.py met la valeur arabe sur la page `ar/` et retire `data-ar-…` des deux pages. Jamais « FR · AR ».
- Test « une seule langue aussi dans les textes CACHÉS (§ 73) » de tools/test_site.mjs : TOUTES les pages construites (.html hors tools/) —
  <title> (page et SVG), alt, aria-label, title, placeholder, meta description / og / twitter ; page non arabe : aucune lettre arabe hors lang="ar"
  et bouton de langue ; page arabe : aucune phrase française ; aucun data-ar-… laissé. Vérifié par sabotage. Aucun asset changé (pas de ?v= nouveau).

## 30/11/2026 — textes COMMUNS du parcours d'achat (Ahmed : « tous les sites ont la même chose ; on modifie à UN endroit »)
- Bouton « J'ai payé : envoyer la capture du reçu », phrase « Sans capture… », numéro de commande, « Vous le recevez aussi par e-mail », filet « code oublié »,
  « Nouvelle commande », étapes du paiement D17 / IZI et message WhatsApp : écrits UNE fois dans le bloc `PARCOURS` du module commun
  (`outils communs/pass-commun/pass-commun.js` de projets-ahmed, copie `assets/pass-commun.js`). Ici : seulement des éléments `data-pc="<clé>"` dont le
  texte est écrit à la construction (`tools/pass_commun_textes.py|.mjs`, COPIES du module : ne pas les modifier ici) et réécrit par le module ; bouton de
  preuve `href="https://wa.me/21624321390"` sans message (le module l'écrit). **Modifier un de ces textes = le module, puis `synchroniser.py`,
  reconstruire, tests, envoyer** (robot `pass-commun.yml`). Le test du site (`verifierSite`) refuse un texte commun écrit à la main ou différent du module.

## 30/11/2026 — Étape de paiement : nouveau modèle (module commun, règle § 74)
- L'étape de paiement des Pass / Alertes est maintenant ÉCRITE PAR LE MODULE COMMUN (bloc `PAIEMENT` de `assets/pass-commun.js`, copie du module de
  projets-ahmed) : 4 applications sur une ligne (D17, izi, Flouci, Wafacash, logo complet + « Ouvrir › », Google Play ; App Store sur iPhone),
  « ? » jaune animé sur D17 et izi (écran de transfert de CETTE application : `assets/paiement/transfert2-d17.svg` / `transfert2-izi.svg`,
  vérifiés sur les captures d'Ahmed du 30/11), « Faites un transfert : » puis « Numéro : [24 321 390] » et « Montant : [prix] » en cases jaunes
  sur deux lignes, « Motif : [CODE] (n° de commande) », nouvelle phrase de confiance (4 applications). Après une commande, le montant devient
  celui de la formule choisie. Plus de « ? » sous le montant, ni « Sur iPhone : … », ni « Dans D17 : Transfert d'argent… ».
- Balisage : `etape_paiement` / `etapePaiement` de `tools/pass_commun_textes.py|.mjs` (COPIES du module) ; ici seulement le MONTANT et le MOTIF
  « avant commande » propres au site. Style : bloc `/*PAIEMENT-COMMUN-DEBUT*/ … /*PAIEMENT-COMMUN-FIN*/` à la fin de `assets/style.css` ; images :
  `assets/paiement/` (logos WebP, PNG de l'e-mail `email-*.png`, écrans) — tous recopiés par `synchroniser.py` : NE JAMAIS LES MODIFIER ICI.
- Garde-fou : le test du site (`verifierSite`) refuse une étape écrite à la main ou différente du module, un style ou un logo différent du module.
  Améliorer l'étape = le module (projets-ahmed), puis `synchroniser.py`, reconstruire, tests, envoyer (robot `pass-commun.yml`).
- Sources HTML (`tools/sources/pass/index.html`) : chaque `<div class="paie" data-paie="…">` est REFAIT d'après le module par `construire.py`
  (`PCT.remplir_paiement`) ; seuls le montant et le motif « avant » des sources sont gardés. Version `?v=20261130c`.

## 05/12/2026 — DESIGN.1 (§ 77, même amélioration que voiture.clicvia.com)
- Contrôle commun `audit_accueils.mjs` : avant, liens du pied à 21 px (D6) et menu du haut qui défile sans signe (D5, aussi sur PC) ; après : 0 défaut (FR et ar/, 390 et 1280 px).
  Bloc « DESIGN.1 » avant le bloc PAIEMENT-COMMUN d'assets/style.css (`footer nav a{min-height:44px}`, `.deborde-fin` estompé au bout, aussi en arabe) et avant le bloc vidéo
  d'assets/page.js (classe `deborde-fin` sur `.menu .wrap`). Test « DESIGN.1 » de tools/test_site.mjs (vérifié par sabotage). Version ?v=20261205a (relecture/ et video/ aussi).
  Rappel : jamais de date jj/mm/aaaa dans un commentaire d'assets/ (le test l'attrape).

## 06/12/2026 — « Plus de confiance » sur le Pass (étude « Pass sans achat » d'Ahmed ; EN LIGNE le 06/12/2026, tests verts)
- Vendeur nommé dans l'étape de paiement (module commun, texte `paieVendeur` : « Vendu par Clicvia (clicvia.com), éditeur de sites web en Tunisie »).
- Filigrane des images : « © Code de la route Tunisie · code.clicvia.com » (avant : ah6259.github.io) ; test « filigrane : adresse ».
- pass/ : formulaire « Inscription » juste sous l'offre (avant « Comment ça marche ? ») ; « J'ai un code » reste en haut ; test « formulaire d'achat juste sous l'offre ».
  À 390 px : formulaire à 1 476 px au lieu de 1 937 (FR), 1 436 au lieu de 1 890 (AR). Version ?v=20261206b.
- Cartes de prix 9 / 19 / 29 DT = vrais boutons (`button.tarif[data-choisir-formule]`, module commun `cartesFormules`) : elles cochent la même formule du
  formulaire, se marquent choisies (aria-pressed, bordure dorée qui suit), amènent au formulaire ; test « les 3 cartes de prix sont de vrais boutons » (FR + AR).
- « Comment ça marche ? » COMPACT (règle commune § 66.6, Ahmed 06/12/2026) : `section.comment-pass` > `details.comment-pli` replié, titre + pastille « N étapes » ;
  style en fin d'assets/style.css (avant PAIEMENT-COMMUN) ; test « compact (§ 66) » (vérifié par sabotage).

## 06/12/2026 — accueil et page Examen allégés (captures d'Ahmed ; EN LIGNE le 06/12/2026)
- Accueil (`tools/sources/index.html`) : H1 « Code de la route Tunisie {{ANNEE}} : réussissez votre examen du premier coup » / « قانون الطرقات تونس: انجح في امتحان الكود من أول مرة » (raccourci le 16/12/2026, TITRES.COURTS § 93 : « Code de la route Tunisie, » / « examen {{ANNEE}} » (2 lignes à 360-390 px) ; « قانون الطرقات تونس، » / « انجح في امتحان الكود ») ; paragraphe d'intro retiré.
- examen/ (`assets/quiz.js`) : « Comment se passe l'examen blanc ? » SOUS les séries et « Comment se passe l'examen officiel ? » en `details.carte.compact` repliés ;
  pendant l'examen (`body.examen-en-cours`) le bandeau du haut et l'écran d'accueil sont cachés ; phrase sous la photo de la question retirée (gardée en entraînement) ;
  « 1/30 » (`.q-num`) sur la ligne du chrono (`.droite-chrono`). Tests dans test_site.mjs (425). Version 20261206a.

## 10/12/2026 — LANGUES.LIENS (Bing montrait une langue pour les recherches de l'autre ; même réparation que Documents « BING.FR »)
- Cause : le <head> était juste (hreflang, canonical, lang) mais aucune page n'avait de lien <a> lisible SANS script vers l'autre langue
  (bouton fabriqué par assets/page.js) ; ni `<meta http-equiv="content-language">`, ni xhtml:link dans le plan ; titres français jusqu'à 70,
  descriptions jusqu'à 169.
- Réparation (générateur `tools/construire.py`) : `tete_langues(chemin, langue)` ajoute content-language ; `lien_autre_langue()` met
  `<p class="autre-langue"><a href hreflang rel="alternate">` à la fin du <main> (texte dans la langue de la page ; la page vidéo ne le garde
  pas) ; plan du site avec xmlns:xhtml + xhtml:link fr / ar / x-default ; `tient_toujours()` bloque un titre français > 60 ou une description
  > 155 (fr et ar, avec « 2026-2027 ») ; titre_seo / desc_seo sans « … ». Titres et descriptions raccourcis dans tools/sources/ ; style
  `.autre-langue` (44 px) ; `?v=20261210l`.
- Test qui bloque (test_site.mjs « LANGUES.LIENS », vérifié par sabotage du générateur). Contrôle en ligne :
  `python "outils visibilite/liens_langues.py" code --pages 4` (projets-ahmed) -> « LIENS LANGUES : OK ».
- **§ 60 (10/12/2026) : scripts en `defer`** dans toutes les pages de `tools/sources/` (ils se chargeaient un par un dans <head> : accueil 3,7 s en local, 5 à 21 s en ligne -> 1,9 s). Nouveau script = `<script src="…" defer></script>` ; test « § 60 » de tools/test_site.mjs.

## 15/12/2026 — COMPTEUR.TOUS : 2 appareils au plus par code (§ 77, oui d'Ahmed)
- Compteur GRATUIT https://pass-compteur.clicvia.com (projets-ahmed : `outils communs/pass-compteur/`) appelé par le module commun (`PassCommun.compteur`, version 2026-12-15a) depuis le bloc « COMPTEUR.TOUS » de `assets/pass.js` : à l'activation d'un code (refusé = rien gardé, message « déjà utilisé sur 2 appareils » / « bloqué pour 7 jours ») et à chaque revérification (refusé / bloqué = code effacé de l'appareil) ; Pass de 24 h compté par le réglage `compteur` de `pass-reglages.js`. Envoyé : début de l'empreinte du code + numéro d'appareil au hasard + formule. Panne = Pass ouvert. Module chargé à la demande sur les pages sans lui. CSP `connect-src` + `https://pass-compteur.clicvia.com` sur toutes les pages qui chargent pass.js (test). Ligne dans « Comment fonctionne le site ? ».
- **Design system commun clicvia-ds (§ 91, lot 3, 17/12/2026)** : `assets/clicvia-ds/` = copie du module de projets-ahmed (JAMAIS modifiée ici :
  `python "outils communs/design-system/synchroniser.py" --site code-route`). Pages : `<html class="ds">` (ajouté par construire.py ; relecture/ à
  la main), module chargé juste avant style.css (même `?v=`), police hébergée (Noto Kufi Arabic préchargée sur les pages arabes), plus de Google
  Fonts (CSP `font-src 'self'`). Couleur du site = `--p` (bleu, clair en sombre) ; arrondis / ombres / polices = jetons `--ds-*` ; sélecteur
  de langue commun `.ds-langues` « Fr | ع » (page.js) ; pied `.ds-pied` signé Clicvia. Test « clicvia-ds (§ 91) » dans test_site.mjs.
