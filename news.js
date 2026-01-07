let searchBtn = document.getElementById("searchBtn");
let searchInput = document.getElementById("searchInput");
let newsContainer = document.getElementById("news-container");
let errorDiv = document.getElementById("error");

searchBtn.addEventListener("click", function () {
    errorDiv.textContent = "";
    newsContainer.innerHTML = "";
    let keyword = searchInput.value.trim();

    if (keyword === "") {
    errorDiv.textContent = "Please enter a search keyword.";
    return;
    }

    fetch(`https://newsapi.org/v2/everything?q=${keyword}&pageSize=9&apiKey=907a546873554118b1ec25fd2baea6cc`)
    .then(function (response) {
        return response.json(); 
    })
    .then(function (data) {
        if (!data.articles || data.articles.length === 0) {
        errorDiv.textContent = "No news found for that keyword.";
        return;
        }
        dataDisplay(data)

    })
    .catch(function () {
        errorDiv.textContent = "Something went wrong. Please try again.";
        newsContainer.innerHTML="";
    });
});

function dataDisplay(data){
    data.articles.forEach(function (article) {
    let card = document.createElement("div");
    card.className = "news-card";

    card.innerHTML = `
        <p>${article.title || "No title"}</p>
        <p>${article.source?.name}</p>
        ${article.urlToImage 
            ? `<img src="${article.urlToImage}" alt="News Image">` 
            : `<div class="no-img">No image available</div>`}
        <p>${article.description || "No description available."}</p>`;
        newsContainer.appendChild(card);
    });

}

    