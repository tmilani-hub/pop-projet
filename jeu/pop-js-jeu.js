const API_URL = "./langages.json";

let langages = [];
let trouves = [];
let erreurs = 0;
let zoom = 1;

const $ = (id) => document.getElementById(id);

function reponses(langage) {
  return [langage.name, ...langage.alternatives];
}

function uneLettrePres(a, b) {
  if (a === b || Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (a[i] === b[i]) i++;
  return a.slice(i + 1) === b.slice(i + 1) || a.slice(i) === b.slice(i + 1) || a.slice(i + 1) === b.slice(i);
}

function toast(message, type) {
  const div = document.createElement("div");
  div.className = "toast " + type;
  div.textContent = message;
  $("toasts").append(div);
  setTimeout(() => div.remove(), 2500);
}

function afficher() {
  $("trouves").textContent = trouves.length;
  $("total").textContent = langages.length;
  $("points").textContent = trouves.reduce((total, l) => total + l.points, 0);
  document.querySelectorAll(".croix span").forEach((croix, i) => {
    croix.classList.toggle("erreur", i < erreurs);
  });
  $("liste-trouves").innerHTML = trouves.map((l) => `<li><img src="${l.logo}" alt="">${l.label}</li>`).join("");
}

function verifier(saisie) {
  const reponse = saisie.trim().toLowerCase();
  if (!reponse) return;

  const langage = langages.find((l) => reponses(l).includes(reponse));
  const proche = langages.some((l) => !trouves.includes(l) && reponses(l).some((r) => r.length >= 3 && uneLettrePres(reponse, r)));

  if (langage && trouves.includes(langage)) toast(langage.label + " : déjà trouvé", "deja");
  else if (langage) trouves.push(langage);
  else if (proche) toast("Indice : à une lettre près", "");
  else erreurs++;

  afficher();
}

function zoomer(valeur, x = innerWidth / 2, y = innerHeight / 2) {
  const vue = $("viewport");
  const nouveau = Math.min(4, Math.max(1, valeur));
  const ratio = nouveau / zoom;
  const left = (vue.scrollLeft + x) * ratio - x;
  const top = (vue.scrollTop + y) * ratio - y;
  zoom = nouveau;
  $("image-jeu").style.width = zoom * 100 + "%";
  $("image-jeu").style.height = zoom * 100 + "%";
  vue.scrollLeft = left;
  vue.scrollTop = top;
  $("zoom-range").value = zoom;
}

$("zoom-range").addEventListener("input", (e) => zoomer(Number(e.target.value)));
$("zoom-plus").addEventListener("click", () => zoomer(zoom + 0.5));
$("zoom-moins").addEventListener("click", () => zoomer(zoom - 0.5));

$("viewport").addEventListener("wheel", (e) => {
  e.preventDefault();
  zoomer(zoom - e.deltaY * (e.ctrlKey ? 0.01 : 0.002), e.clientX, e.clientY);
}, { passive: false });

let glisse = false;
$("viewport").addEventListener("mousedown", () => (glisse = true));
document.addEventListener("mouseup", () => (glisse = false));
document.addEventListener("mousemove", (e) => {
  if (glisse) $("viewport").scrollBy(-e.movementX, -e.movementY);
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("reponse").blur();
  else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
    $("form-reponse").classList.remove("none");
    $("reponse").focus();
  }
});

$("reponse").addEventListener("blur", () => $("form-reponse").classList.add("none"));

$("form-reponse").addEventListener("submit", (e) => {
  e.preventDefault();
  verifier($("reponse").value);
  $("reponse").value = "";
  $("reponse").blur();
});

$("btn-tiroir").addEventListener("click", () => $("tiroir").classList.toggle("none"));

fetch(API_URL)
  .then((reponse) => reponse.json())
  .then((data) => {
    langages = data;
    afficher();
  })
  .catch(() => {
    $("toasts").innerHTML = `<div class="toast">L'API ne répond pas</div>`;
  });
