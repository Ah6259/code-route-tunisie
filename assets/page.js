/* Langue (français / arabe), en-tête (menu + bouton doré « Pass Examen », voir pass.js) et pied de page communs, bandeau de relecture, liens hors ligne,
   crédits des photos, boutons « Signaler une erreur », petites fonctions partagées. */
// Date, année et mode relecture : viennent UNIQUEMENT de assets/regles.js (REGLES_SITE), chargé avant ce fichier.
const MAJ = REGLES_SITE.verifie_le, ANNEE = REGLES_SITE.annee, RELECTURE = REGLES_SITE.relecture === true;

// Menu commun (en-tête) : une seule liste pour toutes les pages (le test vérifie que chaque lien mène à une page existante)
const MENU_SITE = [
  ["lecons/", "Leçons", "الدروس"],
  ["panneaux/", "Panneaux", "العلامات"],
  ["entrainement/", "Entraînement", "التدريب"],
  ["examen/", "Examen", "الامتحان"],
  ["https://auto-ecoles.clicvia.com/", "Auto-écoles", "مدارس السياقة", "assets/illustrations/rub-auto-ecole.svg"],  // notre annuaire (demande d'Ahmed)
  ["https://voiture.clicvia.com/", "Ma voiture", "مواعيد سيارتك", "assets/illustrations/rub-ma-voiture.svg"],  // notre site Ma voiture (octobre 2026 : liens dans les deux sens)
  ["amendes/", "Amendes", "الخطايا"],
  ["a-propos/", "À propos", "من نحن"]
];

