const $Title_N = document.getElementById("h1_nombre");

document.addEventListener("DOMContentLoaded", () => {
	console.log("Hello world");

	let nombreDeLangage = 27; // get_langage();

	$Title_N.textContent = nombreDeLangage;
});
