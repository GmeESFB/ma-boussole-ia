'use strict';
// CONFIGURATION avant publication
const ORGANIZER_EMAIL = ''; // adresse de l'organisateur pour le bouton « Ouvrir ma messagerie » (laisser vide pour le masquer)
const LIBRARY_EXTRA_URL = ''; // lien vers les ressources Training Studio (PDF, page) une fois créées (laisser vide pour le masquer)

const R = {
  cadre: ["Cadre d'usage de l'IA en éducation (ministère)", 'https://www.education.gouv.fr/cadre-d-usage-de-l-ia-en-education-450647'],
  affiche: ["Affiche du cadre d'usage de l'IA (Éduscol)", 'https://eduscol.education.gouv.fr/sites/default/files/document/affichecadre-usage-iapdf-113376.pdf'],
  cnilProf: ["CNIL : utiliser un système d'IA dans vos missions d'enseignant", 'https://www.cnil.fr/fr/enseignant-usage-systeme-ia'],
  cnilResp: ["CNIL : mettre en place des systèmes d'IA dans l'éducation", 'https://www.cnil.fr/fr/education-mise-en-place-systeme-ia'],
  pixEdu: ['Parcours Pix+ Édu IA (via Magistère, avec attestation)', 'https://pix.fr/edu-intelligence-artificielle'],
  pix: ['Parcours Pix sur les IA génératives (15 à 45 min)', 'https://pix.org/fr-be/intelligence-artificielle'],
  mooc: ["MOOC Class'Code IAI « L'Intelligence Artificielle… avec intelligence ! »", 'https://www.fun-mooc.fr/fr/cours/lintelligence-artificielle-avec-intelligence/'],
  msProf: ['Microsoft Learn : IA pour les enseignants', 'https://learn.microsoft.com/fr-fr/training/paths/ai-education/'],
  msCreate: ["Microsoft Learn : Créer et interagir avec l'IA", 'https://learn.microsoft.com/fr-fr/training/paths/create-engage-ai/'],
  canope: ['Réseau Canopé : espace « IA et éducation »', 'https://www.reseau-canope.fr/ia-et-education'],
  edunum: ['Lettre ÉduNum n° 20 « Enseigner et apprendre avec les IA »', 'https://eduscol.education.gouv.fr/sites/default/files/document/edunumressources2026-02-125726.pdf']
};
const LEVELS = ["S'initier", 'Consolider', 'Se challenger'];
const FICHES = {
  E1: {pub: 'Enseignant', welcome: "Vous découvrez l'IA : c'est le meilleur moment pour prendre de bonnes habitudes.",
    mission: "Choisissez une consigne d'un de vos cours et demandez à une IA de la reformuler pour un élève qui a des difficultés de lecture. Comparez les deux versions et gardez ce qui vous convient. Aucune donnée d'élève ne doit être saisie.",
    links: [R.affiche, R.pixEdu, R.mooc], soon: ['Mes 3 premiers prompts de prof', 'Ce que je ne mets jamais dans une IA']},
  E2: {pub: 'Enseignant', welcome: "Vous utilisez déjà l'IA pour vos textes : l'enjeu est maintenant de mieux formuler vos demandes et de vérifier les réponses.",
    mission: "Prenez un document de cours et demandez à l'IA de le décliner en trois niveaux de difficulté, en précisant le rôle, le contexte, la tâche et le format attendu. Vérifiez ensuite l'exactitude de chaque version.",
    links: [R.cnilProf, R.msProf, R.canope], soon: ['Méthode de prompt en 4 étapes', "Grille de vérification d'une réponse générée"]},
  E3: {pub: 'Enseignant', welcome: "Vous concevez déjà avec l'IA : construisez un outil réutilisable et partagez votre expérience avec vos collègues.",
    mission: "Rédigez les instructions d'un assistant de révision pour votre discipline (rôle, niveau des élèves, limites à respecter, format des questions) et testez-le sur un chapitre.",
    links: [R.msCreate, R.edunum, R.cnilProf], soon: ['Défi « Mon assistant de révision »', 'IA locales et outils ouverts']},
  A1: {pub: 'Personnel administratif', welcome: "Vous découvrez l'IA : quelques usages simples peuvent déjà vous faire gagner du temps.",
    mission: "Prenez un courriel type que vous envoyez souvent, retirez tout nom et toute donnée personnelle, puis demandez à une IA d'en proposer une version plus claire et plus courte.",
    links: [R.affiche, R.pix, R.mooc], soon: ['Mes 3 premiers prompts de bureau', 'Ce que je ne mets jamais dans une IA']},
  A2: {pub: 'Personnel administratif', welcome: "Vous utilisez déjà l'IA pour rédiger : l'objectif est maintenant de gagner en fiabilité et de vous constituer des modèles.",
    mission: "Demandez à l'IA de transformer des notes de réunion anonymisées en compte rendu structuré (décisions, actions, responsables, échéances), puis relisez-le attentivement.",
    links: [R.cadre, R.pix, R.canope], soon: ['Kit de modèles administratifs', "Grille de vérification d'une réponse générée"]},
  A3: {pub: 'Personnel administratif', welcome: "Vous structurez déjà votre travail avec l'IA : passons à l'automatisation raisonnée d'une tâche répétitive.",
    mission: "Listez les étapes d'une tâche que vous répétez chaque semaine (suivi des absences, relances, inscriptions) et demandez à l'IA de proposer un tableau de suivi et une procédure simplifiée.",
    links: [R.cnilResp, R.canope, R.cadre], soon: ['Défi « Automatiser une tâche répétitive »', 'IA locales et outils ouverts']}
};
const USAGE = {
  E: [['0', "Je ne l'utilise pas encore, ou très rarement"], ['1', 'Reformuler, traduire, corriger ou mettre en forme un texte'], ['2', 'Concevoir des supports, des séquences, des projets ou des outils (site, application, quiz)']],
  A: [['0', "Je ne l'utilise pas encore, ou très rarement"], ['1', 'Reformuler, traduire ou rédiger un courrier, un courriel, une note'], ['2', 'Construire des tableaux de suivi, des modèles, des procédures ou automatiser une tâche']]
};
const questions = [
  {key: 'pub', label: 'Vous êtes...', choices: () => [['E', 'Enseignant (y compris professeur documentaliste et CPE)'], ['A', 'Personnel administratif, de vie scolaire ou de direction (secrétariat, intendance, AED, assistant pédagogique, direction)']]},
  {key: 'freq', label: 'Au cours du dernier mois, avez-vous utilisé une IA pour votre travail ?', choices: () => [['0', 'Jamais'], ['1', '1 à 2 fois'], ['2', 'Chaque semaine'], ['3', 'Presque tous les jours']]},
  {key: 'usage', label: "Quand vous utilisez une IA pour votre travail, c'est le plus souvent pour...", hint: 'Si plusieurs réponses vous correspondent, choisissez ce que vous faites le plus souvent.', choices: () => USAGE[a.pub || 'E']},
  {key: 'task', label: 'Quelle tâche aimeriez-vous alléger en priorité ?', choices: () => [['prep', 'Préparer un cours ou un support'], ['eval', 'Corriger ou évaluer'], ['mail', 'Rédiger un courrier ou un courriel'], ['cr', 'Faire un compte rendu'], ['fam', 'Communiquer avec les familles'], ['data', 'Organiser ou suivre des données'], ['other', 'Autre']]},
  {key: 'worry', label: 'Quelle est votre principale inquiétude ?', choices: () => [['data', 'Les données des élèves'], ['quality', 'La fiabilité des réponses'], ['cheat', 'La triche des élèves'], ['copyright', "Le droit d'auteur"], ['time', "Le temps d'apprentissage"], ['env', "L'impact environnemental"], ['none', 'Aucune']]},
  {key: 'real', label: "Quelle tâche réelle aimeriez-vous confier à l'IA pendant la formation ?", hint: 'Facultatif. Sans nom ni donnée personnelle. Ce texte reste sur votre écran : il ne sera transmis que si vous choisissez de le partager.', free: true}
];
const WORRY_TIPS = {
  data: "Votre vigilance est la bonne : ne saisissez jamais de nom, de note ou de situation d'élève. Travaillez sur des exemples fictifs ou anonymisés.",
  quality: "Gardez le réflexe de vérifier : l'IA peut se tromper avec assurance. Contrôlez chaque fait important à partir d'une source fiable.",
  cheat: 'Ce sujet sera traité en atelier : comment concevoir des activités où l’IA aide à apprendre au lieu de remplacer le travail.',
  copyright: "Citez vos sources et vérifiez les droits des images et des textes que vous réutilisez : ce point sera abordé en atelier.",
  time: 'Commencez petit : la première mission tient en dix minutes.',
  env: "Bonne question : utilisez l'IA quand elle apporte vraiment quelque chose, et préférez des demandes précises à de nombreux essais.",
  none: 'Profitez de votre aisance pour aider un collègue à faire sa première mission.'
};
const app = document.getElementById('app'), a = {};
let step = -1;

