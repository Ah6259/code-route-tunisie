# -*- coding: utf-8 -*-
"""UNE ADRESSE PAR LANGUE (08/11/2026, plan SEO d'Ahmed, phase 2 point 7 ; méthode de robot/langues.py de l'immobilier).

Les pages sont écrites à la main, en français ET en arabe (spans data-l="fr" / data-l="ar"), dans tools/sources/<chemin>/index.html.
Ce programme fabrique, pour chaque source :
  - <chemin>/index.html      : la page FRANÇAISE seule (textes arabes retirés), lang="fr", data-langue-fixe="fr" ;
  - ar/<chemin>/index.html   : la page ARABE seule (textes français retirés), lang="ar" dir="rtl", titre et description en arabe,
                               adresse officielle (canonical) ar/…, fichiers (style, scripts, images) pris à la racine du site ;
  - les deux pages se citent (hreflang fr / ar / x-default = fr) ; assets/page.js lit data-langue-fixe : la langue est celle de
    l'adresse, le bouton de langue mène à l'autre adresse (data-autre-langue).
Avant : Google voyait des pages « françaises » à moitié arabes (« explorées, non indexées »).
Pages qui gardent une seule adresse (comme avant, ?lang=ar) : video/ (fabriquée par tools/page_video.mjs) et relecture/ (noindex).
Le plan du site (sitemap.xml) est refait : pages françaises + pages arabes + video/, avec la date du dernier changement.

  python tools/construire.py            puis  node tools/test_site.mjs …
  python tools/construire.py --verifier : ne change rien ; « ÉCHEC » (code 1) si une page fabriquée n'est pas à jour.
ANNÉE AUTOMATIQUE (21/11/2026) : {{ANNEE}} dans une source ou dans TEXTES_AR est remplacé par l'année du jour selon la règle
de tools/annee.py (« N », ou « N-N+1 » à partir du 1er novembre). Les pages changent donc seules le 1er novembre et le 1er janvier
(robot .github/workflows/annee.yml). Chaque titre est vérifié ici avec la forme la plus longue (« 2026-2027 ») : il tiendra toujours.
Toute modification d'une page se fait dans tools/sources/, jamais dans <chemin>/index.html ni ar/ (refaits ici).
"""
import datetime as dt
import html as H
import os
import re
import sys

