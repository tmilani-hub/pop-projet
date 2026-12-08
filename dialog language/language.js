// le dAilog
const $dailog = document.getElementById("language_dialog");

// bouton pour fermer le dialog
const $btn_close = document.getElementById("btn_close");

// tous les élément qui change
const $nom_L = document.getElementById("nom_L");
const $point_L = document.getElementById("point_L");
const $description_L = document.getElementById("description_L");
const $logo_L = document.getElementById("logo_L");

// test
let test = [
	{
		nom: "PHP",
		point: 1,
		description: `PHP: Hypertext Preprocessor, plus connu sous son sigle PHP (sigle auto-référentiel), est un langage de programmation libre, principalement utilisé pour produire des pages Web dynamiques via un serveur HTTP, mais pouvant également fonctionner comme n’importe quel langage interprété de façon locale. PHP est un langage impératif orienté objet. PHP a permis de créer un grand nombre de sites web célèbres, comme Facebook et Wikipédia. Il est considéré comme une des bases de la création de sites web dits dynamiques mais également des applications web.`,
		logo: "/assets/logo/16.png",
	},
];

document.addEventListener("DOMContentLoaded", () => {
	console.log("Hello world");

	$dailog.showModal();

	let index = 0;

	set_language_html(
		test[index].nom,
		test[index].point,
		test[index].description,
		test[index].logo,
	);
});

$btn_close.addEventListener("click", () => {
	$dailog.close();
});

// permet de mettre les textes et image dans le dialog
function set_language_html(nom, point, description, logo) {
	$nom_L.textContent = nom;
	$point_L.textContent = "+" + point + " pt";
	$description_L.textContent = description;
	$logo_L.src = logo;
}
