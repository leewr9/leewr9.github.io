(function () {
  document.addEventListener("DOMContentLoaded", function () {
    const searchPage = document.querySelector("[data-search-feed]");
    const input = document.querySelector("[data-search-input]");
    const results = document.querySelector("[data-search-results]");
    const template = document.querySelector("#search-result");

    if (!searchPage || !input || !results || !template) {
      console.error("Search page elements are missing.");
      return;
    }

    const query = new URLSearchParams(window.location.search).get("search");
    if (!query) return;

    input.value = query;
    const term = query.toLowerCase();

    fetch(searchPage.dataset.searchFeed)
      .then(function (response) {
        if (!response.ok) {
          throw new Error("Search feed request failed: " + response.status);
        }
        return response.json();
      })
      .then(function (items) {
        const fragment = document.createDocumentFragment();

        items.forEach(function (item) {
          if (
            item.search_omit === "true" ||
            ![item.title, item.content, item.category, item.tag].some(function (value) {
              return value.toLowerCase().includes(term);
            })
          ) {
            return;
          }

          const result = template.content.cloneNode(true);
          result.querySelector("[data-result-link]").href = item.link;
          result.querySelector("[data-result-title]").textContent = item.category + " " + item.title;
          result.querySelector("[data-result-category]").textContent = item.category;
          result.querySelector("[data-result-date]").textContent = item.date;
          result.querySelector("[data-result-preview]").textContent = item.preview;
          fragment.appendChild(result);
        });

        results.replaceChildren(fragment);
      })
      .catch(function (error) {
        console.error("Unable to load search results.", error);
        const message = document.createElement("li");
        message.setAttribute("role", "alert");
        message.textContent = "검색 결과를 불러오지 못했습니다. 다시 시도해 주세요.";
        results.replaceChildren(message);
      });
  });
})();
