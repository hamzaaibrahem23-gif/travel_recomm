document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const resetBtn = document.getElementById("reset-btn");
  const resultsContainer = document.getElementById("results-container");
  const emptyState = document.getElementById("empty-state");

  const API_URL = "travel_recommendation_api.json";

  const keywordMap = {
    beach: "beaches",
    beaches: "beaches",
    temple: "temples",
    temples: "temples",
    country: "countries",
    countries: "countries",
  };

  async function fetchRecommendations() {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
      }
      const data = await response.json();
      console.log("Fetched recommendations:", data);
      return data;
    } catch (error) {
      console.error("Failed to fetch recommendations:", error);
      return null;
    }
  }

  function clearResults() {
    resultsContainer.innerHTML = "";
    resultsContainer.appendChild(emptyState);
    emptyState.style.display = "";
    searchInput.value = "";
    searchInput.focus();
  }

  function createCard(place) {
    const card = document.createElement("article");
    card.className = "result-card";

    const img = document.createElement("img");
    img.src = place.imageUrl;
    img.alt = place.name;
    img.loading = "lazy";

    const body = document.createElement("div");
    body.className = "result-card-body";

    const title = document.createElement("h3");
    title.textContent = place.name;

    const desc = document.createElement("p");
    desc.textContent = place.description;

    body.appendChild(title);
    body.appendChild(desc);
    card.appendChild(img);
    card.appendChild(body);
    return card;
  }

  function showResults(places) {
    resultsContainer.innerHTML = "";
    places.forEach((place, index) => {
      const card = createCard(place);
      card.style.animationDelay = `${index * 0.08}s`;
      resultsContainer.appendChild(card);
    });
  }

  function showEmptyState(message) {
    resultsContainer.innerHTML = "";
    emptyState.querySelector("p").textContent = message;
    resultsContainer.appendChild(emptyState);
    emptyState.style.display = "";
  }

  async function handleSearch() {
    const keyword = searchInput.value.trim().toLowerCase();

    if (!keyword) {
      showEmptyState("Please enter a keyword, e.g. beach, temple or country.");
      return;
    }

    const data = await fetchRecommendations();
    if (!data) {
      showEmptyState("Sorry, we could not load recommendations right now.");
      return;
    }

    const category = keywordMap[keyword];

    if (category && Array.isArray(data[category])) {
      showResults(data[category]);
    } else {
      showEmptyState(
        `No recommendations found for "${searchInput.value.trim()}". Try "beach", "temple" or "country".`
      );
    }
  }

  searchBtn.addEventListener("click", handleSearch);
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      handleSearch();
    }
  });
  resetBtn.addEventListener("click", clearResults);
});
