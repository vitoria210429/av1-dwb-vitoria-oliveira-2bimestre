const detalhes = document.getElementById("detalhes");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const params = new URLSearchParams(window.location.search);
const id = params.get("id");

async function buscarDetalhes() {
  try {
    const resposta = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
    const data = await resposta.json();
    const anime = data.data;

    loading.style.display = "none";

    detalhes.innerHTML = `
      <div class="card mx-auto" style="max-width: 500px;">
        <img src="${anime.images.jpg.image_url}" class="card-img-top">
        <div class="card-body">
          <h2>${anime.title}</h2>
          <p><strong>Episódios:</strong> ${anime.episodes}</p>
          <p><strong>Nota:</strong> ${anime.score}</p>
          <p>${anime.synopsis}</p>
        </div>
      </div>
    `;
  } catch (err) {
    loading.style.display = "none";
    error.textContent = "Erro ao carregar detalhes!";
  }
}

buscarDetalhes();