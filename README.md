# Code de la route Tunisie

Site gratuit pour réviser l'examen théorique du permis de conduire en Tunisie (ATTT), en français et en arabe.
Adresse prévue : https://code.clicvia.com/

> **Pas encore publié** : les questions doivent d'abord être relues par un moniteur d'auto-école.

## Ce que fait le site
- **Menu** en haut de chaque page : Leçons / Panneaux / Entraînement / Examen / Amendes / À propos.
- **Leçons** (`lecons/`, `?theme=1..10`) : cours court, vraie photo, schéma, « à retenir », article de loi, lien vers l'entraînement.
- **Panneaux** (`panneaux/`) : 31 panneaux dessinés par nous, rangés dans les 6 familles du décret 2000-150, sens FR + AR.
- **Amendes** (`amendes/`) : barème 2025 (20/40/60 DT, loi de finances 2025 art. 49), contraventions courantes (ancienne
  catégorie, **sans montant** tant que le décret de répartition n'est pas trouvé), délits, permis à points.
- **Passer le permis** (`permis/`) : catégories, âge, dossier, épreuves, validité (décret 2000-142).
- **Mes erreurs** (`entrainement/?erreurs=1`) : rejoue les questions ratées.
- **Relecture** (`relecture/`, hors menu, non indexée) : pour le moniteur, bilan envoyé par WhatsApp.
- **Accueil** : présentation, illustration, bouton « Examen blanc (30 questions) », 10 thèmes avec le nombre de questions
  et la progression, badges de confiance, avertissement « en cours de relecture », FAQ.
- **Entraînement par thème** (`entrainement/?theme=1` à `10`) : une question à la fois, une ou plusieurs bonnes réponses,
  correction immédiate avec explication et article de loi (« Source : … »), schéma pour certaines questions.
- **Examen blanc** (`examen/`) : 30 questions tirées au hasard (3 par thème), score sur 30, réussite à 24
  (**chiffres à confirmer**), résultat par thème, revue des erreurs expliquées, partage WhatsApp.
- **Comment fonctionne le site ?** (`a-propos/`) : chaque fonction expliquée, gratuit / Pass, vos données, puis texte officiel utilisé, méthode, limites connues. Mise à jour à chaque modification visible (règle § 44, test `FONCTIONS` de `tools/test_site.mjs`).
- **Votre avis** (accueil, `#avis`, lien dans le pied de page de toutes les pages) : note facultative (😀🙂😐🙁), message
  (obligatoire, 1000 caractères max), e-mail facultatif ; envoyé **seulement au clic** à Formspree (formulaire `mwlpakqj`, le même
  que le site des prix de l'eau) avec les champs cachés `site` = « Code de la route Tunisie » et `page`. Code : `assets/avis.js`.
- Progression gardée **dans le navigateur** (localStorage), jamais envoyée. Aucun serveur.

## Fichiers
| Fichier | Rôle |
|---|---|
| `assets/regles.js` | **Seul endroit** où sont écrites l'année, la date « texte vérifié le » et l'empreinte du texte officiel |
| `assets/questions.js` | Questions publiées, **fabriqué** par `tools/construire_questions.mjs` depuis `../questions/questions-v1.json` |
| `assets/page.js` | Langue FR/AR (`?lang=ar`), en-tête et pied de page communs, isolation des nombres en arabe, stockage |
| `assets/quiz.js` | Thèmes, tirage de l'examen, correction, affichage de l'entraînement et de l'examen |
| `assets/illustrations/` | Dessins SVG faits par nous : bandeau d'accueil, 10 thèmes, schémas de questions |
| `assets/lecons.js` | Les 10 leçons (texte FR/AR, sources, photo, schéma) |
| `assets/panneaux.js`, `assets/panneaux/` | Panneaux, **fabriqués** par `tools/construire_panneaux.mjs` |
| `assets/amendes.js` | Barème 2025, contraventions (sans montant), délits, montants autorisés |
| `assets/photos.js`, `assets/photos/` | Photos Wikimedia Commons + crédits (auteur, licence, lien) |
| `assets/pages.js` | Affichage propre à chaque page (aucun script dans les pages HTML : CSP) |
| `assets/protection.js` | Anti-copie légère, source ajoutée au texte copié, anti-cadre |
| `tools/test_site.mjs` | Test automatique (233 vérifications) |
| `sw.js`, `tools/test_sw.mjs` | Service worker (réseau d'abord, installation sur le téléphone) et son test |
| `assets/avis.js`, `tools/test_avis.mjs` | Section « Votre avis » (envoi Formspree) et son test (envoi simulé) |
| `tools/surveiller_source.py` | Surveillance mensuelle du texte officiel (appelé par le robot) |
| `tools/annee.py` | Année automatique des titres ({{ANNEE}} : « N », ou « N-N+1 » dès le 1er novembre) et du pied de page ; robot `annee.yml` le 1er du mois |
| `tools/captures.sh` | Captures mobiles 340/390 px, FR et AR (dossier `captures/`, non publié), via un serveur local |

## Plan de continuité

### Ce qui tourne tout seul
| Robot | Quand | Ce qu'il fait |
|---|---|---|
| `tests.yml` | à chaque envoi sur GitHub | installe jsdom, lance `node tools/test_site.mjs`, `node tools/test_sw.mjs` et `node tools/test_avis.mjs` |
| `surveillance.yml` | le 3 de chaque mois, 7h17 (Tunis) | télécharge le PDF officiel du Code de la route (transport.tn), compare sa taille et son empreinte SHA-256 ; si rien n'a changé, avance la date « texte vérifié le » ; au 1er passage d'une nouvelle année, change l'année des titres ; change le `?v=` des pages ; lance le test ; **commit** |

Le commit mensuel sert aussi de **battement de cœur** : GitHub met les robots en pause après 60 jours sans activité.
Le site lui-même n'a besoin de rien : tout se passe dans le téléphone du visiteur.

**Installation sur le téléphone** : `sw.js` (service worker) = **réseau d'abord** pour les pages et les données (le cache ne sert
que hors connexion ; `relecture/` jamais en cache) ; CSS/JS/images versionnés (?v=) = cache puis mise à jour. Si un téléphone garde
une vieille version : changer `CACHE_VERSION` dans `sw.js`.

### Ce qui alerte (issues GitHub, notification par e-mail au propriétaire du dépôt)
| Issue | Cause |
|---|---|
| « Le test automatique du site a échoué » | une modification a cassé quelque chose |
| « Le texte du Code de la route a changé : questions à revoir » | le PDF officiel a une autre taille ou empreinte |
| « Le texte du Code de la route a disparu : questions à revoir » | le PDF ne répond plus, ou ce n'est plus un PDF |
| « Le robot de surveillance a échoué » | le robot lui-même a planté (lire le journal) |

Une alerte déjà ouverte reçoit un commentaire au lieu d'une nouvelle issue (pas de doublons).

### Quoi faire si une alerte arrive
1. **Test échoué** : ouvrir le lien du journal, lire les lignes `FAIL`, corriger, relancer `node tools/test_site.mjs`
   sur le PC, renvoyer. Ne jamais laisser le site avec un test rouge.
2. **Texte changé** : télécharger le nouveau PDF, le ranger dans `../sources/` avec sa date et sa preuve
   (`../preuves conditions d'utilisation/<date>/`), comparer avec l'ancien, corriger les questions concernées
   (`../questions/questions-v1.json`, passer en `"a_verifier": true` ce qui est douteux), relancer
   `node tools/construire_questions.mjs`, puis mettre la nouvelle **taille** et la nouvelle **empreinte** dans
   `assets/regles.js`. Tant que ce n'est pas fait, la date « vérifié le » n'avance plus (c'est voulu). Fermer l'issue.
3. **Texte disparu** : vérifier à la main dans un navigateur (le site du ministère est peut-être en panne ou a déménagé).
   Si le fichier a seulement changé d'adresse, mettre la nouvelle adresse dans `assets/regles.js`.
   Si c'est une panne passagère, fermer l'issue : le robot réessaiera le mois suivant.
4. **Robot en échec** : lire le journal ; relancer à la main avec
   `gh workflow run surveillance.yml -R Ah6259/code-route-tunisie`.

### Chaque année (rien à faire)
L'année des titres (« 2026 », puis « 2026-2027 » dès le 1er novembre, puis « 2027 » le 1er janvier) et celle du © changent
seules, la date « vérifié le » au passage mensuel de la surveillance (si le texte officiel n'a pas changé). L'année change seule (robot `annee.yml`, règle de `tools/annee.py`) ; à la main si besoin : `python tools/annee.py --appliquer`.
À surveiller en janvier : la **loi de finances** peut modifier les amendes (article 83 du Code de la route ; en 2025 : article 49,
3 catégories 20/40/60 DT). Si le décret de répartition paraît : remplir `assets/amendes.js` puis lancer le test.

### Si GitHub ou le PC disparaît
Tout le site est dans ce dépôt : le cloner sur un nouveau PC suffit. Les questions sources (`../questions/`) et les
preuves (`../sources/`, `../preuves…/`) sont hors du dépôt : les garder sauvegardées (Dropbox / disque).

## Nouveautés
- 05/10/2026 : nouvelle icône ; une image pour chaque question ; taux d'alcool corrigé (0,3 g/l) ; lien vers le paiement officiel des amendes.

## Pass Examen (partie payante, 06/10/2026)
- Page : https://code.clicvia.com/pass/ (+ `pass/conditions/`). Bouton doré « Pass Examen » en haut de chaque page.
- **Gratuit** : leçons, panneaux, amendes, entraînement par thème, 1 examen blanc par jour (compté sur le téléphone).
- **Pass** : examens blancs illimités, statistiques par thème, révision de « Mes erreurs », écoute des questions.
  9 DT / 7 jours, 19 DT / 30 jours, 29 DT / 90 jours ; plus d'essai gratuit depuis le 20/10/2026 ; pas de renouvellement automatique.
- Paiement D17, izi, Flouci ou Wafacash au 24 321 390 (étape commune du module, § 74) + preuve WhatsApp ; demande par le formulaire Formspree (`mwlpakqj`).
- **Depuis le 25/11/2026 (parcours commun du Pass)** : le formulaire crée tout de suite le **numéro de commande** (même format que les
  codes d'accès) = motif du paiement ; une fois le paiement vérifié, Ahmed l'active tel quel (bouton « pass », action `paye` + code + nom +
  téléphone, recopiés de la ligne `pour_activer` de l'e-mail) et il devient le code d'accès ; le téléphone garde la commande (`pass-commande`)
  et l'essaie tout seul.
- Activation **sans PC** : dépôt privé `Ah6259/code-route-pass`, bouton « pass » (essai, paye, arret, liste) dans l'application
  GitHub ; il publie dans `donnees/pass.json` seulement l'empreinte de chaque code et sa date de fin. Mode d'emploi : README du
  dépôt privé. Fichiers : `assets/pass.js`, `pass/`, `donnees/pass.json`. Test : `node tools/test_site.mjs` (partie 5).

| Robot (dépôt privé) | Quand | Ce qu'il fait |
|---|---|---|
| `pass` | bouton | client essai / paiement / arrêt / liste, code + lien WhatsApp dans le résumé, publie les empreintes |
| `pass` | chaque nuit 03h15 | retire du site les codes expirés |
| `tests` | à chaque envoi | tests avec clients factices |

## Examen blanc : chronomètre et séries (06/10/2026)
- Chronomètre = temps écoulé (aucune durée officielle connue). « Nouvel examen au hasard » ou « Série 1 » à « Série 10 ».
- Permis à points : pas appliqué en Tunisie → questions de points retirées, leçons 7 et 10 et page Amendes corrigées.

## Nouveautés (suite)
- 06/10/2026 : Pass Examen (payant, essai gratuit) ; chronomètre et 10 séries d'examen ; permis à points signalé comme non appliqué.
- 27/10/2026 : lien vers Immobilier Tunisie (immobilier.clicvia.com) sur l'accueil (« Nos autres services gratuits ») et dans le pied de page, pour aider Google à le trouver.
