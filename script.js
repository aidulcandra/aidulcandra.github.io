
async function loadShelf(elementId, dataFile) {
    const response = await fetch(dataFile);
    const items = await response.json();

    renderShelf(elementId, items);
}

loadShelf("apps-shelf", "data/apps.json");
loadShelf("games-shelf", "data/games.json");

function renderShelf(elementId, items) {
    const shelf = document.getElementById(elementId);

    shelf.innerHTML = items.map(item => `
        <article class="card">
            <img src="${item.image}" alt="${item.name}" loading="lazy">

            <div class="card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>
                <a href="${item.url}">Open →</a>
            </div>
        </article>
    `).join("");
}

renderShelf("apps-shelf", apps);
renderShelf("games-shelf", games);

document.getElementById("year").textContent =
    new Date().getFullYear();
