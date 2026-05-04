const lista = document.getElementById("lista");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

async function buscarAnimes() {
  try {
    const resposta = await fetch("https://api.jikan.moe/v4/anime");
    const dados = await resposta.json();

    loading.style.display = "none";

    dados.data.slice(0, 20).forEach(anime => {
      const col = document.createElement("div");
      col.className = "col-md-3";

      col.innerHTML = `
        <div class="card">
          <img src="${anime.images.jpg.image_url}" class="card-img-top">
          <div class="card-body">
            <h5>${anime.title}</h5>
            <p>⭐ ${anime.score}</p>
            <a href="detalhes.html?id=${anime.mal_id}" class="btn btn-primary">
              Ver detalhes
            </a>
          </div>
        </div>
      `;

      lista.appendChild(col);
    });

  } catch (err) {
    loading.style.display = "none";
    error.textContent = "Erro ao carregar animes!";
  }
}

buscarAnimes();const busca = document.getElementById("busca");

busca.addEventListener("input", () => {
  const texto = busca.value.toLowerCase();
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const titulo = card.querySelector("h5").textContent.toLowerCase();
    card.parentElement.style.display = 
      titulo.includes(texto) ? "block" : "none";
  });
});