// La mémoire du navigateur est PARTAGÉE par tous les sites d'ah6259.github.io : n'accepter que « fr » ou « ar »
// (le site des conférences gardait « en » → textes tous cachés)
(function () {
  const html = document.documentElement;
  const racine = html.dataset.racine || "";                      // dossier des fichiers (style, scripts, images)
  // UNE ADRESSE PAR LANGUE (novembre 2026, tools/construire.py) : la page française est à son adresse, la page arabe dans ar/.
  // Sur ces pages (data-langue-fixe), la langue est celle de l'ADRESSE : le bouton de langue ouvre l'autre adresse
  // (data-autre-langue) ; un ancien lien « ?lang=ar », ou un visiteur venu d'une page du site qui avait choisi l'autre langue,
  // est renvoyé vers la bonne adresse. Jamais pour un robot (Google, visiteur simulé) ni dans un cadre.
  // video/ et relecture/ gardent une seule adresse (?lang=ar) et l'ancien bouton qui change la page sur place.
  const FIXE = html.dataset.langueFixe === "fr" || html.dataset.langueFixe === "ar" ? html.dataset.langueFixe : "";
  const site = html.dataset.site !== undefined ? html.dataset.site : racine;   // dossier des PAGES (ar/… sur une page arabe)
  window.racinePages = () => site;
  let langue = "fr", gardee = "";
  try { gardee = /^(fr|ar)$/.test(localStorage.getItem("langue") || "") ? localStorage.getItem("langue") : ""; } catch (e) {}
  langue = gardee || ((navigator.language || "").startsWith("ar") ? "ar" : "fr");
  const demande = new URLSearchParams(location.search).get("lang");
  if (demande === "ar" || demande === "fr") langue = demande;
  const aller = (l) => {                                          // autre adresse de la même page, mêmes paramètres, même ancre
    const q = new URLSearchParams(location.search); q.delete("lang");
    const u = html.dataset.autreLangue + (q.toString() ? "?" + q : "") + location.hash;
    if (window.allerVers) return window.allerVers(u);            // pour les tests
    try { location.replace(u); } catch (e) {}
  };
  if (FIXE) {
    let robot = false;
    try { robot = navigator.webdriver === true || window.top !== window.self; } catch (e) { robot = true; }
    const duSite = (document.referrer || "").indexOf(location.origin + "/") === 0;
    const voulue = (demande === "ar" || demande === "fr") ? demande : (duSite ? gardee : "");
    langue = FIXE;
    if (voulue && voulue !== FIXE && !robot) aller(voulue);
  }

  window.T = (fr, ar) => html.lang === "ar" ? ar : fr;

  function rubriqueActuelle() {
    const m = location.pathname.match(/\/(lecons|panneaux|entrainement|examen|amendes|a-propos|permis|relecture)\/(index\.html)?$/);
    return m ? m[1] + "/" : "";
  }

  // sélecteur de langue commun clicvia-ds (§ 91, lot 3, décembre 2026) : « Fr | ع » ; la langue de la page est marquée (aria-current), l'AUTRE
  // (class="langue", vrai lien vers l'autre adresse) change de langue ; au téléphone, seule l'autre langue reste visible (44 px)
  function langues() {
    const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const autre = FIXE ? (html.dataset.autreLangue || "") : "?lang=" + (html.lang === "ar" ? "fr" : "ar");
    const lien = (l, court, long) => html.lang === l
      ? `<a aria-current="true" href="${esc(location.pathname)}" hreflang="${l}" lang="${l}" title="${long}">${court}</a>`
      : `<a class="langue" href="${esc(autre)}" hreflang="${l}" lang="${l}" title="${long}">${court}</a>`;
    return `<nav class="ds-langues" aria-label="${T("Langue", "اللغة")}">${lien("fr", "Fr", "Français")}${lien("ar", "ع", "العربية")}</nav>`;
  }
  function cadre() {
    const e = document.getElementById("entete");
    const actuelle = rubriqueActuelle();
    if (e) e.innerHTML = `
      ${RELECTURE ? `<div class="bandeau-relecture" id="bandeau-relecture"><div class="wrap">
        <b>${T("Version de relecture", "نسخة للمراجعة")}</b> — ${T("en cours de vérification par un moniteur d'auto-école. Merci de signaler toute erreur.", "قيد التثبت من قبل مدرّب سياقة. شكرًا على الإعلام بأي خطأ.")}
        <a href="${racine}relecture/">${T("Tout relire", "مراجعة الكل")} ›</a></div></div>` : ""}
      <div class="wrap haut-entete">
        <a class="logo" href="${site || "./"}">
          <img class="logo-mark" src="${racine}assets/logo.svg" alt="" width="34" height="34">
          <span class="logo-nom">${T("Code de la route Tunisie", "قانون الطرقات تونس")}
            <small>${T("Révision gratuite du permis", "مراجعة مجانية لرخصة السياقة")}</small></span>
        </a>
        <div class="entete-boutons">
          ${/\/pass\//.test(location.pathname) || (typeof accesExamen === "function" && accesExamen() !== "gratuit") ? `<a class="entete-pass${typeof passActif === "function" && passActif() ? " actif" : ""}" href="${racine}pass/"><span class="long">${T("Pass Examen", "باقة الامتحان")}</span><span class="court">${T("Pass", "الباقة")}</span></a>` : ""}
          <button class="partager" type="button" aria-label="${T("Partager cette page", "شارك هذه الصفحة")}" title="${T("Partager", "شارك")}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/></svg></button>
          ${langues()}
        </div>
      </div>
      <nav class="menu" aria-label="${T("Menu", "القائمة")}"><div class="wrap">${MENU_SITE.map(([h, fr, ar, ico]) => /^https:/.test(h)
        ? `<a class="menu-annuaire" href="${T(h, h + "ar/")}" data-lien="${h.split("//")[1].split(".")[0]}@menu">${ico ? `<img src="${racine}${ico}" alt="" width="20" height="20">` : ""}${T(fr, ar)}</a>`
        : `<a href="${site}${h}"${h === actuelle ? ' aria-current="page"' : ""}>${T(fr, ar)}</a>`).join("")}</div></nav>`;
    const p = document.getElementById("pied");
    if (p) p.innerHTML = `
      <div class="wrap">
        <a class="ds-signature" href="${T("https://clicvia.com/", "https://clicvia.com/ar/")}" rel="noopener">Clicvia</a>
        <div class="pied-logo"><img src="${racine}assets/logo.svg" alt="" width="24" height="24"> ${T("Code de la route Tunisie", "قانون الطرقات تونس")}</div>
        <nav>
          <a href="${site}lecons/">${T("Leçons", "الدروس")}</a>
          <a href="${site}panneaux/">${T("Panneaux", "العلامات")}</a>
          <a href="${site}entrainement/">${T("Entraînement par thème", "تدريب حسب المحور")}</a>
          <a href="${site}entrainement/?erreurs=1">${T("Mes erreurs", "أخطائي")}</a>
          <a href="${site}examen/">${T("Examen blanc", "امتحان تجريبي")}</a>
          <a href="${site}amendes/">${T("Amendes et sanctions", "الخطايا والعقوبات")}</a>
          <a href="${site}permis/">${T("Passer le permis", "اجتياز رخصة السياقة")}</a>
          <a href="${site}a-propos/">${T("Comment fonctionne le site ?", "كيف يعمل الموقع؟")}</a>
          <a href="${site}pass/">${T("Pass Examen", "باقة الامتحان")}</a>
          <a href="${site}#avis">${T("Votre avis", "رأيك")}</a>
        <a href="${T("https://immobilier.clicvia.com/", "https://immobilier.clicvia.com/ar/")}">${T("Immobilier en Tunisie", "العقارات في تونس")}</a>
        <a href="${T("https://clicvia.com/", "https://clicvia.com/ar/")}" rel="noopener" target="_blank">${T("Tous nos services", "كل خدماتنا")}</a>
        <a href="${T("https://clicvia.com/confidentialite/", "https://clicvia.com/ar/confidentialite/")}" rel="noopener" target="_blank">${T("Confidentialité", "الخصوصية")}</a>
        <a href="${T("https://clicvia.com/conditions/", "https://clicvia.com/ar/conditions/")}" rel="noopener" target="_blank">${T("Conditions d'utilisation", "شروط الاستعمال")}</a>
        </nav>
        <p>${T(`Sources : Code de la route (loi n° 99-71 du 26 juillet 1999) et ses décrets d'application, recueil officiel de l'IORT (édition 2012) publié sur transport.tn ; loi de finances 2025 (JORT n° 149). Texte vérifié le ${MAJ}.`,
               `المصادر: مجلة الطرقات (القانون عدد ${iso("99-71")} المؤرخ في 26 جويلية 1999) ونصوصها التطبيقية، المجموعة الرسمية للمطبعة الرسمية (طبعة 2012) المنشورة على ${iso("transport.tn")}؛ قانون المالية لسنة 2025 (الرائد الرسمي عدد 149). تم التثبت من النص في ${iso(MAJ)}.`)}</p>
        <p>${T("Photos : Wikimedia Commons, auteurs et licences indiqués sous chaque photo et dans « À propos ». Dessins et schémas : faits par nous.",
               "الصور: ويكيميديا كومنز، مع ذكر المؤلف والرخصة تحت كل صورة وفي صفحة «من نحن». الرسوم: من إنجازنا.")}</p>
        <p>${T("Site non officiel, sans lien avec l'ATTT ni avec le ministère du Transport. Les noms, marques et logos cités appartiennent à leurs propriétaires. Votre progression reste dans votre téléphone.",
               "موقع غير رسمي، لا علاقة له بالوكالة الفنية للنقل البري ولا بوزارة النقل. الأسماء والعلامات المذكورة ملك لأصحابها. تقدّمك يبقى في هاتفك.")}</p>
        <p>© ${ANNEE} Code de la route Tunisie — ${T("tous droits réservés. Reproduction des leçons, questions et dessins interdite.", "جميع الحقوق محفوظة. يُمنع نسخ الدروس والأسئلة والرسوم.")}</p>
      </div>`;
    document.querySelectorAll(".langue").forEach(b =>
      b.addEventListener("click", ev => (ev && ev.preventDefault && ev.preventDefault(), 0) || FIXE ? aller(FIXE === "ar" ? "fr" : "ar") : appliquer(html.lang === "ar" ? "fr" : "ar")));
    // bouton Partager (demande d'Ahmed) : menu de partage du téléphone, sinon WhatsApp avec le lien de la page
    document.querySelectorAll(".partager").forEach(b => b.addEventListener("click", async () => {
      const url = location.href.split("#")[0].replace(/[?&]lang=(fr|ar)/, ""), titre = document.title.split(" | ")[0];
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "partage" + location.pathname.replace(/^\/code-route-tunisie\//, "/"), title: "Partage", event: true }); } catch (e) {}
      return window.partagerLien();
    }));
    document.querySelectorAll("[data-maj]").forEach(x => x.textContent = MAJ);
    document.querySelectorAll("[data-annee]").forEach(x => x.textContent = ANNEE);
  }

  function appliquer(l) {
    if (FIXE) l = FIXE;                                           // page à une langue : jamais changée sur place
    html.lang = l; html.dir = l === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem("langue", l); } catch (e) {}
    cadre();
    document.dispatchEvent(new Event("langue"));
    liensHorsLigne(document);
  }
  document.addEventListener("DOMContentLoaded", () => {
    appliquer(langue);
    // Pages ouvertes depuis le PC (file://) : les liens changent au fil des écrans -> on les corrige à chaque changement
    if (location.protocol === "file:" && window.MutationObserver)
      new MutationObserver(() => liensHorsLigne(document)).observe(document.body, { childList: true, subtree: true });
  });
})();

/* Ouverture du site depuis le PC (file://) : « dossier/ » n'ouvre pas index.html -> on l'ajoute.
   « entrainement/?erreurs=1 » devient « entrainement/index.html?erreurs=1 ». En ligne (https), rien ne change. */
function lienFichier(href) {
  if (!href || /^(https?:|mailto:|tel:|#|data:|javascript:)/i.test(href)) return href;
  return href.replace(/^((?:[^?#]*\/)?)(\?[^#]*)?(#.*)?$/, (m, chemin, q, h) =>
    (chemin === "" ? "index.html" : chemin + "index.html") + (q || "") + (h || ""));
}
function liensHorsLigne(racineDom) {
  if (location.protocol !== "file:") return;
  racineDom.querySelectorAll("a[href]").forEach(a => {
    const h = a.getAttribute("href"), n = lienFichier(h);
    if (n !== h && !/index\.html/.test(h)) a.setAttribute("href", n);
  });
}

/* Isolation des nombres et des mots latins dans un texte arabe (U+2066 … U+2069) */
function iso(t) { return "⁦" + t + "⁩"; }
function isoAr(t) {
  return String(t).replace(/[A-Za-z0-9][A-Za-z0-9.,:/%°'’ -]*[A-Za-z0-9%]|[A-Za-z0-9]/g, m => iso(m));
}
/* Nombre dans la langue de la page (isolé en arabe) */
function nb(n) { return document.documentElement.lang === "ar" ? iso(String(n)) : String(n); }
/* Échappe le texte avant de le mettre dans du HTML */
function esc(t) {
  return String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
}
/* Texte d'une question dans la langue de la page */
function txt(obj, champ) {
  const ar = document.documentElement.lang === "ar";
  if (!champ) return ar ? isoAr(obj.ar) : obj.fr;          // un choix {fr, ar}
  return ar ? isoAr(obj[champ + "_ar"]) : obj[champ + "_fr"];
}
/* Texte bilingue d'un objet {fr, ar} ou de deux champs x_fr / x_ar */
function bi(o, champ) {
  const ar = document.documentElement.lang === "ar";
  if (!champ) return ar ? isoAr(o.ar) : o.fr;
  return ar ? isoAr(o[champ + "_ar"]) : o[champ + "_fr"];
}

/* Progression gardée dans le navigateur (jamais envoyée) — tout dans try/catch */
const CLE = "crt-progression-v1";
function lireProgression() {
  try {
    const p = JSON.parse(localStorage.getItem(CLE) || "{}");
    return { q: p.q || {}, examens: Array.isArray(p.examens) ? p.examens : [] };
  } catch (e) { return { q: {}, examens: [] }; }
}
function ecrireProgression(p) {
  try { localStorage.setItem(CLE, JSON.stringify(p)); } catch (e) {}
}

function lienWhatsApp(texte, url) {
  return "https://wa.me/?text=" + encodeURIComponent(texte + " " + (url || location.href.split("?")[0]));
}
const ICONE_WHATSAPP = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.4 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.1.1.6-.1 1.2z"/></svg>';

/* Petit lien discret « Signaler une erreur » -> WhatsApp prérempli (identifiant + texte + réponse proposée) */
function htmlSignaler(id, texte, reponse) {
  const msg = `[Relecture code de la route] ${id}\n${texte}${reponse ? "\nRéponse du site : " + reponse : ""}\nErreur constatée : `;
  return `<a class="signaler" target="_blank" rel="noopener" data-signaler="${esc(id)}" href="${lienWhatsApp(msg, location.href.split("#")[0])}">${ICONE_WHATSAPP}${T("Signaler une erreur", "الإعلام بخطأ")}</a>`;
}

