
import {
    loadData,
    generateConcept
} from "./game-concept-generator.js";

let data = null;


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


// Display generated concept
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


// Generate using selected genre
function generate() {
    const genre = document.getElementById("genre").value;

    const concept = generateConcept(data, genre);

    displayConcept(concept);
}


// Copy generated concept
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


// Initialize application
async function initialize() {
    const generateButton = document.getElementById("generate");

    generateButton.disabled = true;

    try {
        data = await loadData();

        populateGenres();

        generateButton.disabled = false;

    } catch (error) {
        console.error(error);
        alert("Unable to load generator data.");
    }
}


// Event listeners
document.getElementById("generate").addEventListener("click", generate);

document.getElementById("regenerate").addEventListener("click", generate);

document.getElementById("copy").addEventListener("click", copyConcept);


// Start application
initialize();