ICI = os.path.dirname(os.path.abspath(__file__))
RACINE = os.path.dirname(ICI)
# Textes COMMUNS du parcours d'achat (30/11/2026, Ahmed : « tous les sites ont la même chose ») : dans les sources, chaque texte commun
# (bouton « J'ai payé : envoyer la capture du reçu », « Sans capture… », numéro de commande, filet, « Nouvelle commande », étapes du
# paiement…) est un <span data-l="…" data-pc="clé"> ; la construction y écrit le texte du module commun (assets/pass-commun.js, bloc
# PARCOURS) : changer un texte = le module, jamais les sources (tools/pass_commun_textes.py, copie du module de projets-ahmed).
sys.path.insert(0, os.path.join(RACINE, "tools"))
import pass_commun_textes as PCT  # noqa: E402
PARCOURS = PCT.lire(os.path.join(RACINE, "assets", "pass-commun.js"))
# Étape de paiement COMMUNE (30/11/2026, règle § 74) : chaque <div class="paie" data-paie="…"> des sources est REFAITE d'après le module
# (bloc PAIEMENT de assets/pass-commun.js) ; seuls le montant et le motif « avant commande » viennent des sources.
PAIEMENT = PCT.lire_paiement(os.path.join(RACINE, "assets", "pass-commun.js"))
SOURCES = os.path.join(ICI, "sources")
sys.path.insert(0, ICI)
import annee as ANNEE   # noqa: E402
import lastmod   # noqa: E402  (dates honnêtes du plan du site, 25/11/2026)
VERIFIER = "--verifier" in sys.argv[1:]
DIFFERENCES = []
URL_SITE = "https://code.clicvia.com/"
NOM_AR = "قانون الطرقات تونس"
# titre et description arabes de chaque page (Google les lit ; <= 70 et <= 165 caractères, voir titre_seo / desc_seo)
TEXTES_AR = {
    "": ("قانون الطرقات تونس {{ANNEE}}: أسئلة مجانية وامتحان تجريبي",
         "راجع مجانًا الامتحان النظري لرخصة السياقة في تونس: أسئلة حسب المحور مع التصحيح ومادة القانون، امتحان تجريبي ودروس، بالعربية والفرنسية."),
    "lecons/": ("دروس قانون الطرقات تونس: 10 دروس مجانية",
                "10 دروس قصيرة ومجانية في قانون الطرقات التونسي: العلامات، الأولوية، التجاوز، السرعة، التوقف، الأضواء، الكحول، مع رسم و«ما يجب حفظه»."),
    "panneaux/": ("علامات المرور في تونس: الأشكال والألوان والمعنى",
                  "علامات المرور التونسية مرتبة حسب العائلة (خطر، منع، إلزام، إرشاد) مع معنى كل علامة ورسمها، مجانًا وبالعربية."),
    "entrainement/": ("تدريب على قانون الطرقات تونس: أسئلة حسب المحور (مجاني)",
                      "تدرّب على الامتحان النظري لرخصة السياقة: سؤال تلو الآخر مع التصحيح المفصّل ومادة القانون، 10 محاور، مجانًا وبالعربية."),
    "examen/": ("امتحان تجريبي لقانون الطرقات تونس {{ANNEE}}: 30 سؤالًا",
                "امتحان تجريبي مجاني على نمط الامتحان الرسمي: 30 سؤالًا، النتيجة فورًا مع التصحيح، سلاسل مختلفة، بالعربية والفرنسية."),
    "amendes/": ("الخطايا المرورية في تونس: سلّم 2025 والعقوبات",
                 "جدول الخطايا المرورية في تونس (قانون المالية 2025): المبالغ حسب الصنف، سحب الرخصة، الكحول، الهاتف، السرعة، وطريقة الدفع."),
    "permis/": ("اجتياز رخصة السياقة في تونس: الأصناف والملف والمراحل",
                "كيف تجتاز رخصة السياقة في تونس: أصناف الرخصة، الوثائق المطلوبة، مدرسة السياقة، الامتحان النظري والتطبيقي، الوكالة الفنية للنقل البري."),
    "a-propos/": ("كيف يعمل الموقع؟ | " + NOM_AR,
                  "كيف يعمل موقع قانون الطرقات تونس: الدروس والأسئلة والامتحان التجريبي، المصادر الرسمية، باقة الامتحان، بياناتك تبقى في هاتفك."),
    "pass/": ("باقة الامتحان: امتحانات تجريبية بلا حدود ابتداءً من 9 دنانير",
              "باقة الامتحان: امتحانات تجريبية بلا حدود، إحصائيات حسب المحور، أخطائي، قراءة الأسئلة بالصوت. 9 د لـ 7 أيام، 19 د لـ 30 يومًا، 29 د لـ 90 يومًا."),
    "pass/conditions/": ("شروط باقة الامتحان | " + NOM_AR,
                         "شروط باقة الامتحان: المدة والسعر، الدفع عبر D17 أو izi أو Flouci أو Wafacash، لا تجديد آلي، لا استرجاع للمدة المدفوعة، البيانات الشخصية."),
}
SANS_VERSION_AR = ("video/", "relecture/")       # une seule adresse (?lang=ar), comme avant

BALISE = re.compile(r"<(/?)([a-zA-Z][a-zA-Z0-9]*)\b([^>]*?)(/?)>", re.S)
VIDES = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"}


