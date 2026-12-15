// variable
let langages = []; // tout les languages (charger grace a l'api)
let trouves = []; // tout les languages trouver durant la partie
let erreurs = 0; // en gros les vies
let zoom = 1; // zoom total dans l'image
let glisse = false; // drag and drop
let partieTerminee = false; // partie en cour ou terminer
let secondesEcoulees = 0; // total de seconde écouler depuis le début de la partie jusqu'a la fin
let minuteriePartie = null; // jsp
let fermeturePopup = null; // jsp
let timer = 0; // euhh... c'est pas le truc au-dessus ?

const SAVE_KEY = "pop-code-save";

// le truc le plus utilisé
const $ = (id) => document.getElementById(id);
const $All = (select) => document.querySelectorAll(select);

// une fonction bien utile. en vrai jsp
function reponses(langage) {
	return [langage.name, ...(langage.alternatives || [])];
}

// jsp
function sansUneLettre(mot, i) {
	return mot.slice(0, i) + mot.slice(i + 1);
}

// jsp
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

// fait apparaitre un message
function toast(message, type) {
	const div = document.createElement("div");

	div.className = "toast " + type;
	div.textContent = message;

	if (document.querySelectorAll(".toast").length > 0) {
		timer += 2500;

		setTimeout(() => {
			$("toasts").append(div);
			setTimeout(() => div.remove(), 2500);
		}, timer);
	} else {
		timer = 0;

		$("toasts").append(div);
		setTimeout(() => div.remove(), 2500);
	}
}

// affiche les languages dans language trouvés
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

	croix.forEach((element, index) =>
		element.classList.toggle("erreur", index < erreurs),
	);
}

// démare le timer
function demarrerChronometre() {
	if (minuteriePartie !== null) clearInterval(minuteriePartie);
	minuteriePartie = setInterval(() => secondesEcoulees++, 1000);
}

// formate le total de seconde en minute et seconde
function formaterDuree(secondes) {
	return (
		(Math.floor(secondes / 60) >= 10
			? Math.floor(secondes / 60)
			: "0" + Math.floor(secondes / 60)) +
		" : " +
		(secondes % 60 < 10 ? "0" + (secondes % 60) : secondes % 60)
	);
}

// ferme poppup-trouve
function fermerPopupTrouve() {
	if (fermeturePopup !== null) clearTimeout(fermeturePopup);
	fermeturePopup = null;
	if ($("popup-trouve").open) $("popup-trouve").close();
}

// popup quand un nom de code est trouvé
function afficherPopupTrouve(langage) {
	$("popup-logo").src = langage.logo;
	$("popup-logo").alt = langage.label;
	$("popup-titre").textContent = langage.label;
	$("popup-description").textContent =
		langage.description || "Aucune description disponible.";
	$("popup-trouve").showModal();
	fermeturePopup = setTimeout(fermerPopupTrouve, 10000);
}

// dialog fin de partie
function terminerPartie(isTrue = true) {
	if (partieTerminee) return;

	partieTerminee = isTrue;
	isTrue ? clearInterval(minuteriePartie) : null;
	isTrue ? (minuteriePartie = null) : null;

	$("score-final").textContent = `${$("points").textContent} pts`;
	$("vies-fin").textContent = `${Math.max(0, 3 - erreurs)} / 3`;
	$("duree-fin").textContent = formaterDuree(secondesEcoulees);
	$("langages-fin").textContent = `${trouves.length} / ${langages.length}`;

	for (const langage of trouves) {
		codeTrouverHTML(langage.label);
	}

	// if (!trouves.length) {
	// 	const element = document.createElement("li");
	// 	element.textContent = "Aucun langage trouvé";
	// 	liste.append(element);
	// } else {
	// 	for (const langage of trouves) {
	// 		const element = document.createElement("li");
	// 		element.textContent = langage.label;
	// 		liste.append(element);
	// 	}
	// }

	$("dialog-fin").showModal();
}

// restaure la sauvegarde (depuit le navigateur)
function restaurerSauvegarde() {
	let sauvegarde;
	try {
		sauvegarde = localStorage.getItem(SAVE_KEY);
	} catch (error) {
		toast("La sauvegarde locale est indisponible", "");
		return;
	}
	if (!sauvegarde) return;

	try {
		const progression = JSON.parse(sauvegarde);
		if (Array.isArray(progression.trouves)) {
			trouves = langages.filter((langage) =>
				progression.trouves.includes(langage.id),
			);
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
		toast("Sauvegarde restaurée", "");
	} catch (error) {
		toast("La sauvegarde locale est illisible", "");
	}
}

// permet de sauvergarder la partie
function sauvegarder() {
	if (!langages.length) {
		toast("Les langages ne sont pas encore chargés", "");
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
			}),
		);
		toast("Progression sauvegardée", "");
	} catch (error) {
		toast("Impossible d'enregistrer la progression", "");
	}
}

