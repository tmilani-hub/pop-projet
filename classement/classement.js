const table = document.querySelector('tbody');
const cherche = document.querySelector('.champrecherche');
const buttonjeu = document.getElementById("jeux")

async function language() {
    const a = await fetch('http://localhost:3000/language', {
        method: 'GET',
    });
    const data = await a.json();
    console.log(data);
    return data;
}

function creattableau(liste) {
    const tr = document.createElement('tr');
    const number = document.createElement('th');
    const name = document.createElement('th');
    const allias = document.createElement('th');
    const indicevisuel = document.createElement('th');
    const logo = document.createElement('th');
    const action = document.createElement('th');

    if (liste.id < 10) {
        number.textContent = '0' + liste.id;
    } else {
        number.textContent = liste.id;
    }
    name.textContent = liste.nom;
    if (liste.acronime != null) {
        allias.textContent = liste.acronime;
    }
    indicevisuel.textContent = liste.indice;
    action.innerHTML =
        '<button class="bleu">MODIFIER</button><button class="rouge">SUPRIMER</button>';

    logo.innerHTML = '<img class="logo" src="' + liste.logo + '" alt="">';
    action.classList.add('modification');
    allias.classList.add('bleu');

    tr.appendChild(number);
    tr.appendChild(name);
    tr.appendChild(allias);
    tr.appendChild(indicevisuel);
    tr.appendChild(logo);
    tr.appendChild(action);

    table.appendChild(tr);
}
document.addEventListener('DOMContentLoaded', async () => {
    let lag = await language();
    for (let i = 0; i < lag.length; i++) {
        creattableau(lag[i]);
    }
});
cherche.addEventListener('input', async (e) => {
    let lag = await language();

    table.innerHTML = '';
    for (let i = 0; i < lag.length; i++) {
        if (lag[i].nom.includes(cherche.value) == true) {
            creattableau(lag[i]);
        }
    }
});
buttonjeu.addEventListener("click", ()=>{
    
})