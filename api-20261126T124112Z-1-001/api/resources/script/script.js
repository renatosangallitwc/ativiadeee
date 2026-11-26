async function load() {
    const REQUEST = await fetch("https://www.onepieceapi.com/api/devil-fruits");
    return await REQUEST.json();
}

let dados = await load();

let frutas = document.querySelector("#frutas");

dados.forEach((element) => {
    frutas.innerHTML += `
        <div class="card">
            <h2>♡ ${element.name.en} ♡</h2>
            <img src="${element.image_url}" alt="${element.name.en}">
        </div>
    `;
});


