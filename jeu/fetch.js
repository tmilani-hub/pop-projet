async function laguage() {
    const a = await fetch('http://localhost/pop-projet-main/pop-projet-main/language', {
        method: 'GET',
    });
    const data = await a.json();
    console.log(data);
    return await data;
}

document.addEventListener("DOMContentLoaded", async ()=>{
   let laguage = await fetch()
})

