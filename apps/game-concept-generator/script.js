
let data = null;

// Load generator data
async function loadData() {
    try {
        const response = await fetch(
            "/apps/game-concept-generator/data.json"
        );

        if (!response.ok) {
            throw new Error("Failed to load data.json");
        }

        data = await response.json();

        populateGenres();

        document.getElementById("generate").disabled = false;

    } catch (error) {
        console.error(error);
        alert("Unable to load generator data.");
    }
}


// Utility: Pick a random item
function randomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}


// Generate title
function generateTitle() {
    return `${randomItem(data.titleFirst)} ${randomItem(data.titleSecond)}`;
}


// Generate concept
function generateConcept(selectedGenre = "random") {
    return {
        title: generateTitle(),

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


// Display concept
function displayConcept(concept) {
    document.getElementById("title").textContent = concept.title;

    document.getElementById("description").textContent =
        `${concept.genre} game set in ${concept.setting.toLowerCase()}.`;

    const details = [
        ["Genre", concept.genre],
        ["Setting", concept.setting],
        ["Theme", concept.theme],
        ["Core Mechanic", concept.mechanics],
        ["Main Objective", concept.objective],
        ["Art Style", concept.artStyle]
    ];

    const container = document.getElementById("details");
    container.replaceChildren();

    for (const [label, value] of details) {
        const wrapper = document.createElement("div");
        wrapper.className = "detail";

        const heading = document.createElement("strong");
        heading.textContent = label;

        const paragraph = document.createElement("p");
        paragraph.textContent = value;

        wrapper.append(heading, paragraph);
        container.append(wrapper);
    }

    document.getElementById("result").style.display = "block";
}


// Populate genre dropdown
function populateGenres() {
    const select = document.getElementById("genre");

    for (const genre of data.genres) {
        const option = document.createElement("option");

        option.value = genre;
        option.textContent = genre;

        select.append(option);
    }
}


// Generate using selected genre
function generate() {
    const genre = document.getElementById("genre").value;

    displayConcept(generateConcept(genre));
}


// Copy concept
async function copyConcept() {
    const title = document.getElementById("title").textContent;
    const details = document.querySelectorAll(".detail");

    const text = [
        title,
        "",
        ...Array.from(details).map(detail => {
            const label = detail.querySelector("strong").textContent;
            const value = detail.querySelector("p").textContent;

            return `${label}: ${value}`;
        })
    ].join("\n");

    const button = document.getElementById("copy");

    try {
        await navigator.clipboard.writeText(text);

        button.textContent = "Copied!";

        setTimeout(() => {
            button.textContent = "Copy Concept";
        }, 1500);

    } catch {
        button.textContent = "Copy Failed";
    }
}


// Event listeners
document.getElementById("generate").addEventListener("click", generate);
document.getElementById("regenerate").addEventListener("click", generate);
document.getElementById("copy").addEventListener("click", copyConcept);


// Initialize
document.getElementById("generate").disabled = true;
loadData();
