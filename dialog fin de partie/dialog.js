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
const $plus_de_nom = document.getElementById("plus_de_nom"); // btnt
const $total_en_plus = document.getElementById("total_en_plus"); // span du nombre total en plus
const $pluriel_nom_en_plus = document.getElementById("pluriel_nom_en_plus"); // pluriel (je suis un bon français)

document.addEventListener("DOMContentLoaded", () => {
	console.log("Hello world");

	$endGame.showModal();

	$plus_de_nom.classList.add("none");

	nom_code_html_ajout("JavaScript");
	nom_code_html_ajout("Ruby");
	nom_code_html_ajout("html");
	nom_code_html_ajout("php");
	nom_code_html_ajout("c++");
	nom_code_html_ajout("c++");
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
	$nom_des_codes_trouvers.querySelectorAll("none");

	for (let i = 0; i > $nom_des_codes_trouvers.length; i++) {
		$nom_des_codes_trouvers[i].classList.remove("none");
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
	}
}
