const $Title_N = document.getElementById("h1_nombre");
const $Start_game_btn = document.getElementById("Start_game_btn");

document.addEventListener("DOMContentLoaded", () => {
	console.log("Hello world");

	let nombreDeLangage = 25; // get_langage();

	$Title_N.textContent = nombreDeLangage;
});

$Start_game_btn.addEventListener("click", () => {
	document.location = "../jeu/pop-code-jeu.html";
});
