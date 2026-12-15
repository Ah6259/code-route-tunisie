/* Pass Examen (partie payante, accord d'Ahmed, octobre 2026) — chargé par toutes les pages, juste après page.js.
   Gratuit pour toujours : leçons, panneaux, amendes, entraînement par thème et 1 examen blanc par jour (compté sur l'appareil).
   Pass Examen : examens blancs illimités, statistiques par thème, révision de « Mes erreurs », lecture à voix haute.

   Code d'accès (site statique, pas de serveur) :
   - Ahmed active un client depuis l'application GitHub (dépôt PRIVÉ Ah6259/code-route-pass, bouton « pass »).
     Le robot publie ici, dans donnees/pass.json, SEULEMENT l'empreinte du code (PBKDF2-SHA-256 salée) et sa date de fin
     (dernier jour inclus). Aucun nom, aucun téléphone dans ce dépôt public.
   - Le visiteur tape son code UNE fois : le navigateur calcule l'empreinte (crypto.subtle), la cherche dans pass.json,
     vérifie la date de fin, puis garde le code sur l'appareil (localStorage, toujours dans try/catch).
   - Revérification au plus une fois par jour (seulement si un code est gardé) : date prolongée = mise à jour ;
     code arrêté ou expiré = effacé de l'appareil ; pas de réseau = on garde jusqu'à la date de fin connue.
   - Limite honnête : un code peut être partagé (accepté pour ce prix). Rien n'est envoyé au chargement d'une page
     sans code gardé (aucun appel réseau). */
const PASS = {
  formules: [{ jours: 7, dt: 9 }, { jours: 30, dt: 19 }, { jours: 90, dt: 29 }],
  essai: 2,                                   // durée des anciens essais (plus AUCUN nouveau depuis le 20 octobre 2026, décision d'Ahmed)
  donnees: "donnees/pass.json",
  cle: "crt-pass-v1",                         // code gardé sur l'appareil
  cleGratuit: "crt-examen-gratuit-v1",        // jour du dernier examen gratuit terminé
  cleEssai: "crt-essai-v1",                   // { debut } d'un essai commencé avant le 20 octobre 2026 (il va jusqu'à sa fin)
  alphabet: "ABCDEFGHJKLMNPQRSTUVWXYZ23456789", // sans O/0 ni I/1 (faciles à confondre)
  longueur: 8,
  whatsapp: "21624321390"
};

function annoncerPass() { document.dispatchEvent(new Event("pass")); }

/* ---- dates (jour du visiteur, au format AAAA-MM-JJ) ---- */
function aujourdhui(d) {
  d = d || new Date();
  return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
}
function dateLisible(iso) { const p = String(iso || "").split("-"); return p.length === 3 ? p[2] + "/" + p[1] + "/" + p[0] : ""; }

/* ---- code gardé sur l'appareil ---- */
function normaliserCode(s) { return String(s || "").toUpperCase().replace(/[\s\-_.]/g, ""); }
function formeCodeOk(c) { return c.length === PASS.longueur && [...c].every(x => PASS.alphabet.includes(x)); }
function lirePass() {
  try {
    const p = JSON.parse(localStorage.getItem(PASS.cle) || "null");
    if (p && typeof p.code === "string" && /^\d{4}-\d{2}-\d{2}$/.test(p.fin)) return p;
  } catch (e) {}
  return null;
}
function ecrirePass(p) {
  try { if (p) localStorage.setItem(PASS.cle, JSON.stringify(p)); else localStorage.removeItem(PASS.cle); } catch (e) {}
}
/* ---- anciens essais (décision d'Ahmed du 20 octobre 2026 : « Enlève tous les essais gratuits ») ----
   Plus aucun nouvel essai : le bouton a disparu de pass/. Un essai déjà commencé sur un téléphone va jusqu'à sa fin (rien n'est coupé). */