function node(tag, text, cls) { const x = document.createElement(tag); if (text !== undefined) x.textContent = text; if (cls) x.className = cls; return x; }
function button(text, fn, cls) { const b = node('button', text, cls); b.type = 'button'; b.onclick = fn; return b; }
function label(q, v) { const c = q.choices().find(c => c[0] === v); return c ? c[1] : ''; }
function code() { return a.pub + (Number(a.usage) + 1); }
function linkList(links) { const ul = node('ul'); links.forEach(([t, u]) => { const li = node('li'), l = node('a', t); l.href = u; l.target = '_blank'; l.rel = 'noopener noreferrer'; li.append(l); ul.append(li); }); return ul; }
function scrollUp() { window.scrollTo(0, 0); }

function render() {
  app.replaceChildren();
  if (step === -1) {
    app.append(node('h2', 'Bienvenue'), node('p', "Vos réponses restent dans votre navigateur : rien n'est enregistré ni envoyé automatiquement. À la fin, vous recevez un code parcours à indiquer lors de votre inscription aux ateliers d'avril."));
    app.append(button('Commencer', () => { step = 0; render(); }), button('Voir tous les parcours', showLibrary, 'light'));
    return;
  }
  if (step >= questions.length) return showResult();
  const q = questions[step];
  app.append(node('p', `Question ${step + 1} / ${questions.length}`, 'hint'));
  const f = node('fieldset');
  f.append(node('legend', q.label));
  if (q.hint) f.append(node('p', q.hint, 'hint'));
  const next = button(step === questions.length - 1 ? 'Voir mon parcours →' : 'Continuer →', () => {
    if (q.free) a.real = area.value.trim(); else { const v = f.querySelector('input:checked'); if (!v) return; a[q.key] = v.value; }
    step++; render(); scrollUp();
  });
  let area;
  if (q.free) {
    area = node('textarea'); area.rows = 4; area.value = a.real || ''; area.setAttribute('aria-label', q.label); area.maxLength = 500; f.append(area);
  } else {
    q.choices().forEach(([v, t]) => { const l = node('label', undefined, 'choice'), i = node('input'); i.type = 'radio'; i.name = q.key; i.value = v; i.checked = a[q.key] === v; l.append(i, document.createTextNode(' ' + t)); f.append(l); });
    next.disabled = a[q.key] === undefined;
    f.onchange = e => { if (e.target.type === 'radio') { a[q.key] = e.target.value; next.disabled = false; if (q.key === 'pub') delete a.usage; } };
  }
  app.append(f, button('← Retour', () => { if (q.free) a.real = area.value.trim(); step--; render(); }, 'light'), next);
}

