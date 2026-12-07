document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("search-input");
    const searchBtn = document.getElementById("search-btn");
    const resetBtn = document.getElementById("reset-btn");
    const resultsContainer = document.getElementById("results-container");
    const resultsTitle = document.getElementById("results-title");
    const resultsMessage = document.getElementById("results-message");
  
    const API_URL = "travel_recommendation_api.json";
    let apiData = null;
  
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
  
    function showPlaces(places, title) {
      resultsContainer.innerHTML = "";
      resultsMessage.hidden = true;
      resultsTitle.textContent = title;
      places.forEach((place, index) => {
        const card = createCard(place);
        card.style.animationDelay = `${index * 0.08}s`;
        resultsContainer.appendChild(card);
      });
    }
  
    function showMessage(message) {
      resultsContainer.innerHTML = "";
      resultsMessage.textContent = message;
      resultsMessage.hidden = false;
    }
  
    function findCategory(keyword) {
      if (keywordMap[keyword]) {
        return keywordMap[keyword];
      }
      for (const category of ["beaches", "temples", "countries"]) {
        if (category.startsWith(keyword) || keyword.startsWith(category.slice(0, -1))) {
          return category;
        }
      }
      return null;
    }
  
    function showFeatured() {
      if (!apiData) {
        showMessage("Sorry, we could not load recommendations right now.");
        return;
      }
      const featured = [
        ...apiData.beaches.slice(0, 2),
        ...apiData.temples.slice(0, 2),
        ...apiData.countries.slice(0, 2),
      ];
      showPlaces(featured, "Featured destinations");
    }
  
    function search(keyword) {
      if (!apiData) {
        showMessage("Sorry, we could not load recommendations right now.");
        return;
      }
  
      if (!keyword) {
        showFeatured();
        return;
      }
  
      const category = findCategory(keyword);
      if (category && Array.isArray(apiData[category])) {
        showPlaces(apiData[category], `${category[0].toUpperCase()}${category.slice(1)}`);
      } else {
        showMessage(
          `No recommendations found for "${keyword}". Try "beach", "temple" or "country".`
        );
      }
    }
  
    searchBtn.addEventListener("click", () => search(searchInput.value.trim().toLowerCase()));
  
    searchInput.addEventListener("input", () => {
      window.clearTimeout(searchInput._debounce);
      searchInput._debounce = window.setTimeout(() => {
        search(searchInput.value.trim().toLowerCase());
      }, 250);
    });
  
    searchInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        window.clearTimeout(searchInput._debounce);
        search(searchInput.value.trim().toLowerCase());
      }
    });
  
    resetBtn.addEventListener("click", () => {
      searchInput.value = "";
      showFeatured();
      searchInput.focus();
    });
  
    (async () => {
      apiData = await fetchRecommendations();
      showFeatured();
    })();
  });
  
