// !!! les noms de variable et constante ont étè ecrite a la va-vite, donc il faudra surement les changers !!!

// dialog de fin ou de redemarage
const $endGame = document.getElementById("endGame");

// le message en haut a gauche du dialog en orange
const $fin_partiePlusRaison_dialog = document.getElementById(
    "fin_partiePlusRaison_dialog",
);

// p disant le nombre de code validee durant la partie
const $nom_validee = document.getElementById("nom_validee");

// div conteneur des nom de code trouver durant la partie
const $nom_des_codes_trouvers = document.getElementById(
    "nom_des_codes_trouvers",
);

// score sur 27
const $score_code = document.getElementById("score_code");
// vies sur 3
const $temps = document.getElementById("temps");
// timer affichage
const $vies = document.getElementById("vies");

// form de fin ou de redemarage
const $form_end = document.getElementById("form_end");
// checkbox de delete de la sauvegarde
const $delete_save = document.getElementById("delete_save");

// btn fermeture
const $close_dialog = document.getElementById("close_dialog");
// btn pour afficher plus de nom de code ayant été trouver (surtout utiliser dans la fonction "nom_code_html_ajout")
const $plus_de_nom = document.getElementById("plus_de_nom");
// btn submit
const $btn_menu = document.getElementById("btn_menu");
const $btn_restart = document.getElementById("btn_restart");

// score de fin de partie
let score = 0;
let temps = 0;
let vies = 3;

// codes trouvers
let scores_name = [];

document.addEventListener("DOMContentLoaded", () => {
    console.log("Hello world");

    $endGame.showModal(); // pour directement avoir le dialog

    // initialisation des textes et autres
    $plus_de_nom.classList.add("none");
    $vies.textContent = vies + " / 3";
    $score_code.textContent = score + " / 27";
    $temps.textContent = "00 : 00";
    $nom_validee.textContent = score + " validé" + (score <= 1 ? "" : "s");

    // timer
    setInterval(() => {
        temps++;
        $temps.textContent =
            (Math.floor(temps / 60) >= 10
                ? Math.floor(temps / 60)
                : "0" + Math.floor(temps / 60)) +
            " : " +
            (temps % 60 < 10 ? "0" + (temps % 60) : temps % 60);
    }, 1000);
});

// btn pour fermer addenvent
$close_dialog.addEventListener("click", () => {
    $endGame.close();
});

// form submit !!! a finir !!!
$form_end.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData($form_end);

    // sauvegarder ou non
    const _delete = data.getAll("delete_save");

    console.log(_delete);

    // !---		code a ajouter pour le back 	---!
});

// afficher plus de nom grace au bouton qui apparait dés qu'il y a plus de 5 nom
$plus_de_nom.addEventListener("click", () => {
    let all_none = $nom_des_codes_trouvers.querySelectorAll(".none");

    if (all_none.length == 0) {
        for (let i = 0; i < $nom_des_codes_trouvers.children.length - 6; i++) {
            $nom_des_codes_trouvers.children[i].classList.add("none");
        }
        all_none = $nom_des_codes_trouvers.querySelectorAll(".none");
        $plus_de_nom.textContent =
            "+" +
            all_none.length +
            " autre" +
            (all_none.length == 1 ? "" : "s");
    } else {
        for (let i = 0; i < all_none.length; i++) {
            all_none[i].classList.remove("none");
        }

        $plus_de_nom.textContent =
            "-" +
            all_none.length +
            " autre" +
            (all_none.length == 1 ? "" : "s");
    }
});

// fonction utilisé dés que le joueur perd une vie (< je sais pas si ça va rester
function lost_a_life(num) {
    vies -= num;

    $vies.textContent = vies + " / 3";
}

// fonction utilisé dés qu'un nouveau nom est trouvé
function new_name_score(name) {
    score++;

    scores_name.push(name);
    nom_code_html_ajout(name);

    $score_code.textContent = score + " / 27";
    $nom_validee.textContent = score + " validé" + (score <= 1 ? "" : "s");
}

// pour afficher le nom dans l'hmtl (toujour coté dialog)
function nom_code_html_ajout(nom) {
    const newName = document.createElement("h5");
    newName.classList.add("nom_code", "color_blue");
    newName.textContent = nom;

    if ($nom_des_codes_trouvers.children.length < 6) {
        $nom_des_codes_trouvers.prepend(newName);
    } else {
        $plus_de_nom.classList.remove("none");
        newName.classList.add("none");

        $nom_des_codes_trouvers.prepend(newName);

        let all_none = $nom_des_codes_trouvers.querySelectorAll(".none");

        $plus_de_nom.textContent =
            "+" +
            all_none.length +
            (all_none.length == 1 ? " autre" : " autres");
    }
}