def titre_seo(t, maxi=70, suffixes=(" | Code de la route Tunisie", " | " + NOM_AR)):
    """SEO (règle commune § 56) : titre <= 70 caractères ; le suffixe « | nom du site » saute s'il fait dépasser (le suffixe arabe est
    gardé et la base coupée) ; puis coupe à un séparateur s'il reste au moins 38 caractères, sinon au dernier mot + « … »."""
    t = " ".join(str(t).split())
    if len(t) <= maxi:
        return t
    suffixe = ""
    for sfx in suffixes:
        if t.endswith(sfx):
            t, suffixe = t[:-len(sfx)].rstrip(), (sfx if sfx.endswith(NOM_AR) else "")
            break
    place = maxi - len(suffixe)
    if len(t) <= place:
        return t + suffixe
    for sep in (" : ", ": ", " — ", " (", " – ", ", ", "، "):
        i = t.rfind(sep, 0, place)
        if i >= 38:
            return t[:i].rstrip(" ,;:—-،") + suffixe
    return t[:place + 1].rsplit(" ", 1)[0].rstrip(" ,;:—-،(") + suffixe     # LANGUES.LIENS (10/12/2026) : jamais de « … »


def desc_seo(d, maxi=155):
    """Description <= 155 caractères (LANGUES.LIENS 10/12/2026 ; avant 165) : fin de la dernière phrase entière, sinon dernier mot, sans « … »."""
    d = " ".join(str(d).split())
    if len(d) <= maxi:
        return d
    coupe = d[:maxi]
    i = max(coupe.rfind(". "), coupe.rfind(" ! "), coupe.rfind(" ? "), coupe.rfind("؟ "), coupe.rfind("۔ "))
    if i >= 60:
        return coupe[:i + 1].strip()
    return coupe.rsplit(" ", 1)[0].rstrip(" ,;:—-(،") + "."


def retirer_langue(page, autre):
    """Enlève chaque élément data-l="<autre>" (et tout ce qu'il contient)."""
    sortie, i, saut = [], 0, 0
    for m in BALISE.finditer(page):
        if m.start() < max(i, saut):
            continue
        ferme, nom, attrs = m.group(1), m.group(2).lower(), m.group(3)
        if nom in ("script", "style") and not ferme:          # jamais de balise cherchée dans un script ou un style
            fin = page.find(f"</{nom}", m.end())
            saut = len(page) if fin < 0 else fin
            continue
        if ferme or f'data-l="{autre}"' not in attrs:
            continue
        sortie.append(page[i:m.start()])
        if nom in VIDES or m.group(4):
            i = m.end()
            continue
        prof, j = 1, m.end()                                   # fin de l'élément : même nom de balise, en comptant l'imbrication
        for n in BALISE.finditer(page, m.end()):
            if n.group(2).lower() != nom or n.group(4):
                continue
            prof += -1 if n.group(1) else 1
            if prof == 0:
                j = n.end()
                break
        else:
            j = len(page)
        i = j
    sortie.append(page[i:])
    # lignes vides laissées par les retraits
    return re.sub(r"\n[ \t]*\n([ \t]*\n)+", "\n\n", "".join(sortie))


def _resoudre(chemin, rel):
    parts = [x for x in chemin.split("/") if x]        # dossier de la page (chemin = "lecons/" -> ["lecons"])
    for x in rel.split("/"):
        if x in ("", "."):
            continue
        if x == "..":
            if parts:
                parts.pop()
        else:
            parts.append(x)
    return "/".join(parts) + ("/" if parts and (rel.endswith("/") or rel in ("", ".", "..")) else "")


def _plus_un_niveau(url, chemin, miroir):
    """Adresse relative vue depuis la page arabe (un dossier plus bas) : une page qui existe aussi en arabe reste dans ar/ ;
    tout le reste (style, scripts, images, données, video/, relecture/) est pris à la racine du site."""
    if not url or re.match(r"^([a-z][a-z0-9+.-]*:|//|/|#|\?)", url, re.I):
        return url
    p = url.split("#")[0].split("?")[0]
    if p == "" or p.endswith("/") or p in (".", ".."):
        cible = _resoudre(chemin, p)
        if cible in miroir:
            return url
    return "../" + url


