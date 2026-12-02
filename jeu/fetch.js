async function fetch() {
    const a = await fetch('https://example.org/products.json');
    if (!a.ok) {
        throw new Error(`reponse status: ${a.status}`);
    }

    const data = await a.json();
    console.log(data);
}

window.addEventListener("DOMContentLoaded", ()=>{
   let laguage = fetch()
})