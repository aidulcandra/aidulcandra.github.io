loadShelf("apps", "data/apps.json");
loadShelf("games", "data/games.json");

async function loadShelf(type, dataFile) {
    const response = await fetch(dataFile);
    const items = await response.json();

    renderShelf(type, items);
}

function renderShelf(type, items) {
    const elementId = `${type}-shelf`
    const shelf = document.getElementById(elementId);

    shelf.innerHTML = items.map(item => {
        const imageSrc = item.thumbnail_url ??
            `${type}/${item.slug}/thumbnail.png`

        const href = item.url ??
            `${type}/${item.slug}`

        return `
            <article class="card">
                <img src="${imageSrc}" alt="${item.name}" loading="lazy">

                <div class="card-content">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <a href="${href}">Open →</a>
                </div>
            </article>
        `
    }).join("");
}

document.getElementById("year").textContent =
    new Date().getFullYear();
