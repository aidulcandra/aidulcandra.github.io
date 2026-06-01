const langCard = {
  /** Initializes the language cards
   * @param {Object} data - The data object containing necessary information for initialization
   * @param {string} data.cardContainerSelector - The CSS selector for the container where the language cards will be appended
   * @param {Object} texts - The texts object containing the text for each language. The texts will be assigned to the corresponding elements using their IDs - Example: { en: { id1: "Hello", id2: "Welcome" }, id: { id1: "Halo", id2: "Selamat Datang" } }
   */
  init: function (selector, texts) {
    let language = localStorage.getItem("langCard.lang") || "en";

    const cardContainer = document.querySelector(selector);

    const enCard = document.createElement("div");
    enCard.classList.add("lang-card", language === "en" ? "top" : "bottom", "en");
    enCard.textContent = "EN";
    cardContainer.appendChild(enCard);

    const idCard = document.createElement("div");
    idCard.classList.add("lang-card", language === "id" ? "top" : "bottom", "id");
    idCard.textContent = "ID";
    cardContainer.appendChild(idCard);

    enCard.onclick = swapLangCards;
    idCard.onclick = swapLangCards;

    loadText(language);

    function swapLangCards() {
      enCard.classList.toggle("top");
      enCard.classList.toggle("bottom");
      idCard.classList.toggle("top");
      idCard.classList.toggle("bottom");
      if (enCard.classList.contains("top")) {
        loadText("en");
      } else {
        loadText("id");
      }
    }

    function loadText(lang) {
      localStorage.setItem("langCard.lang", lang);

      for (const id in texts[lang]) {
        document.querySelector("#" + id).textContent = texts[lang][id];
      }
    }
  },
};