/* Photo réelle avec son crédit (auteur, licence, lien vers la source) — obligatoire pour chaque photo */
function htmlPhoto(id, classe) {
  const p = (typeof PHOTOS !== "undefined") && PHOTOS[id];
  if (!p) return "";
  const racine = document.documentElement.dataset.racine || "";
  return `<figure class="photo ${classe || ""}" data-photo="${id}">
    <img src="${racine}${p.fichier}" width="${p.largeur}" height="${p.hauteur}" alt="${esc(bi(p, "alt"))}" loading="lazy" decoding="async">
    <figcaption class="credit">${T("Photo", "صورة")} : <bdi>${esc(p.auteur)}</bdi>, <a href="${p.licence_url || p.source}" rel="noopener license" target="_blank"><bdi dir="ltr">${esc(p.licence)}</bdi></a>, <a href="${p.source}" rel="noopener" target="_blank">Wikimedia Commons</a>${p.lieu ? " — " + esc(p.lieu) : ""}</figcaption>
  </figure>`;
}

/* Clics vers le Pass Examen (25 novembre 2026, demande d'Ahmed, modèle Alerte Concours ; pas de gratuité) : chaque lien qui mène à la page
   pass/ (FR ou ar/) est compté dans GoatCounter comme un ÉVÉNEMENT « /code-route-tunisie/clic/<nom> » (préfixe du site dans le compteur
   commun). Nom = attribut data-clic (encadrés des leçons, panneaux, amendes, entraînement, permis ; questions de l'accueil…) sinon l'endroit du lien (en-tête, pied,
   bouton doré de l'accueil, fin d'examen gratuit…). Rien si GoatCounter est absent ou bloqué ; le lien s'ouvre toujours.
   Avec un Pass actif, les encadrés « Testez-vous en conditions réelles » sont cachés (inutile de proposer ce qu'on a déjà). */