function plusJours(iso, n) { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return aujourdhui(d); }
function debutEssai() { try { const e = JSON.parse(localStorage.getItem(PASS.cleEssai) || "null"); return e && /^\d{4}-\d{2}-\d{2}$/.test(e.debut) ? e.debut : ""; } catch (e) { return ""; } }
function finEssai() { const d = debutEssai(); return d ? plusJours(d, PASS.essai - 1) : ""; }       // dernier jour inclus
function essaiActif() { const f = finEssai(); return !!f && f >= aujourdhui() && debutEssai() <= aujourdhui(); }
function codeActif() { const p = lirePass(); return !!p && p.fin >= aujourdhui(); }
// § 87.2 (14 décembre 2026, oui d'Ahmed) : Pass ouvert « en confiance » pendant 24 h dès « J'ai payé » (mémoire « pass-provisoire » écrite par le
// module commun pass-commun.js : { site, code, debut, fin } en millisecondes). Fermé tout seul à la fin, jamais plus de 24 h ; le code gardé
// (crt-pass-v1) n'est jamais touché : quand Ahmed confirme le paiement, le vrai code prend le relais.
function passProvisoire() {
  try {
    const p = JSON.parse(localStorage.getItem("pass-provisoire") || "null"), r = p && p.site === "code-route" ? p.fin - Date.now() : 0;
    return r > 0 && r <= 864e5 + 6e4 ? p : null;
  } catch (e) { return null; }
}
function passActif() { return codeActif() || essaiActif() || !!passProvisoire(); }
function finPass() {
  const p = lirePass(), v = passProvisoire();
  return codeActif() ? p.fin : (essaiActif() ? finEssai() : (v ? aujourdhui(new Date(v.fin)) : (p ? p.fin : "")));
}

/* ---- 1 examen blanc gratuit par jour, compté sur l'appareil ---- */
function examenGratuitDispo() { try { return localStorage.getItem(PASS.cleGratuit) !== aujourdhui(); } catch (e) { return true; } }
function marquerExamenGratuit() { try { localStorage.setItem(PASS.cleGratuit, aujourdhui()); } catch (e) {} }
// "pass" = illimité ; "gratuit" = l'examen gratuit du jour est disponible ; "bloque" = déjà utilisé aujourd'hui
function accesExamen() { return passActif() ? "pass" : examenGratuitDispo() ? "gratuit" : "bloque"; }

/* ---- vérification d'un code ---- */
async function empreinteCode(code, sel, tours) {
  const enc = new TextEncoder();
  const cle = await crypto.subtle.importKey("raw", enc.encode(code), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: enc.encode(sel), iterations: tours }, cle, 256);
  return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, "0")).join("");
}
async function chargerListePass() {
  const racine = document.documentElement.dataset.racine || "";
  const r = await fetch(racine + PASS.donnees, { cache: "no-store" });
  if (!r.ok) throw new Error("HTTP " + r.status);
  const d = await r.json();
  if (!d || typeof d.sel !== "string" || !Array.isArray(d.codes) || !(d.tours > 0)) throw new Error("liste illisible");
  return d;
}
// résultat : { etat: "ok" | "expire" | "inconnu" | "forme" | "reseau" | "impossible", fin, code }
async function verifierCode(saisie) {
  const code = normaliserCode(saisie);
  if (!formeCodeOk(code)) return { etat: "forme", code };
  if (!(window.crypto && window.crypto.subtle) || typeof fetch !== "function") return { etat: "impossible", code };
  let liste, h;
  try { liste = await chargerListePass(); } catch (e) { return { etat: "reseau", code }; }
  try { h = await empreinteCode(code, liste.sel, liste.tours); } catch (e) { return { etat: "impossible", code }; }
  const trouve = liste.codes.find(c => c && c.h === h);
  if (!trouve) return { etat: "inconnu", code };
  if (!(trouve.fin >= aujourdhui())) return { etat: "expire", fin: trouve.fin, code };
  return { etat: "ok", fin: trouve.fin, code, h };
}

