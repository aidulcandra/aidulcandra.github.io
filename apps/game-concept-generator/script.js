const button = document.querySelector("#generateBtn");

button.addEventListener("click", async () => {
  button.disabled = true;
  button.textContent = "Generating...";

  try {
    const response = await fetch("https://game-concept-generator.vercel.app/api/generate");

    if (!response.ok) throw new Error("Generation failed");

    const data = await response.json();

    Object.entries(data).forEach(([key, value]) => {
      const element = document.getElementById(key);

      if (element) {
        element.textContent = value;
      }
    });

  } catch (error) {
    console.error(error);

  } finally {
    button.disabled = false;
    button.textContent = "Generate";
  }
});