(function () {
  var ZONES = [["#cta-pass", "pass-accueil"], ["#cta-pass-fin, #fin-gratuit", "pass-fin-examen"], ["#cta-pass-examen, #examen-utilise", "pass-examen-du-jour"],
    ["#cta-pass-erreurs, #erreurs-pass", "pass-erreurs"], [".rappel-pass", "pass-renouveler"], ["a.entete-pass", "pass-entete"], ["#pied", "pass-pied"]];
  var TITRES = { "pass-lecon": "Clic vers le Pass (fin d'une leçon)", "pass-panneaux": "Clic vers le Pass (page panneaux)", "pass-amendes": "Clic vers le Pass (page amendes)",
    "pass-entrainement": "Clic vers le Pass (entraînement par thème)", "pass-permis": "Clic vers le Pass (page permis)",
    "pass-accueil": "Clic vers le Pass (accueil)", "pass-fin-examen": "Clic vers le Pass (fin d'un examen gratuit)", "pass-entete": "Clic vers le Pass (en-tête)",
    "pass-pied": "Clic vers le Pass (pied de page)", "pass-erreurs": "Clic vers le Pass (Mes erreurs)", "pass-examen-du-jour": "Clic vers le Pass (examen du jour déjà fait)",
    "pass-renouveler": "Clic « Renouveler mon Pass »", "pass-a-propos": "Clic vers le Pass (Comment fonctionne le site ?)" };
  window.nomClicPass = function (a) {
    var u; try { u = new URL(a.getAttribute("href") || "", location.href); } catch (x) { return ""; }
    if (!/\/pass\/$/.test(u.pathname) || /\/pass\/$/.test(location.pathname)) return "";      // seulement vers pass/, jamais depuis pass/
    var nom = (a.getAttribute("data-clic") || "").replace(/[^a-z-]/g, "");
    for (var i = 0; !nom && i < ZONES.length; i++) if (a.closest(ZONES[i][0])) nom = ZONES[i][1];
    return nom || "pass-autre";
  };
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest && e.target.closest("a[href]");
    var nom = a ? window.nomClicPass(a) : "";
    if (!nom) return;
    try { if (window.goatcounter && typeof window.goatcounter.count === "function")
      window.goatcounter.count({ path: "/code-route-tunisie/clic/" + nom, title: TITRES[nom] || "Clic vers le Pass", event: true }); } catch (x) {}
  });
  function cacherSiPass() {
    if (typeof passActif === "function" && passActif()) document.querySelectorAll(".encadre-pass").forEach(function (x) { x.hidden = true; });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", cacherSiPass); else cacherSiPass();
})();