def _reecrire_liens(page, chemin, miroir):
    def attr(m):
        nom, val = m.group(1), m.group(2)
        if nom == "srcset":
            morceaux = [s.strip() for s in val.split(",")]
            val = ", ".join(" ".join([_plus_un_niveau(s.split()[0], chemin, miroir)] + s.split()[1:]) for s in morceaux if s)
        else:
            val = _plus_un_niveau(val, chemin, miroir)
        return f'{nom}="{val}"'
    return re.sub(r'\b(href|src|srcset|action|poster)="([^"]*)"', attr, page)


ATTR_AR = re.compile(r'\sdata-ar-(alt|aria-label|title|placeholder)="([^"]*)"')


def attributs_langue(page, lang):
    """§ 73 (28/11/2026) : un texte CACHÉ (alt, aria-label, title, placeholder) s'écrit dans la source en français, suivi de sa
    traduction `data-ar-<attribut>="…"`. Page arabe : la valeur arabe remplace la française ; les deux pages : data-ar-… retiré."""
    def balise(m):
        b = m.group(0)
        trad = dict(ATTR_AR.findall(b))
        if not trad:
            return b
        b = ATTR_AR.sub("", b)
        if lang == "ar":
            for nom, val in trad.items():
                b, n = re.subn(r'(\s' + re.escape(nom) + r')="[^"]*"', lambda x: f'{x.group(1)}="{val}"', b, count=1)
                if not n:
                    raise SystemExit(f"ÉCHEC - data-ar-{nom} sans attribut {nom} : {b[:80]}")
        return b
    return re.sub(r"<[a-zA-Z][^<>]*>", balise, page)


def tete_langues(chemin, langue):
    """hreflang fr / ar / x-default ; LANGUES.LIENS (10/12/2026) : + <meta http-equiv="content-language"> (Bing le lit avant hreflang)."""
    fr, ar = URL_SITE + chemin, URL_SITE + "ar/" + chemin
    return (f'<meta http-equiv="content-language" content="{langue}">\n'
            f'<link rel="alternate" hreflang="fr" href="{fr}">\n<link rel="alternate" hreflang="ar" href="{ar}">\n'
            f'<link rel="alternate" hreflang="x-default" href="{fr}">')


def lien_autre_langue(page, chemin, langue, vers):
    """LANGUES.LIENS (10/12/2026, même réparation que Documents « BING.FR ») : Bing montrait la page d'une langue aux recherches de l'autre :
    aucun lien <a> lisible SANS script vers l'autre langue (le bouton de langue est fabriqué par assets/page.js). Lien visible (44 px,
    style .autre-langue) à la fin du <main> (la page vidéo, qui remplace le <main> de À propos, ne le garde pas) ; texte dans la langue de la page."""
    if page.count("</main>") != 1:
        raise SystemExit(f"ÉCHEC - {chemin or 'accueil'} : un seul </main> attendu (lien vers l'autre langue)")
    hl, txt = ("fr", "هذه الصفحة بالفرنسية") if langue == "ar" else ("ar", "Cette page en arabe")
    return page.replace("</main>", f'<p class="autre-langue"><a href="{vers or "./"}" hreflang="{hl}" rel="alternate">{txt}</a></p>\n</main>', 1)


# § 73 (16/12/2026, robot liens-sites de projets-ahmed) : un lien vers un AUTRE de nos sites = même langue que la page.
# Documents : arabe à la racine, français sous /fr/ ; les autres : arabe sous /ar/ ; annuaires : accueil, gouvernorats, métiers seulement.
_AR_SOUS_AR = {"clicvia.com", "immobilier.clicvia.com", "prix-eau.clicvia.com", "hygiene.clicvia.com", "concours.clicvia.com",
               "appels-offres.clicvia.com", "tendances.clicvia.com", "code.clicvia.com", "outils.clicvia.com", "voiture.clicvia.com",
               "comptes.clicvia.com", "eau.clicvia.com"}
