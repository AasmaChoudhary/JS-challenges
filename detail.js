let inputText = document.getElementById("input-box");
let searchButton = document.getElementById("search-button");
let titleText= document.getElementById("title");
let yearText = document.getElementById("year");
let imdbNum = document.getElementById("imdb");
let typeText = document.getElementById("type")
let posterImg = document.getElementById("img");
let summeryText = document.getElementById("summary");
let errorMsg = document.getElementById("error-msg");

searchButton.addEventListener('click', function(){
    const movieName = inputText.value.trim();
    if (movieName === "") {
        errorMsg.innerText = "Please enter a movie or series name.";
        clearMsg();
        return;
    }
    clearMsg();
    errorMsg.innerText = "";
    fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=c6c606f6`)
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        console.log(data);
        displayData(data);
        inputText.value = "";
    })
    .catch(function(error){
        errorMsg.innerText = `Error loading question: ${error.message}`;
        clearMsg()
    })

});

function displayData(data){
     if (data.Response === "False") {
        errorMsg.innerText = "Movie or series not found.";
        clearMsg();
        return;
    }
    titleText.innerText = `Title: ${data.Title}`;
    yearText.innerText = `Year: ${data.Year}`;
    typeText.innerText = `Type: ${data.Type}`;
    posterImg.src = data.Poster !== "N/A" ? data.Poster : "";
    imdbNum.innerText = `IMDB Rating: ${data.imdbRating}`;
    summeryText.innerText = `Plot: ${data.Plot}`;
}

function clearMsg(){
    titleText.innerText = "";
    yearText.innerText = "";
    imdbNum.innerText = "";
    summeryText.innerText = "";
    typeText.innerText = "";
    posterImg.src = "";
}