/* Installation sur le téléphone : service worker PRUDENT (sw.js : réseau d'abord pour les pages et les données).
   Seulement en https (jamais en file: pendant les tests locaux). */
if ("serviceWorker" in navigator && location.protocol === "https:") {
  window.addEventListener("load", () => {
    try { navigator.serviceWorker.register(BASE_SITE + "sw.js", { scope: BASE_SITE }).catch(() => {}); } catch (e) { /* rien : le site marche sans */ }
  });
}

/* DESIGN.1 (§ 77, décembre 2026) : rangée qui défile (menu du haut) -> classe « deborde-fin » tant qu'il reste à voir au bout */
(function () {
  var SEL = ".menu .wrap";
  function maj() {
    document.querySelectorAll(SEL).forEach(function (el) {
      var reste = el.scrollWidth - el.clientWidth - Math.abs(el.scrollLeft);
      el.classList.toggle("deborde-fin", reste > 4);
    });
  }
  window.majDebordement = maj;                                    // crochet des tests
  document.addEventListener("scroll", maj, true);
  window.addEventListener("resize", maj);
  window.addEventListener("load", maj);
  function debut() { maj(); setTimeout(maj, 800); setTimeout(maj, 2500); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", debut); else debut();
})();

/* >>> vidéo de présentation : page video/ partagée par le bouton « Partager » (outil vidéos d'Ahmed) */
/* Adresse du site (11 octobre 2026) : code.clicvia.com (racine « / ») ; l'ancienne adresse ah6259.github.io/code-route-tunisie/ redirige
   vers elle. BASE_SITE = dossier du site selon l'adresse ; GoatCounter garde le préfixe /code-route-tunisie (compteur commun). */
var BASE_SITE = /\.github\.io$/.test(location.hostname) ? "/code-route-tunisie/" : "/";
window.goatcounter = window.goatcounter || {};
window.goatcounter.path = function (p) { return BASE_SITE === "/" ? "/code-route-tunisie" + p : p; };
window.VIDEO_SITE = {"base": BASE_SITE, "defaut": "fr", "nom": {"fr": "Code de la route Tunisie", "ar": "قانون الطرقات تونس"}};
/* Bouton « Partager » (demande d'Ahmed, octobre 2026) : partage un LIEN vers la page vidéo du site (qui montre la vidéo
   de présentation, avec un gros bouton « Ouvrir le site ») + l'adresse du site dans le texte. WhatsApp et Facebook
   affichent l'aperçu de la page vidéo (grande image, vidéo lisible sur Facebook). Menu de partage du téléphone, sinon WhatsApp.
   Espace professionnels des annuaires : page « video-pro/ ». Réglages : window.VIDEO_SITE (juste au-dessus). */
(function () {
  var S = window.VIDEO_SITE, ORIGINE = S.base === "/" ? "https://code.clicvia.com" : "https://ah6259.github.io";
  function langue() { return document.documentElement.lang || S.defaut; }
  function M(o) { return o[langue()] || o[S.defaut] || o.fr; }
  // page vidéo à partager (et page du site correspondante) selon la page où l'on est
  window.pageVideo = function () {
    var chemin = location.pathname, pro = false;
    for (var i = 0; i < (S.pro || []).length; i++) if (chemin.indexOf(S.base + S.pro[i]) === 0) pro = true;
    var l = langue(), q = l !== S.defaut ? "?lang=" + l : "";
    return { page: ORIGINE + S.base + (pro ? "video-pro/" : "video/") + q, site: ORIGINE + S.base + (pro ? S.site_pro : "") + q + (pro ? (S.ancre_pro || "") : ""),
             titre: M(pro ? S.titre_pro : S.nom) };
  };
  window.partagerLien = function (titre, site) {
    var v = window.pageVideo(), t = titre || v.titre;
    if (site) v.site = site;
    var texte = t + "\n" + M({ fr: "Le site : ", ar: "الموقع: ", en: "The website: " }) + v.site + "\n" + M({ fr: "Regardez la vidéo :", ar: "شاهد الفيديو:", en: "Watch the video:" });
    function whatsapp() { window.open("https://wa.me/?text=" + encodeURIComponent(texte + " " + v.page), "_blank", "noopener"); return "whatsapp"; }
    if (navigator.share) {
      return navigator.share({ title: t, text: texte, url: v.page }).then(function () { return "lien"; }, function (e) {
        return e && e.name === "AbortError" ? "annule" : whatsapp();
      });
    }
    return Promise.resolve(whatsapp());
  };
  // page vidéo : textes dans la langue de la page (data-vfr / data-var / data-ven), vidéo de la langue (data-src-fr…)
  function traduire() {
    var l = langue();
    var el = document.querySelectorAll("[data-vfr]");
    for (var i = 0; i < el.length; i++) { var t = el[i].getAttribute("data-v" + l) || el[i].getAttribute("data-v" + S.defaut); if (t && el[i].textContent !== t) el[i].textContent = t; }
    var v = document.querySelector(".video-lecteur");
    if (v) {
      var s = v.getAttribute("data-src-" + l) || v.getAttribute("data-src-defaut") || v.getAttribute("src");
      if (!v.getAttribute("data-src-defaut")) v.setAttribute("data-src-defaut", v.getAttribute("src"));
      if (v.getAttribute("src") !== s) v.setAttribute("src", s);
      if (!v.getAttribute("data-poster-defaut")) v.setAttribute("data-poster-defaut", v.getAttribute("poster"));
      var po = v.getAttribute("data-poster-" + l) || v.getAttribute("data-poster-defaut");
      if (v.getAttribute("poster") !== po) v.setAttribute("poster", po);
    }
    // lien discret « Vidéo de présentation » en bas de l'accueil et de À propos -> la page vidéo
    var p = location.pathname.replace(/index\.html$/, "").replace(S.base + "ar/", S.base);
    if ((p === S.base || p === S.base + "a-propos/") && document.body) {   // body absent (langue posée dans <head>) : fait au DOMContentLoaded
      var b = document.getElementById("lien-video");
      if (!b) {
        b = document.createElement("p"); b.id = "lien-video"; b.className = "lien-video"; b.appendChild(document.createElement("a"));
        var m = document.querySelector("main"); if (m) m.insertAdjacentElement("afterend", b); else document.body.appendChild(b);
      }
      b.firstChild.href = S.base + "video/" + (l !== S.defaut ? "?lang=" + l : "");
      b.firstChild.textContent = M({ fr: "Vidéo de présentation", ar: "الفيديو التقديمي", en: "Presentation video" });
    }
  }
  document.addEventListener("click", function (e) {
    var b = e.target && e.target.closest && e.target.closest("[data-partager-video]");
    if (!b) return;
    e.preventDefault();
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: "partage" + location.pathname.replace(S.base, "/"), title: "Partage", event: true }); } catch (x) {}
    window.partagerLien();
  });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(traduire, 0); }); else setTimeout(traduire, 0);
  document.addEventListener("langue", function () { setTimeout(traduire, 0); });
  try { new MutationObserver(function () { setTimeout(traduire, 0); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] }); } catch (x) {}
})();
/* <<< vidéo de présentation */

/* 2026-12-17 (bilan du cercle du 2026-12-14, solution 3) : clics vers nos autres sites (data-lien : bouton « Auto-écoles » du menu, lien de
   l'accueil) comptés en NAVIGATION (§ 90) : « /code-route-tunisie/lien-site/<nom> », jamais une vente ni une visite. */
document.addEventListener("click", function (e) {
  var a = e.target && e.target.closest && e.target.closest("[data-lien]");
  if (!a) return;
  try { if (window.goatcounter && typeof window.goatcounter.count === "function")
    window.goatcounter.count({ path: "/code-route-tunisie/lien-site/" + a.dataset.lien, title: "Lien vers " + a.dataset.lien, event: true }); } catch (x) {}
});