function ficheBlock(c, parent, heading) {
  const F = FICHES[c];
  parent.append(node(heading, `${F.pub} · ${LEVELS[Number(c[1]) - 1]}`));
  parent.append(node('p', F.welcome));
  const box = node('div', undefined, 'box');
  box.append(node('strong', 'Votre première mission (10 minutes)'), node('p', F.mission));
  parent.append(box, node('strong', 'Ressources en ligne, gratuites et en français'), linkList(F.links));
  const s = node('p', 'Disponibles pendant la formation : ' + F.soon.join(' ; ') + '.', 'hint');
  parent.append(s);
}

function showResult() {
  const c = code();
  app.append(node('h2', 'Votre parcours'));
  const p = node('p'); p.append(document.createTextNode('Votre code parcours : '), node('span', c, 'code'));
  app.append(p, node('p', "Indiquez ce code lors de votre inscription aux ateliers d'avril. Vous restez libre de choisir un autre groupe si vous le souhaitez.", 'hint'));
  ficheBlock(c, app, 'h3');
  if (a.freq === '0' && a.usage === '2') app.append(node('p', "Vous indiquez ne pas avoir utilisé l'IA ce mois-ci : le parcours « Consolider » peut aussi vous intéresser. Tous les parcours sont ouverts.", 'notice'));
  app.append(node('p', WORRY_TIPS[a.worry], 'notice'));
  if (a.real) { const r = node('div', undefined, 'box'); r.append(node('strong', 'À apporter en avril'), node('p', a.real)); app.append(r); }
  const tools = node('div', undefined, 'noprint');
  tools.append(button('🖨️ Enregistrer mon passeport en PDF', () => window.print()), button('📚 Voir tous les parcours', showLibrary, 'light'));
  app.append(tools);
  shareSection(c);
  app.append(button('↺ Recommencer', () => { Object.keys(a).forEach(k => delete a[k]); step = -1; render(); scrollUp(); }, 'light noprint'));
}

