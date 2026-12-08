const API_URL = "./langages.json";

let langages = [];
let trouves = [];
let erreurs = 0;
let zoom = 1;
let glisse = false;
const debut = Date.now();

const $ = (id) => document.getElementById(id);

function reponses(langage) {
  return [langage.name, ...langage.alternatives];
}

function sansUneLettre(mot, i) {
  return mot.slice(0, i) + mot.slice(i + 1);
}

function uneLettrePres(a, b) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if (a !== b && (sansUneLettre(a, i) === b || sansUneLettre(b, i) === a || sansUneLettre(a, i) === sansUneLettre(b, i))) return true;
  }
  return false;
}

function toast(message, type) {
  const div = document.createElement("div");
  div.className = "toast " + type;
  div.textContent = message;
  $("toasts").append(div);
  setTimeout(() => div.remove(), 2500);
}

function afficher() {
  let points = 0;
  let liste = "";
  for (const l of trouves) {
    points += l.points;
    liste += `<li><img src="${l.logo}" alt="">${l.label}</li>`;
  }
  $("trouves").textContent = trouves.length;
  $("total").textContent = langages.length;
  $("points").textContent = points;
  $("liste-trouves").innerHTML = liste;
  const croix = document.querySelectorAll(".croix span");
  for (let i = 0; i < erreurs && i < croix.length; i++) croix[i].classList.add("erreur");
}

function verifier(saisie) {
  const reponse = saisie.trim().toLowerCase();
  if (reponse === "") return;

  const langage = langages.find((l) => reponses(l).includes(reponse));
  const restants = langages.filter((l) => !trouves.includes(l));
  const proche = restants.some((l) => reponses(l).some((r) => r.length >= 3 && uneLettrePres(reponse, r)));

  if (langage && trouves.includes(langage)) toast(langage.label + " : déjà trouvé", "deja");
  else if (langage) {
    trouves.push(langage);
    ficheLangage(langage);
  }
  else if (proche) toast("Indice : à une lettre près", "");
  else erreurs++;

  afficher();
  if (erreurs >= 3 || trouves.length === langages.length) finDePartie();
}

function ficheLangage(langage) {
  $("nom_L").textContent = langage.label;
  $("point_L").textContent = "+" + langage.points + " pt" + (langage.points > 1 ? "s" : "");
  $("description_L").textContent = langage.description;
  $("logo_L").src = langage.logo;
  $("logo_L").alt = "logo " + langage.label;
  $("language_dialog").showModal();
}

function finDePartie() {
  const gagne = erreurs < 3;
  const secondes = Math.floor((Date.now() - debut) / 1000);
  const deux = (n) => String(n).padStart(2, "0");
  $("fin_partiePlusRaison_dialog").textContent = gagne ? "FIN DE PARTIE · TOUT TROUVÉ" : "FIN DE PARTIE · PLUS DE VIES";
  $("score_code").textContent = trouves.length + " / " + langages.length;
  $("vies").textContent = 3 - erreurs + " / 3";
  $("temps").textContent = deux(Math.floor(secondes / 60)) + " : " + deux(secondes % 60);
  $("nom_validee").textContent = trouves.length + " validé" + (trouves.length > 1 ? "s" : "");
  $("nom_des_codes_trouvers").innerHTML = trouves.map((l) => `<h5 class="nom_code color_blue">${l.label}</h5>`).join("");
  $("endGame").showModal();
}

function zoomer(valeur, x = innerWidth / 2, y = innerHeight / 2) {
  const vue = $("viewport");
  const ratio = Math.min(4, Math.max(1, valeur)) / zoom;
  const left = (vue.scrollLeft + x) * ratio - x;
  const top = (vue.scrollTop + y) * ratio - y;
  zoom = zoom * ratio;
  $("image-jeu").style.width = $("image-jeu").style.height = zoom * 100 + "%";
  $("zoom-range").value = zoom;
  vue.scrollTo(left, top);
}

$("zoom-range").addEventListener("input", () => zoomer(Number($("zoom-range").value)));
$("zoom-plus").addEventListener("click", () => zoomer(zoom + 0.5));
$("zoom-moins").addEventListener("click", () => zoomer(zoom - 0.5));
$("viewport").addEventListener("wheel", (e) => { e.preventDefault(); zoomer(zoom - e.deltaY / 200, e.clientX, e.clientY); }, { passive: false });

$("viewport").addEventListener("mousedown", () => (glisse = true));
document.addEventListener("mouseup", () => (glisse = false));
document.addEventListener("mousemove", (e) => glisse && $("viewport").scrollBy(-e.movementX, -e.movementY));

document.addEventListener("keydown", (e) => {
  if ($("endGame").open || $("language_dialog").open) return;
  if (e.key === "Escape") return $("reponse").blur();
  if (e.key.length > 1 || e.ctrlKey) return;
  $("form-reponse").classList.remove("none");
  $("reponse").focus();
});

$("reponse").addEventListener("blur", () => $("form-reponse").classList.add("none"));
$("btn-tiroir").addEventListener("click", () => $("tiroir").classList.toggle("none"));

$("form-reponse").addEventListener("submit", (e) => {
  e.preventDefault();
  verifier($("reponse").value);
  $("reponse").value = "";
  $("reponse").blur();
});

$("btn_close").addEventListener("click", () => $("language_dialog").close());
$("close_dialog").addEventListener("click", () => $("endGame").close());
$("btn_menu").addEventListener("click", () => (location.href = "../accueil/accueil.html"));
$("btn_restart").addEventListener("click", () => location.reload());

fetch(API_URL)
  .then((reponse) => reponse.json())
  .then((data) => { langages = data; afficher(); })
  .catch(() => ($("toasts").innerHTML = `<div class="toast">L'API ne répond pas</div>`));
