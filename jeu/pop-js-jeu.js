const API_URL = "http://localhost:3000/api/languages";

let langages = [];
let trouves = [];
let erreurs = 0;

function normaliser(texte) {
  return texte.trim().toLowerCase();
}

function distance(a, b) {
  const ligne = [];
  for (let j = 0; j <= b.length; j++) ligne[j] = j;
  for (let i = 1; i <= a.length; i++) {
    let precedent = ligne[0];
    ligne[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const temp = ligne[j];
      ligne[j] = Math.min(
        ligne[j] + 1,
        ligne[j - 1] + 1,
        precedent + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
      precedent = temp;
    }
  }
  return ligne[b.length];
}

function reponsesDe(langage) {
  return [langage.name, ...(langage.alternatives || [])].map(normaliser);
}

function toast(message, type) {
  const el = document.createElement("div");
  el.className = "toast " + type;
  el.textContent = message;
  document.getElementById("toasts").append(el);
  setTimeout(() => el.remove(), 2500);
}

function afficherScore() {
  document.getElementById("trouves").textContent = trouves.length;
  document.getElementById("total").textContent = langages.length;
  document.getElementById("points").textContent = langages
    .filter((l) => trouves.includes(l.name))
    .reduce((total, l) => total + l.points, 0);
  document.querySelectorAll(".croix span").forEach((croix, i) => {
    croix.classList.toggle("erreur", i < erreurs);
  });
}

function afficherTiroir() {
  const liste = document.getElementById("liste-trouves");
  liste.innerHTML = "";
  for (const nom of trouves) {
    const langage = langages.find((l) => l.name === nom);
    const li = document.createElement("li");
    const img = document.createElement("img");
    img.src = langage.logo;
    img.alt = "";
    li.append(img, langage.displayName || langage.name);
    liste.append(li);
  }
}

function verifier(saisie) {
  const reponse = normaliser(saisie);
  if (!reponse) return;

  const langage = langages.find((l) => reponsesDe(l).includes(reponse));

  if (langage && trouves.includes(langage.name)) {
    toast((langage.displayName || langage.name) + " : déjà trouvé", "deja");
    return;
  }

  if (langage) {
    trouves.push(langage.name);
    afficherScore();
    afficherTiroir();
    return;
  }

  const proche = langages.some(
    (l) =>
      !trouves.includes(l.name) &&
      reponsesDe(l).some((r) => r.length >= 3 && distance(reponse, r) === 1),
  );
  if (proche) {
    toast("Indice : à une lettre près", "indice");
    return;
  }

  erreurs++;
  afficherScore();
}

async function chargerLangages() {
  const reponse = await fetch(API_URL);
  langages = await reponse.json();
  afficherScore();
}

const viewport = document.getElementById("viewport");
const image = document.getElementById("image-jeu");
const curseurZoom = document.getElementById("zoom-range");
const vue = { zoom: 1, x: 0, y: 0 };

function echelleBase() {
  return Math.max(
    innerWidth / image.naturalWidth,
    innerHeight / image.naturalHeight,
  );
}

function dessiner() {
  const echelle = echelleBase() * vue.zoom;
  vue.x = Math.min(
    0,
    Math.max(innerWidth - image.naturalWidth * echelle, vue.x),
  );
  vue.y = Math.min(
    0,
    Math.max(innerHeight - image.naturalHeight * echelle, vue.y),
  );
  image.style.transform = `translate(${vue.x}px, ${vue.y}px) scale(${echelle})`;
  curseurZoom.value = vue.zoom;
}

function zoomer(nouveauZoom, cx = innerWidth / 2, cy = innerHeight / 2) {
  nouveauZoom = Math.min(4, Math.max(1, nouveauZoom));
  const ratio = nouveauZoom / vue.zoom;
  vue.x = cx - (cx - vue.x) * ratio;
  vue.y = cy - (cy - vue.y) * ratio;
  vue.zoom = nouveauZoom;
  dessiner();
}

function centrer() {
  const echelle = echelleBase();
  vue.x = (innerWidth - image.naturalWidth * echelle) / 2;
  vue.y = (innerHeight - image.naturalHeight * echelle) / 2;
  dessiner();
}

viewport.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    zoomer(vue.zoom * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY);
  },
  { passive: false },
);

let glisse = null;
viewport.addEventListener("pointerdown", (e) => {
  glisse = { x: e.clientX - vue.x, y: e.clientY - vue.y };
  viewport.setPointerCapture(e.pointerId);
});
viewport.addEventListener("pointermove", (e) => {
  if (!glisse) return;
  vue.x = e.clientX - glisse.x;
  vue.y = e.clientY - glisse.y;
  dessiner();
});
viewport.addEventListener("pointerup", () => (glisse = null));

curseurZoom.addEventListener("input", () => zoomer(Number(curseurZoom.value)));
document
  .getElementById("zoom-plus")
  .addEventListener("click", () => zoomer(vue.zoom * 1.3));
document
  .getElementById("zoom-moins")
  .addEventListener("click", () => zoomer(vue.zoom / 1.3));

if (image.complete) centrer();
else image.addEventListener("load", centrer);
addEventListener("resize", dessiner);

document.getElementById("form-reponse").addEventListener("submit", (e) => {
  e.preventDefault();
  const champ = document.getElementById("reponse");
  verifier(champ.value);
  champ.value = "";
});

document.getElementById("btn-tiroir").addEventListener("click", () => {
  document.getElementById("tiroir").classList.toggle("ouvert");
});

document.getElementById("btn-sauvegarder").addEventListener("click", () => {
  localStorage.setItem("popcode-partie", JSON.stringify({ trouves, erreurs }));
});

chargerLangages();