function showLibrary() {
  app.replaceChildren();
  app.append(node('h2', 'Tous les parcours'), node('p', 'Toutes les ressources sont ouvertes à tous : explorez librement les six parcours.'));
  if (LIBRARY_EXTRA_URL) { const l = node('a', 'Ressources Training Studio (fiches et défis)'); l.href = LIBRARY_EXTRA_URL; l.target = '_blank'; l.rel = 'noopener noreferrer'; const p = node('p'); p.append(l); app.append(p); }
  Object.keys(FICHES).forEach(c => { const d = node('section', undefined, 'fiche'); const h = node('p'); h.append(node('span', c, 'code')); d.append(h); ficheBlock(c, d, 'h3'); app.append(d); });
  const back = step >= questions.length ? button('← Revenir à mon parcours', () => { render(); scrollUp(); }) : button('← Accueil', () => { step = -1; render(); scrollUp(); });
  back.classList.add('noprint'); app.append(back); scrollUp();
}

function shareSection(c) {
  const section = node('section', undefined, 'noprint');
  section.append(node('h3', '📨 Partager mes besoins (facultatif)'), node('p', "Rien n'est envoyé automatiquement. Vous pouvez préparer un message récapitulatif, le relire, le modifier et décider vous-même de l'envoyer."));
  const lab = node('label'), consent = node('input'); consent.type = 'checkbox';
  lab.append(consent, document.createTextNode(" Je souhaite préparer un message avec mes réponses pour l'organisateur."));
  const prepare = button('Préparer mon message', () => prepareMessage(c, section)); prepare.disabled = true;
  consent.onchange = () => { prepare.disabled = !consent.checked; if (!consent.checked) { const o = section.querySelector('#share'); if (o) o.remove(); } };
  section.append(lab, node('div')); section.lastChild.append(prepare); app.append(section);
}

function prepareMessage(c, section) {
  const old = section.querySelector('#share'); if (old) old.remove();
  const box = node('div', undefined, 'box'); box.id = 'share';
  const lines = [`Code parcours : ${c} (${FICHES[c].pub}, ${LEVELS[Number(c[1]) - 1]})`, ...questions.slice(1, 5).map(q => `${q.label} ${label(q, a[q.key])}`), `Tâche réelle à apporter : ${a.real || '[à compléter]'}`];
  box.append(node('p', 'Voici le message proposé. Ne le signez que si vous acceptez que vos réponses soient associées à votre nom.'));
  const area = node('textarea'); area.rows = 12; area.value = "Bonjour,\n\nVoici mes besoins pour préparer la formation IA d'avril :\n\n" + lines.join('\n') + '\n\nCordialement'; box.append(area);
  const status = node('p'); status.setAttribute('role', 'status');
  box.append(button('Copier le message', async () => { try { await navigator.clipboard.writeText(area.value); status.textContent = 'Message copié. Aucun envoi effectué.'; } catch { area.focus(); area.select(); status.textContent = 'Sélectionnez le texte et copiez-le manuellement.'; } }));
  if (ORGANIZER_EMAIL) box.append(button('Ouvrir ma messagerie', () => { location.href = 'mailto:' + ORGANIZER_EMAIL + '?subject=' + encodeURIComponent('Ma boussole IA · ' + c) + '&body=' + encodeURIComponent(area.value); }));
  else box.append(node('small', "Adresse de l'organisateur non configurée : copiez le message et choisissez vous-même le destinataire."));
  box.append(status); section.append(box);
}
render();