/* ---- COMPTEUR.TOUS (15 décembre 2026, § 77, oui d'Ahmed) : appareils comptés par code, code bloqué 7 jours si trop d'appareils ----
   Le module commun (assets/pass-commun.js : PassCommun.compteur) demande au compteur GRATUIT https://pass-compteur.clicvia.com si CET
   appareil a sa place (limite par formule : outils communs/pass-compteur/worker.js). Envoyé : les 32 premiers caractères de l'empreinte
   du code (déjà publique dans donnees/pass.json), un numéro d'appareil tiré au hasard, la formule ; jamais le code, ni nom, ni téléphone.
   Pages sans le module : il est chargé à la demande, seulement quand un code est vérifié. Compteur muet ou en panne = Pass ouvert
   quand même (jamais punir un vrai client). Vérifié à l'activation d'un code (tapé ou essayé au retour : refusé = pas ouvert) et à
   chaque revérification (refusé / bloqué = code effacé de cet appareil, sans attendre la réponse pour le reste de la page).
   Le Pass de 24 h (§ 87.2) est compté par le module (réglage « compteur » de pass-reglages.js). */
const PASS_COMPTEUR = { site: "code-route", formule: "Pass Examen", chargement: 1500 };
function chargerModulePass() {
  if (window.PassCommun) return Promise.resolve();
  return new Promise(ok => {
    try {
      const moi = document.querySelector('script[src*="assets/pass.js"]'), s = document.createElement("script");
      s.src = moi ? moi.getAttribute("src").replace("assets/pass.js", "assets/pass-commun.js") : (document.documentElement.dataset.racine || "") + "assets/pass-commun.js";
      s.onload = s.onerror = () => ok();
      document.head.appendChild(s);
      setTimeout(ok, PASS_COMPTEUR.chargement);
    } catch (e) { ok(); }
  });
}
// -> { etat: "ok" | "refuse" | "bloque" | "panne", limite, jusqua }
async function appareilAdmis(h) {
  try {
    await chargerModulePass();
    return window.PassCommun && window.PassCommun.compteur ? await window.PassCommun.compteur(PASS_COMPTEUR.site, h, PASS_COMPTEUR.formule) : { etat: "panne" };
  } catch (e) { return { etat: "panne" }; }
}
// résultat « ok » de verifierCode -> le même, ou { etat: "refuse" | "bloque", limite, jusqua, fin, code } (appareil en trop)
async function admettreAppareil(r) {
  if (r.etat !== "ok") return r;
  const c = await appareilAdmis(r.h);
  return c.etat === "refuse" || c.etat === "bloque" ? { etat: c.etat, limite: c.limite, jusqua: c.jusqua, fin: r.fin, code: r.code } : r;
}
// revérification : code refusé ou bloqué sur cet appareil = effacé (réponse attendue à part)
function controlerAppareil(code, h) {
  appareilAdmis(h).then(c => {
    const p = lirePass();
    if ((c.etat === "refuse" || c.etat === "bloque") && p && p.code === code) { ecrirePass(null); annoncerPass(); }
  });
}
// empreinte d'un code (Pass de 24 h : demandée par le module, réglage « compteur ») ; message du refus dans la langue voulue
async function empreinteDuCode(code) { const l = await chargerListePass(); return empreinteCode(normaliserCode(code), l.sel, l.tours); }
function messageAppareil(r, l) { return window.PassCommun && window.PassCommun.messageCompteur ? window.PassCommun.messageCompteur(r, l) : ""; }
async function activerCode(saisie) {
  const r = await admettreAppareil(await verifierCode(saisie));
  if (r.etat === "ok") { ecrirePass({ code: r.code, fin: r.fin, verifie: aujourdhui(), depuis: aujourdhui() }); annoncerPass(); }
  return r;
}
// Code déjà gardé : revérifié au plus une fois par jour (ou chaque fois s'il semble expiré : il a peut-être été prolongé)
async function reverifierPass() {
  const p = lirePass();
  if (!p) return;
  const auj = aujourdhui();
  if (p.verifie === auj && p.fin >= auj) return;
  const r = await verifierCode(p.code);
  const avant = passActif();
  if (r.etat === "ok") { ecrirePass({ code: p.code, fin: r.fin, verifie: auj, depuis: p.depuis }); controlerAppareil(p.code, r.h); }
  else if (r.etat === "inconnu" || r.etat === "expire" || r.etat === "forme") ecrirePass(null);   // arrêté, expiré : nettoyé
  // "reseau" / "impossible" : on garde le code jusqu'à sa date de fin connue
  if (avant !== passActif() || r.etat === "ok" && r.fin !== p.fin) annoncerPass();
}

