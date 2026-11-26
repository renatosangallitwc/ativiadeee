async function loadData(cepUsuario) {
    const RESPONSE = await fetch(`https://viacep.com.br/ws/${cepUsuario}/json/`);
    if (!RESPONSE.ok) {
        console.log(RESPONSE.status);
        return false;
    }
    return RESPONSE.json();
}

let cep = Number(prompt("digite seu cep:"));

let dados = await loadData(cep);

let body = document.querySelector("body");

body.innerHTML =
    `
    <div>
<h1>Dados da Pesquisa</h1>
<h3>✦     ────୨ৎ────     ✦<h3>
<ul>
    <li><p>CEP: ${dados.cep}</li>
    <li><p>Rua: ${dados.logradouro}</li>
    <li><p>Bairro: ${dados.bairro}</li>
    <li><p>Cidade: ${dados.localidade}</li>
    <li><p>UF: ${dados.uf}</li>
    <li><p>Estado: ${dados.estado}</li>
    <li><p>Região: ${dados.regiao}</li>
    <li><p>DDD: ${dados.ddd}</li>
<h3>✦     ────୨ৎ────     ✦<h3>
</ul>
    </div>
`