// verrifie si la saisie correspond a un nom de code
function verifier(saisie) {
	if (partieTerminee) return;

	const reponse = saisie.trim().toLowerCase();
	if (reponse === "") return;

	const langage = langages.find((l) => reponses(l).includes(reponse));
	const restants = langages.filter((l) => !trouves.includes(l));
	const proche = restants.some((l) =>
		reponses(l).some((r) => r.length >= 3 && uneLettrePres(reponse, r)),
	);

	if (langage && trouves.includes(langage))
		toast(langage.label + " : déjà trouvé", "deja");
	else if (langage) {
		trouves.push(langage);
		afficherPopupTrouve(langage);
	} else if (proche) toast("Indice : à une lettre près", "");
	else erreurs++;

	afficher();
	if (erreurs >= 3) terminerPartie();
}

// apparament c'est pour zoomer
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

// pour afficher le nom dans l'hmtl (coté dialog de fin)
function codeTrouverHTML(nom) {
	const newName = document.createElement("h5");
	newName.classList.add("nom_code", "color_blue");
	newName.textContent = nom;

	if ($("liste-fin").children.length < 6) {
		$("liste-fin").prepend(newName);
	} else {
		$("plus-de-nom").classList.remove("none");
		newName.classList.add("none");

		$("liste-fin").prepend(newName);

		let all_none = $("liste-fin").querySelectorAll(".none");

		$("plus-de-nom").textContent =
			"+" + all_none.length + (all_none.length == 1 ? " autre" : " autres");
	}
}

$("close-dialog").addEventListener("click", () => {
	$("dialog-fin").close();
});

// afficher plus de nom grace au bouton qui apparait dés qu'il y a plus de 5 nom
$("plus-de-nom").addEventListener("click", () => {
	let all_none = $("liste-fin").querySelectorAll(".none");

	if (all_none.length == 0) {
		for (let i = 0; i < $("liste-fin").children.length - 6; i++) {
			$("liste-fin").children[i].classList.add("none");
		}
		all_none = $("liste-fin").querySelectorAll(".none");
		$("plus-de-nom").textContent =
			"+" + all_none.length + " autre" + (all_none.length == 1 ? "" : "s");
	} else {
		for (let i = 0; i < all_none.length; i++) {
			all_none[i].classList.remove("none");
		}

		$("plus-de-nom").textContent =
			"-" + all_none.length + " autre" + (all_none.length == 1 ? "" : "s");
	}
});

// addevent pour le zoom
$("zoom-range").addEventListener("input", () =>
	zoomer(Number($("zoom-range").value)),
);
$("zoom-plus").addEventListener("click", () => zoomer(zoom + 0.5));
$("zoom-moins").addEventListener("click", () => zoomer(zoom - 0.5));
$("viewport").addEventListener(
	"wheel",
	(e) => {
		e.preventDefault();
		zoomer(zoom - e.deltaY / 200, e.clientX, e.clientY);
	},
	{ passive: false },
);

// je crois que c'est pour ce déplacer
$("viewport").addEventListener("mousedown", () => (glisse = true));
document.addEventListener("mouseup", () => (glisse = false));
document.addEventListener(
	"mousemove",
	(e) => glisse && $("viewport").scrollBy(-e.movementX, -e.movementY),
);

// début de la saisie
document.addEventListener("keydown", (e) => {
	if (partieTerminee) return;
	if (e.key === "Escape") return $("reponse").blur();
	if (e.key.length > 1 || e.ctrlKey) return;

	$("form-reponse").classList.remove("none");
	$("reponse").focus();
});

// jsp
$("reponse").addEventListener("blur", () =>
	$("form-reponse").classList.add("none"),
);

// jsp
$("btn-tiroir").addEventListener("click", () => {
	const ouvert = $("tiroir").classList.toggle("none");

	$("btn-tiroir").setAttribute("aria-expanded", String(!ouvert));
});

$("btn-dialog").addEventListener("click", () => {
	$("dialog-fin").showModal();
});