/* ---- lecture à voix haute (synthèse vocale du téléphone ; réservée au Pass) ---- */
function peutEcouter() { return typeof window.speechSynthesis !== "undefined" && typeof window.SpeechSynthesisUtterance === "function"; }
function htmlEcouter() {
  if (!passActif() || !peutEcouter()) return "";
  return `<button type="button" class="ecouter" id="ecouter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>${T("Écouter", "استمع")}</button><span class="ecouter-info" id="ecouter-info" role="status"></span>`;
}
function lireAVoixHaute(texte) {
  const ar = document.documentElement.lang === "ar";
  const s = window.speechSynthesis, info = document.getElementById("ecouter-info");
  try {
    s.cancel();
    const u = new SpeechSynthesisUtterance(texte.replace(/[⁦-⁩⁨]/g, ""));
    u.lang = ar ? "ar-SA" : "fr-FR";
    const voix = (s.getVoices && s.getVoices()) || [];
    const bonne = voix.find(v => (v.lang || "").toLowerCase().startsWith(ar ? "ar" : "fr"));
    if (bonne) u.voice = bonne;
    else if (voix.length && info) info.textContent = T("Aucune voix française sur ce téléphone.", "لا يوجد صوت عربي على هذا الهاتف.");
    s.speak(u);
  } catch (e) { if (info) info.textContent = T("Lecture impossible sur ce téléphone.", "القراءة غير ممكنة على هذا الهاتف."); }
}
// Branche le bouton « Écouter » d'une question (question + réponses proposées)
function brancherEcouter(q) {
  const b = document.getElementById("ecouter");
  if (!b || !q) return;
  const ar = document.documentElement.lang === "ar";
  b.onclick = () => lireAVoixHaute((ar ? q.question_ar : q.question_fr) + ". " +
    q.choix.map((c, i) => lettre(i) + ". " + (ar ? c.ar : c.fr)).join(". "));
}

/* ---- textes communs (gros bouton doré, prix) ---- */
function prixCourt() { return T("dès 9 DT", "ابتداءً من " + iso("9") + " د"); }
function htmlBoutonPass(id, titreFr, titreAr) {
  const racine = document.documentElement.dataset.racine || "";
  return `<a class="btn-pass-grand" id="${id}" href="${(window.racinePages ? racinePages() : racine)}pass/"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16v4a2 2 0 0 0 0 4v4H4v-4a2 2 0 0 0 0-4z"/><path d="M14 7v12"/></svg>
    <span>${T(titreFr, titreAr)}<small>${T("Examens blancs illimités dès 9 DT", "امتحانات تجريبية بلا حدود ابتداءً من " + iso("9") + " د")}</small></span></a>`;
}

// lien « J'ai déjà un code » sous chaque écran payant (octobre 2026 : le visiteur qui a payé doit trouver où taper son code)
function htmlLienCode() {
  const racine = document.documentElement.dataset.racine || "";
  return `<p class="petit lien-code"><a href="${(window.racinePages ? racinePages() : racine)}pass/#code-acces">${T("J'ai déjà un code d'accès", "لدي رمز دخول")}</a></p>`;
}

/* ---- page pass/ : formulaire d'inscription et commande du Pass ----
   Depuis le 25 novembre 2026 (PASS.1, règle commune § 70.8) : le parcours d'achat (vérifications, numéro de commande créé au formulaire,
   Formspree, e-mail automatique, « Dernière étape », mémoire « pass-commande », code essayé tout seul au retour, « Nouvelle commande »)
   est fait par le MODULE COMMUN assets/pass-commun.js (copie exacte de projets-ahmed, ne pas la modifier ici) avec le réglage de ce
   site assets/pass-reglages.js (chargés seulement par pass/). Ici reste la case « J'ai un code ». */