_ANNUAIRES = {"pros.clicvia.com", "auto-ecoles.clicvia.com", "avocats.clicvia.com", "comptables.clicvia.com", "mariage.clicvia.com",
              "entreprises.clicvia.com"}


def lien_langue(url, langue, ici=""):
    import re as _re
    import urllib.parse as _up
    u = _up.urlsplit(url)
    if u.scheme != "https" or u.netloc == ici or u.query:
        return url
    p = u.path or "/"
    a, f = p.startswith("/ar/"), p.startswith("/fr/")
    if u.netloc == "documents.clicvia.com":
        if langue == "fr" and not f:
            p = "/fr" + (p[3:] if a else p)
        elif langue == "ar" and f:
            p = p[3:] or "/"
    elif u.netloc in _AR_SOUS_AR or (u.netloc in _ANNUAIRES and _re.match(r"^/(?:ar/)?(?:(?:gouvernorat|metier|chiffres)/.*)?$", p)):
        if langue == "ar" and not a:
            p = "/ar" + p
        elif langue == "fr" and a:
            p = p[3:] or "/"
    else:
        return url
    return _up.urlunsplit((u.scheme, u.netloc, p, "", u.fragment))


def liens_meme_langue(page, langue, ici=""):
    import re as _re
    return _re.sub(r'(<a\b[^>]*?\shref=")(https://[^"]+)"', lambda m: m.group(1) + lien_langue(m.group(2), langue, ici) + '"', page)


def versions(source, chemin, miroir):
    """source = page bilingue écrite à la main ; chemin = "" (accueil), "lecons/", "pass/conditions/"… Renvoie (française, arabe)."""
    m = re.search(r'<html translate="no" lang="fr" dir="ltr" data-racine="([^"]*)">', source)
    if not m:
        raise SystemExit(f"ÉCHEC - {chemin or 'accueil'} : balise <html …data-racine> attendue dans la source")
    racine = m.group(1)                                   # "" pour l'accueil, "../" pour lecons/, "../../" pour pass/conditions/
    source = PCT.remplir_paiement(source, PARCOURS, PAIEMENT)   # étape de paiement commune (module commun, § 74)
    source = PCT.remplir(source, PARCOURS)                # textes communs du parcours d'achat (module commun)
    vers_ar = racine + "ar/" + chemin                    # bouton de langue : adresse relative de l'autre version
    vers_fr = "../" + racine + chemin

    fr = attributs_langue(retirer_langue(source, "ar"), "fr")
    fr = fr.replace(m.group(0), f'<html translate="no" lang="fr" dir="ltr" data-racine="{racine}" data-langue-fixe="fr" data-autre-langue="{vers_ar}" class="ds">', 1)
    fr = fr.replace('<link rel="canonical"', tete_langues(chemin, "fr") + '\n<link rel="canonical"', 1)
    fr = lien_autre_langue(fr, chemin, "fr", vers_ar)
    fr = liens_meme_langue(fr, "fr", "code.clicvia.com")

    ar = attributs_langue(retirer_langue(source, "fr"), "ar")
    ar = _reecrire_liens(ar, chemin, miroir)
    ar = liens_meme_langue(ar, "ar", "code.clicvia.com")
    ar = lien_autre_langue(ar, chemin, "ar", vers_fr)
    ar = ar.replace(m.group(0), f'<html translate="no" lang="ar" dir="rtl" data-racine="../{racine}" data-site="{racine}" data-langue-fixe="ar" data-autre-langue="{vers_fr}" class="ds">', 1)
    # clicvia-ds (§ 91, 17/12/2026) : la page arabe précharge la police arabe commune (Noto Kufi Arabic), pas Figtree
    ar = ar.replace("assets/clicvia-ds/fonts/figtree-latin.woff2", "assets/clicvia-ds/fonts/noto-kufi-arabic.woff2", 1)
    url_ar = URL_SITE + "ar/" + chemin
    ar = re.sub(r'<link rel="canonical" href="[^"]*">', lambda x: tete_langues(chemin, "ar") + f'\n<link rel="canonical" href="{url_ar}">', ar, count=1)
    ar = re.sub(r'<meta property="og:url" content="[^"]*">', f'<meta property="og:url" content="{url_ar}">', ar, count=1)
    ar = re.sub(r'<script type="application/ld\+json">.*?</script>\n?', "", ar, flags=re.S)   # FAQ Google écrite en français : pas sur la page arabe
    titre_ar, desc_ar = (ANNEE.remplacer(x) for x in TEXTES_AR.get(chemin, ("", "")))
    if not titre_ar:
        raise SystemExit(f"ÉCHEC - {chemin or 'accueil'} : titre arabe manquant dans TEXTES_AR")
    t, d = H.escape(titre_seo(titre_ar), quote=False), H.escape(desc_seo(desc_ar))
    ar = re.sub(r"<title>.*?</title>", lambda x: f"<title>{t}</title>", ar, count=1, flags=re.S)
    ar = re.sub(r'<meta name="description" content="[^"]*">', lambda x: f'<meta name="description" content="{d}">', ar, count=1)
    ar = re.sub(r'<meta property="og:title" content="[^"]*">', lambda x: f'<meta property="og:title" content="{H.escape(titre_ar.split(" | ")[0])}">', ar, count=1)
    ar = re.sub(r'<meta property="og:description" content="[^"]*">', lambda x: f'<meta property="og:description" content="{d}">', ar, count=1)
    ar = ar.replace('<meta name="apple-mobile-web-app-title" content="Code route">', '<meta name="apple-mobile-web-app-title" content="قانون الطرقات">', 1)
    return fr, ar


