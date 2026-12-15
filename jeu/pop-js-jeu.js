let langages = [];
let trouves = [];
let erreurs = 0;
let zoom = 1;
let glisse = false;
let partieTerminee = false;
let secondesEcoulees = 0;
let minuteriePartie = null;
let fermeturePopup = null;
const SAVE_KEY = 'pop-code-save';

const $ = (id) => document.getElementById(id);

function reponses(langage) {
    return [langage.name, ...(langage.alternatives || [])];
}

function sansUneLettre(mot, i) {
    return mot.slice(0, i) + mot.slice(i + 1);
}

function uneLettrePres(a, b) {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if (
            a !== b &&
            (sansUneLettre(a, i) === b ||
                sansUneLettre(b, i) === a ||
                sansUneLettre(a, i) === sansUneLettre(b, i))
        )
            return true;
    }
    return false;
}

function toast(message, type) {
    const div = document.createElement('div');
    div.className = 'toast ' + type;
    div.textContent = message;
    $('toasts').append(div);
    setTimeout(() => div.remove(), 2500);
}

function afficher() {
    let points = 0;
    let liste = '';
    for (const l of trouves) {
        points += l.points;
        liste += `<li><img src="${l.logo}" alt="">${l.label}</li>`;
    }
    $('trouves').textContent = trouves.length;
    $('total').textContent = langages.length;
    $('points').textContent = points;
    $('liste-trouves').innerHTML = liste;
    const croix = document.querySelectorAll('.croix span');
    croix.forEach((element, index) => element.classList.toggle('erreur', index < erreurs));
}

function demarrerChronometre() {
    if (minuteriePartie !== null) clearInterval(minuteriePartie);
    minuteriePartie = setInterval(() => secondesEcoulees++, 1000);
}

function formaterDuree(secondes) {
    const minutes = Math.floor(secondes / 60)
        .toString()
        .padStart(2, '0');
    const reste = (secondes % 60).toString().padStart(2, '0');
    return `${minutes}:${reste}`;
}

function fermerPopupTrouve() {
    if (fermeturePopup !== null) clearTimeout(fermeturePopup);
    fermeturePopup = null;
    if ($('popup-trouve').open) $('popup-trouve').close();
}

function afficherPopupTrouve(langage) {
    $('popup-logo').src = langage.logo;
    $('popup-logo').alt = langage.label;
    $('popup-titre').textContent = langage.label;
    $('popup-description').textContent = langage.description || 'Aucune description disponible.';
    $('popup-trouve').showModal();
    fermeturePopup = setTimeout(fermerPopupTrouve, 5000);
}

function terminerPartie() {
    if (partieTerminee) return;

    partieTerminee = true;
    clearInterval(minuteriePartie);
    minuteriePartie = null;
    $('score-final').textContent = `${$('points').textContent} pts`;
    $('vies-fin').textContent = `${Math.max(0, 3 - erreurs)} / 3`;
    $('duree-fin').textContent = formaterDuree(secondesEcoulees);
    $('langages-fin').textContent = `${trouves.length} / ${langages.length}`;
    const liste = $('liste-fin');
    liste.replaceChildren();
    if (!trouves.length) {
        const element = document.createElement('li');
        element.textContent = 'Aucun langage trouvé';
        liste.append(element);
    } else {
        for (const langage of trouves) {
            const element = document.createElement('li');
            element.textContent = langage.label;
            liste.append(element);
        }
    }
    $('dialog-fin').showModal();
}