function brancherCodeAcces() {
  const form = document.getElementById("code-form");
  if (!form || form.dataset.branche) return;
  form.dataset.branche = "1";
  const statut = document.getElementById("code-status"), bouton = form.querySelector("button[type=submit]");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (bouton.disabled) return;
    const champ = form.querySelector("input[name=code]");
    bouton.disabled = true;
    statut.className = ""; statut.textContent = T("Vérification…", "جارٍ التثبت…");
    const r = await activerCode(champ.value);
    bouton.disabled = false;
    const M = {
      ok: ["Code accepté : votre Pass Examen est actif sur ce téléphone jusqu'au " + dateLisible(r.fin) + " inclus.", "تم قبول الرمز: باقة الامتحان مفعّلة على هذا الهاتف إلى غاية " + iso(dateLisible(r.fin)) + "."],
      forme: ["Le code a 8 caractères (lettres et chiffres), par exemple ABCD-EF23.", "الرمز يتكون من " + iso("8") + " حروف وأرقام، مثال " + iso("ABCD-EF23") + "."],
      inconnu: ["Code non reconnu. Vérifiez-le ; si vous venez de le recevoir, réessayez dans 10 minutes.", "رمز غير معروف. تثبّت منه؛ إن وصلك للتو، أعد المحاولة بعد " + iso("10") + " دقائق."],
      expire: ["Ce code a expiré le " + dateLisible(r.fin) + ". Pour continuer, choisissez une formule ci-dessous.", "انتهت صلاحية هذا الرمز في " + iso(dateLisible(r.fin)) + ". للمواصلة، اختر صيغة أسفله."],
      reseau: ["Pas de connexion : vérifiez Internet et réessayez.", "لا يوجد اتصال: تحقّق من الإنترنت وأعد المحاولة."],
      impossible: ["Votre navigateur ne peut pas vérifier le code : mettez-le à jour ou essayez Chrome.", "متصفحك لا يستطيع التثبت من الرمز: حدّثه أو جرّب ⁨Chrome⁩."],
      // COMPTEUR.TOUS : appareil en trop / code bloqué (texte commun du module)
      refuse: [messageAppareil(r, "fr"), messageAppareil(r, "ar")],
      bloque: [messageAppareil(r, "fr"), messageAppareil(r, "ar")]
    }[r.etat];
    statut.className = r.etat === "ok" ? "ok" : "err";
    statut.textContent = T(M[0], M[1]);
    if (r.etat === "ok") champ.value = "";
  });
}

/* ---- rappel de fin du Pass (demande d'Ahmed, octobre 2026) ----
   Pas de Telegram ni d'e-mail : la page elle-même remercie le client et lui rappelle la fin.
   - Pass payé (code) valide qui finit dans 7 jours ou moins (Pass court de moins de 30 jours dont on connaît le début,
     c'est-à-dire activé sur ce téléphone depuis cette version (« depuis ») : seulement le dernier quart de sa durée)
     -> petit bandeau, au plus une fois par jour.
   - Pass terminé (au plus 30 jours après la fin) -> message « Votre Pass Examen est terminé — merci ! », une seule fois.
   Seuls les codes comptent (jamais les anciens essais).
   Mémoire sur l'appareil : PASS.cleRappel = { fin, debut, vu (jour du dernier bandeau), finVu (message de fin montré) }. */