def ecrire(chemin_fichier, contenu):
    dest = os.path.join(RACINE, chemin_fichier)
    ancien = open(dest, encoding="utf-8").read() if os.path.exists(dest) else None
    if VERIFIER:
        if ancien != contenu:
            DIFFERENCES.append(chemin_fichier)
        return ancien != contenu
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    if ancien != contenu:
        open(dest, "w", encoding="utf-8", newline="\n").write(contenu)
    return ancien != contenu


def pages_sources():
    chemins = []
    for dossier, _, fichiers in os.walk(SOURCES):
        if "index.html" in fichiers:
            rel = os.path.relpath(dossier, SOURCES).replace(os.sep, "/")
            chemins.append("" if rel == "." else rel + "/")
    return sorted(chemins)


def sitemap(chemins, changes):
    """Plan du site : pages françaises, pages arabes, video/ ; lastmod = aujourd'hui pour une page refaite différemment, sinon la date gardée."""
    fichier = os.path.join(RACINE, "sitemap.xml")
    anciennes = {}
    if os.path.exists(fichier):
        for loc, date in re.findall(r"<loc>([^<]+)</loc>(?:<lastmod>([^<]+)</lastmod>)?", open(fichier, encoding="utf-8").read()):
            anciennes[loc] = date
    auj = dt.date.today().isoformat()
    lignes = []
    for c in chemins + [("ar/" + c) for c in chemins] + ["video/"]:
        loc = URL_SITE + c
        date = auj if c in changes or loc not in anciennes else (anciennes[loc] or auj)
        # LANGUES.LIENS (10/12/2026) : chaque page cite ses deux langues (xhtml:link fr / ar / x-default = fr), comme son <head>
        b = c[3:] if c.startswith("ar/") else c
        alt = ("" if c == "video/" else f'\n    <xhtml:link rel="alternate" hreflang="fr" href="{URL_SITE}{b}"/><xhtml:link rel="alternate" hreflang="ar" '
               f'href="{URL_SITE}ar/{b}"/><xhtml:link rel="alternate" hreflang="x-default" href="{URL_SITE}{b}"/>\n  ')
        lignes.append(f"  <url><loc>{loc}</loc><lastmod>{date}</lastmod>{alt}</url>")
    contenu = ('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
               + "\n".join(lignes) + "\n</urlset>\n")
    # plan Google du 25/11/2026 (B.2) : date du dernier VRAI changement du contenu (empreinte gardée dans donnees/lastmod.json,
    # outil commun tools/lastmod.py) ; un ?v= ou un menu changé ne change plus la date ; une page noindex sort du plan
    contenu = lastmod.honnete(contenu, RACINE, URL_SITE, "donnees/lastmod.json", ecrire_memoire=not VERIFIER)
    ecrire("sitemap.xml", contenu)


