// dialog de fin ou de redemarage
const $endGame = document.getElementById("endGame");

// btn fermeture
const $close_dialog = document.querySelectorAll("#close_dialog");
console.log($close_dialog);

// form de fin ou de redemarage
const $form_end = document.getElementById("form_end");

// div conteneur des nom de code trouver durant la partie
const $nom_des_codes_trouvers = document.getElementById(
	"nom_des_codes_trouvers",
);

// btn pour afficher plus de nom de code ayant été trouver (surtout utiliser dans la fonction "nom_code_html_ajout")
const $plus_de_nom = document.getElementById("plus_de_nom");

// p disant le nombre de code validee durant la partie
const $nom_validee = document.getElementById("nom_validee");

// score sur 27
const $score_code = document.getElementById("score_code");
// vies sur 3
const $temps = document.getElementById("temps");
// timer affichage
const $vies = document.getElementById("vies");

// score de fin de partie
let score = 0;
let temps = 0;
let vies = 3;

document.addEventListener("DOMContentLoaded", () => {
	console.log("Hello world");

	$endGame.showModal();

	$plus_de_nom.classList.add("none");

	setInterval(() => {
		temps++;
		$temps.textContent = Math.floor(temps / 60) + " : " + (temps % 60);
	}, 1000);

	$vies.textContent = vies + " / 3"

	// test a supprimer
	score++;
	nom_code_html_ajout("JavaScript");
	score++;
	nom_code_html_ajout("Ruby");
	score++;
	nom_code_html_ajout("html");
	score++;
	nom_code_html_ajout("php");
	score++;
	nom_code_html_ajout("c++");
	score++;
	nom_code_html_ajout("c++");


	$score_code.textContent = score + " / 27";
});

for (let i = 0; i > $close_dialog.length; i++) {
	$close_dialog[i].addEventListener("click", () => {
		$endGame.close();
	});
}

$form_end.addEventListener("submit", (event) => {
	event.preventDefault();
});

$plus_de_nom.addEventListener("click", () => {
	let all_none = $nom_des_codes_trouvers.querySelectorAll(".none");

	if (all_none.length == 0) {
		for (let i = 0; i < $nom_des_codes_trouvers.children.length - 6; i++) {
			$nom_des_codes_trouvers.children[i].classList.add("none");
		}
		all_none = $nom_des_codes_trouvers.querySelectorAll(".none");
		$plus_de_nom.textContent =
			"+" + all_none.length + (all_none.length == 1 ? " autre" : " autres");
	} else {
		for (let i = 0; i < all_none.length; i++) {
			all_none[i].classList.remove("none");
		}

		$plus_de_nom.textContent =
			"-" + all_none.length + (all_none.length == 1 ? " autre" : " autres");
	}
});

function nom_code_html_ajout(nom) {
	const newName = document.createElement("h5");
	newName.classList.add("nom_code", "color_blue");
	newName.textContent = nom;

	console.log();

	if ($nom_des_codes_trouvers.children.length < 6) {
		$nom_des_codes_trouvers.prepend(newName);
	} else {
		$plus_de_nom.classList.remove("none");
		newName.classList.add("none");

		$nom_des_codes_trouvers.prepend(newName);

		let all_none = $nom_des_codes_trouvers.querySelectorAll(".none");

		$plus_de_nom.textContent =
			"+" + all_none.length + (all_none.length == 1 ? " autre" : " autres");
	}

	$nom_validee.textContent = score + " validé" + (score == 1 ? "" : "s");
}