function restaurerSauvegarde() {
    let sauvegarde;
    try {
        sauvegarde = localStorage.getItem(SAVE_KEY);
    } catch (error) {
        toast('La sauvegarde locale est indisponible', '');
        return;
    }
    if (!sauvegarde) return;

    try {
        const progression = JSON.parse(sauvegarde);
        if (Array.isArray(progression.trouves)) {
            trouves = langages.filter((langage) => progression.trouves.includes(langage.id));
        }
        erreurs = Number.isInteger(progression.erreurs)
            ? Math.min(3, Math.max(0, progression.erreurs))
            : 0;
        secondesEcoulees = Number.isInteger(progression.secondesEcoulees)
            ? Math.max(0, progression.secondesEcoulees)
            : 0;
        afficher();
        if (erreurs >= 3) terminerPartie();
        if (Number.isFinite(progression.zoom)) zoomer(progression.zoom);
        toast('Sauvegarde restaurée', '');
    } catch (error) {
        toast('La sauvegarde locale est illisible', '');
    }
}

function sauvegarder() {
    if (!langages.length) {
        toast('Les langages ne sont pas encore chargés', '');
        return;
    }

    try {
        localStorage.setItem(
            SAVE_KEY,
            JSON.stringify({
                trouves: trouves.map((langage) => langage.id),
                erreurs,
                zoom,
                secondesEcoulees,
            })
        );
        toast('Progression sauvegardée', '');
    } catch (error) {
        toast("Impossible d'enregistrer la progression", '');
    }
}

function verifier(saisie) {
    if (partieTerminee) return;

    const reponse = saisie.trim().toLowerCase();
    if (reponse === '') return;

    const langage = langages.find((l) => reponses(l).includes(reponse));
    const restants = langages.filter((l) => !trouves.includes(l));
    const proche = restants.some((l) =>
        reponses(l).some((r) => r.length >= 3 && uneLettrePres(reponse, r))
    );

    if (langage && trouves.includes(langage)) toast(langage.label + ' : déjà trouvé', 'deja');
    else if (langage) {
        trouves.push(langage);
        afficherPopupTrouve(langage);
    } else if (proche) toast('Indice : à une lettre près', '');
    else erreurs++;

    afficher();
    if (erreurs >= 3) terminerPartie();
}

function zoomer(valeur, x = innerWidth / 2, y = innerHeight / 2) {
    const vue = $('viewport');
    const ratio = Math.min(4, Math.max(1, valeur)) / zoom;
    const left = (vue.scrollLeft + x) * ratio - x;
    const top = (vue.scrollTop + y) * ratio - y;
    zoom = zoom * ratio;
    $('image-jeu').style.width = $('image-jeu').style.height = zoom * 100 + '%';
    $('zoom-range').value = zoom;
    vue.scrollTo(left, top);
}

$('zoom-range').addEventListener('input', () => zoomer(Number($('zoom-range').value)));
$('zoom-plus').addEventListener('click', () => zoomer(zoom + 0.5));
$('zoom-moins').addEventListener('click', () => zoomer(zoom - 0.5));
$('viewport').addEventListener(
    'wheel',
    (e) => {
        e.preventDefault();
        zoomer(zoom - e.deltaY / 200, e.clientX, e.clientY);
    },
    { passive: false }
);

$('viewport').addEventListener('mousedown', () => (glisse = true));
document.addEventListener('mouseup', () => (glisse = false));
document.addEventListener(
    'mousemove',
    (e) => glisse && $('viewport').scrollBy(-e.movementX, -e.movementY)
);

document.addEventListener('keydown', (e) => {
    if (partieTerminee) return;
    if (e.key === 'Escape') return $('reponse').blur();
    if (e.key.length > 1 || e.ctrlKey) return;
    $('form-reponse').classList.remove('none');
    $('reponse').focus();
});