// jsp
$("btn-fermer-tiroir").addEventListener("click", () => {
	$("tiroir").classList.add("none");

	$("btn-tiroir").setAttribute("aria-expanded", "false");
});

// addevent pour sauvegarder
$("btn-sauvegarder").addEventListener("click", sauvegarder);

// jps trop pourquoi ya ça
$("dialog-fin").addEventListener("cancel", (e) => e.preventDefault());

// quand la popup de language trouver se ferme
$("popup-trouve").addEventListener("close", () => {
	if (fermeturePopup !== null) clearTimeout(fermeturePopup);
	fermeturePopup = null;
});

// ferme la popup
$("popup-fermer").addEventListener("click", fermerPopupTrouve);

// btn pour rejouer
$("btn-rejouer").addEventListener("click", () => {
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
	$("reponse").value = "";
	afficher();
	zoomer(1);

	$("dialog-fin").close();
	if (erreurSauvegarde)
		toast("La sauvegarde locale n'a pas pu être effacée", "");
});

// btn revenir au menu
$("btn-menu").addEventListener("click", () => {
	if ($("delete-save").checked) {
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
		$("reponse").value = "";
		afficher();
		zoomer(1);

		$("dialog-fin").close();
		if (erreurSauvegarde)
			toast("La sauvegarde locale n'a pas pu être effacée", "");

		window.location.href = "../accueil/accueil.html";
	} else {
		window.location.href = "../accueil/accueil.html";
	}
});

// jsp
$("form-reponse").addEventListener("submit", (e) => {
	e.preventDefault();
	verifier($("reponse").value);
	$("reponse").value = "";
	$("reponse").blur();
});

// démare le timer
demarrerChronometre();

// pour la musique
const lecteurMusique = $("music-player");
const controleMusique = $("music-control");
const volumeMusique = $("music-volume");

// demarre la musique
function demarrerMusique() {
	if (!lecteurMusique.currentSrc || !lecteurMusique.paused) return;
	lecteurMusique
		.play()
		.then(() => {
			document.removeEventListener("pointerdown", demarrerMusique);
		})
		.catch((error) => {
			if (error.name !== "NotAllowedError")
				toast("La lecture de la musique a échoué", "");
		});
}

// gére le volume de la musique
volumeMusique.addEventListener("input", () => {
	lecteurMusique.volume = Number(volumeMusique.value);
	try {
		localStorage.setItem("pop-code-volume", volumeMusique.value);
	} catch (error) {
		toast("Le volume ne peut pas être enregistré", "");
	}
});

// jsp
document.addEventListener("pointerdown", demarrerMusique);

// va chercher les musiques
fetch("../music-list")
	.then((reponse) => {
		if (!reponse.ok) throw new Error("Liste musicale indisponible");
		return reponse.json();
	})
	.then((fichiers) => {
		if (!fichiers.length) return;
		lecteurMusique.src = "../music/" + encodeURIComponent(fichiers[0]);
		try {
			volumeMusique.value =
				localStorage.getItem("pop-code-volume") || volumeMusique.value;
		} catch (error) {
			toast("Le réglage du volume est indisponible", "");
		}
		lecteurMusique.volume = Number(volumeMusique.value);
		volumeMusique.value = lecteurMusique.volume;
		controleMusique.hidden = false;
		demarrerMusique();
	})
	.catch(() => toast("Impossible de charger la musique", ""));

// api
fetch("http://localhost:3000/language")
	.then((reponse) => reponse.json())
	.then((data) => {
		const racineProjet = new URL("../", window.location.href);
		langages = data.map((langage) => {
			const nom = langage.name || langage.nom || "";
			const acronyme = langage.acronyme || langage.acronime || "";
			const logo = String(langage.logo || "")
				.replace(/^(\.\.\/)+/, "")
				.replace(/^\.\//, "")
				.replace(/^\/+/, "");
			const alternatives = Array.isArray(langage.alternatives)
				? [...langage.alternatives]
				: [];
			if (acronyme) alternatives.push(acronyme);

			return {
				id: langage.id,
				name: nom.toLowerCase(),
				label: langage.label || langage.libelle || nom,
				description: langage.description || "",
				logo: new URL(logo, racineProjet).href,
				points: Number.isFinite(Number(langage.points))
					? Number(langage.points)
					: 1,
				alternatives: [
					...new Set(alternatives.map((reponse) => reponse.toLowerCase())),
				],
			};
		});
		restaurerSauvegarde();
		afficher();
	})
	.catch(() => toast("Impossible de charger les langages", ""));
