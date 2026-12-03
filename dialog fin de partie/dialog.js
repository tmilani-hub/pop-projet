const $endGame = document.getElementById("endGame");
const $close_dialog = document.getElementById("close_dialog");
const $form_end = document.getElementById("form_end");
const $nom_des_codes_trouvers = document.getElementById(
	"nom_des_codes_trouvers",
);

document.addEventListener("DOMContentLoaded", () => {
	console.log("Hello world");

	$endGame.showModal();
});

$close_dialog.addEventListener("click", () => {
	$endGame.close();
});

$form_end.addEventListener("submit", (event) => {
	event.preventDefault();
});


function nom_code_html_constructeur(nom) {
	return ``;
}