def tient_toujours(source, chemin):
    """Une année écrite {{ANNEE}} doit tenir dans les limites de Google sous sa forme la plus longue (« 2026-2027 »)."""
    fautes = []
    longue = source.replace(ANNEE.MARQUE, ANNEE.FORME_LA_PLUS_LONGUE)
    t = H.unescape((re.search(r"<title>(.*?)</title>", longue, re.S) or [None, ""])[1])
    d = H.unescape((re.search(r'<meta name="description" content="([^"]*)"', longue) or [None, ""])[1])
    if len(t) > 60:                                       # LANGUES.LIENS (10/12/2026) : titre français <= 60, description <= 155
        fautes.append(f"titre de {len(t)} caractères avec « {ANNEE.FORME_LA_PLUS_LONGUE} »")
    if len(d) > 155 or len(d) < 40:
        fautes.append(f"description de {len(d)} caractères avec « {ANNEE.FORME_LA_PLUS_LONGUE} »")
    ta, da = TEXTES_AR.get(chemin, ("", ""))
    if len(da.replace(ANNEE.MARQUE, ANNEE.FORME_LA_PLUS_LONGUE)) > 155:
        fautes.append("description arabe > 155 caractères")
    if ANNEE.MARQUE in ta and len(titre_seo(ta.replace(ANNEE.MARQUE, ANNEE.FORME_LA_PLUS_LONGUE))) != len(ta.replace(ANNEE.MARQUE, ANNEE.FORME_LA_PLUS_LONGUE)):
        fautes.append("titre arabe coupé avec « 2026-2027 »")
    if fautes:
        raise SystemExit(f"ÉCHEC - {chemin or 'accueil'} : " + " ; ".join(fautes))


def main():
    chemins = pages_sources()
    miroir = set(chemins)
    changes = set()
    for chemin in chemins:
        source = open(os.path.join(SOURCES, chemin, "index.html"), encoding="utf-8").read()
        tient_toujours(source, chemin)
        source = ANNEE.remplacer(source)
        fr, ar = versions(source, chemin, miroir)
        if ecrire(chemin + "index.html", fr):
            changes.add(chemin)
        if ecrire("ar/" + chemin + "index.html", ar):
            changes.add("ar/" + chemin)
    # une page arabe sans source = retirée (page supprimée)
    base = os.path.join(RACINE, "ar")
    if os.path.isdir(base):
        for dossier, _, fichiers in os.walk(base, topdown=False):
            if "index.html" in fichiers:
                rel = os.path.relpath(dossier, base).replace(os.sep, "/")
                if ("" if rel == "." else rel + "/") not in miroir:
                    if VERIFIER:
                        DIFFERENCES.append(f"ar/{rel}/index.html (en trop)")
                        continue
                    os.remove(os.path.join(dossier, "index.html"))
            if not VERIFIER and dossier != base and not os.listdir(dossier):
                os.rmdir(dossier)
    sitemap(chemins, changes)
    if VERIFIER:
        if DIFFERENCES:
            print("ÉCHEC - pages fabriquées pas à jour (lancer python tools/construire.py puis envoyer) : " + ", ".join(DIFFERENCES))
            return 1
        print(f"OK - {len(chemins)} page(s) français + arabe à jour (année des titres : {ANNEE.annee_seo()})")
        return 0
    print(f"Année des titres : « {ANNEE.annee_seo()} » (tools/annee.py)")
    print(f"{len(chemins)} page(s) : français + arabe (ar/) ; {len(changes)} fichier(s) changé(s) ; plan du site refait")


if __name__ == "__main__":
    sys.exit(main())