PASS.cleRappel = "crt-pass-rappel-v1";
function lireRappel() { try { const r = JSON.parse(localStorage.getItem(PASS.cleRappel) || "null"); return r && typeof r === "object" ? r : {}; } catch (e) { return {}; } }
function ecrireRappel(r) { try { localStorage.setItem(PASS.cleRappel, JSON.stringify(r)); } catch (e) {} }
function joursEntre(a, b) { return Math.round((Date.parse(b + "T12:00:00") - Date.parse(a + "T12:00:00")) / 864e5); }
// note la fin connue AVANT la revérification (qui efface un code expiré) : le message de fin reste possible
function noterFinPass() {
  const r = lireRappel(), p = lirePass();
  if (!p || !p.fin) return;
  const debut = p.depuis || "";
  if (p.fin !== r.fin) ecrireRappel({ fin: p.fin, debut, vu: r.vu || "", finVu: false });
  else if (debut && r.debut !== debut) { r.debut = debut; ecrireRappel(r); }
}
// { type: "proche" | "fini", fin } ou null
function etatRappel() {
  const auj = aujourdhui(), r = lireRappel();
  if (codeActif()) {
    const fin = lirePass().fin, debut = r.fin === fin ? r.debut : "";
    const reste = joursEntre(auj, fin), total = debut ? joursEntre(debut, fin) + 1 : 0;
    const proche = total > 0 && total < 30 ? reste + 1 <= Math.max(1, Math.ceil(total / 4)) : reste <= 7;
    return proche && r.vu !== auj ? { type: "proche", fin } : null;
  }
  if (r.fin && r.fin < auj && !r.finVu && joursEntre(r.fin, auj) <= 30) return { type: "fini", fin: r.fin };
  return null;
}
function afficherRappel() {
  const e = etatRappel(), main = document.querySelector("main");
  const ancien = document.getElementById("rappel-zone");
  if (ancien) ancien.remove();
  if (!e || !main) return;
  const racine = document.documentElement.dataset.racine || "";
  const r = lireRappel();
  if (e.type === "proche") r.vu = aujourdhui(); else r.finVu = true;
  ecrireRappel(r);
  const b = document.createElement("aside");
  b.className = "rappel-pass" + (e.type === "fini" ? " fini" : "");
  b.id = "rappel-pass";
  b.setAttribute("role", "status");
  const date = dateLisible(e.fin);
  b.innerHTML = '<button type="button" class="rappel-fermer" aria-label="' + T("Fermer", "إغلاق") + '">×</button>' +
    (e.type === "proche"
      ? "<p><b>" + T("Merci pour votre inscription !", "شكرًا على اشتراكك!") + "</b> " +
        T("Votre Pass Examen se termine le " + date + ".", "تنتهي باقة الامتحان في " + iso(date) + ".") + "</p>"
      : "<p><b>" + T("Votre Pass Examen est terminé — merci !", "انتهت باقة الامتحان — شكرًا لك!") + "</b> " +
        T("Il a pris fin le " + date + ".", "انتهت في " + iso(date) + ".") + "</p>") +
    '<p class="rappel-actions"><a class="btn-pro rappel-renouveler" href="' + (window.racinePages ? racinePages() : racine) + 'pass/#offre">' + T("Renouveler mon Pass", "جدّد باقتي") + "</a>" +
    '<a class="rappel-avis" href="' + (window.racinePages ? racinePages() : racine) + '#avis">' + T("Donner mon avis", "أعطِ رأيك") + "</a></p>";
  // tout en haut, sous l'en-tête (avant le grand bandeau de la page) : vu sans faire défiler
  const zone = document.createElement("div");
  zone.className = "wrap rappel-zone";
  zone.id = "rappel-zone";
  zone.appendChild(b);
  b.querySelector(".rappel-fermer").addEventListener("click", () => zone.remove());
  const avant = document.querySelector("body > .hero") || main;
  avant.parentNode.insertBefore(zone, avant);
}

/* ---- en-tête : bouton doré « Pass Examen » (dessiné par page.js) ---- */
function majBoutonEntete() {
  document.querySelectorAll(".entete-pass").forEach(a => a.classList.toggle("actif", passActif()));
}
document.addEventListener("pass", majBoutonEntete);
document.addEventListener("DOMContentLoaded", () => {
  brancherCodeAcces();
  noterFinPass();
  reverifierPass().catch(() => {}).then(() => { noterFinPass(); afficherRappel(); });
});
