
const DATA_URL = "/apps/game-concept-generator/data.json";

// Load generator database
export async function loadData() {
    const response = await fetch(DATA_URL);

    if (!response.ok) {
        throw new Error("Failed to load generator data.");
    }

    return await response.json();
}


// Pick a random item
function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}


// Generate random title
function generateTitle(data) {
    return `${randomItem(data.titleFirst)} ${randomItem(data.titleSecond)}`;
}


// Generate game concept
export function generateConcept(data, selectedGenre = "random") {
    return {
        title: generateTitle(data),

        genre: selectedGenre === "random"
            ? randomItem(data.genres)
            : selectedGenre,

        setting: randomItem(data.settings),
        theme: randomItem(data.themes),
        mechanics: randomItem(data.mechanics),
        objective: randomItem(data.objectives),
        artStyle: randomItem(data.artStyles)
    };
}