$('reponse').addEventListener('blur', () => $('form-reponse').classList.add('none'));
$('btn-tiroir').addEventListener('click', () => {
    const ouvert = $('tiroir').classList.toggle('none');
    $('btn-tiroir').setAttribute('aria-expanded', String(!ouvert));
});
$('btn-fermer-tiroir').addEventListener('click', () => {
    $('tiroir').classList.add('none');
    $('btn-tiroir').setAttribute('aria-expanded', 'false');
});
$('btn-sauvegarder').addEventListener('click', sauvegarder);
$('dialog-fin').addEventListener('cancel', (e) => e.preventDefault());
$('popup-trouve').addEventListener('close', () => {
    if (fermeturePopup !== null) clearTimeout(fermeturePopup);
    fermeturePopup = null;
});
$('popup-fermer').addEventListener('click', fermerPopupTrouve);
$('btn-rejouer').addEventListener('click', () => {
    let erreurSauvegarde = false;
    try {
        localStorage.removeItem(SAVE_KEY);
    } catch (error) {
        erreurSauvegarde = true;
    }

    partieTerminee = false;
    erreurs = 0;
    trouves = [];
    secondesEcoulees = 0;
    demarrerChronometre();
    $('reponse').value = '';
    afficher();
    zoomer(1);
    $('dialog-fin').close();
    if (erreurSauvegarde) toast("La sauvegarde locale n'a pas pu être effacée", '');
});
$('btn-menu').addEventListener('click', () => {
    window.location.href = '../accueil/accueil.html';
});

$('form-reponse').addEventListener('submit', (e) => {
    e.preventDefault();
    verifier($('reponse').value);
    $('reponse').value = '';
    $('reponse').blur();
});

demarrerChronometre();

const lecteurMusique = $('music-player');
const controleMusique = $('music-control');
const volumeMusique = $('music-volume');

function demarrerMusique() {
    if (!lecteurMusique.currentSrc || !lecteurMusique.paused) return;
    lecteurMusique
        .play()
        .then(() => {
            document.removeEventListener('pointerdown', demarrerMusique);
        })
        .catch((error) => {
            if (error.name !== 'NotAllowedError') toast('La lecture de la musique a échoué', '');
        });
}

volumeMusique.addEventListener('input', () => {
    lecteurMusique.volume = Number(volumeMusique.value);
    try {
        localStorage.setItem('pop-code-volume', volumeMusique.value);
    } catch (error) {
        toast('Le volume ne peut pas être enregistré', '');
    }
});

document.addEventListener('pointerdown', demarrerMusique);

fetch('http://localhost:3000/music-list')
    .then((reponse) => {
        if (!reponse.ok) throw new Error('Liste musicale indisponible');
        return reponse.json();
    })
    .then((fichiers) => {
        if (!fichiers.length) return;
        lecteurMusique.src = '../music/' + encodeURIComponent(fichiers[0]);
        try {
            volumeMusique.value = localStorage.getItem('pop-code-volume') || volumeMusique.value;
        } catch (error) {
            toast('Le réglage du volume est indisponible', '');
        }
        lecteurMusique.volume = Number(volumeMusique.value);
        volumeMusique.value = lecteurMusique.volume;
        controleMusique.hidden = false;
        demarrerMusique();
    })
    .catch(() => toast('Impossible de charger la musique', ''));

fetch('http://localhost:3000/language')
    .then((reponse) => reponse.json())
    .then((data) => {
        const racineProjet = new URL('../', window.location.href);
        langages = data.map((langage) => {
            const nom = langage.name || langage.nom || '';
            const acronyme = langage.acronyme || langage.acronime || '';
            const logo = String(langage.logo || '')
                .replace(/^(\.\.\/)+/, '')
                .replace(/^\.\//, '')
                .replace(/^\/+/, '');
            const alternatives = Array.isArray(langage.alternatives)
                ? [...langage.alternatives]
                : [];
            if (acronyme) alternatives.push(acronyme);

            return {
                id: langage.id,
                name: nom.toLowerCase(),
                label: langage.label || langage.libelle || nom,
                description: langage.description || '',
                logo: new URL(logo, racineProjet).href,
                points: Number.isFinite(Number(langage.points)) ? Number(langage.points) : 1,
                alternatives: [...new Set(alternatives.map((reponse) => reponse.toLowerCase()))],
            };
        });
        restaurerSauvegarde();
        afficher();
    })
    .catch(() => toast('Impossible de charger les langages', ''));
