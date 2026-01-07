const input = document.getElementById("input-box");
const button = document.getElementById("search-button");
const movies = document.getElementById("display-section");

button.addEventListener("click", async function () {
    const movieName = input.value;

    if (movieName === "") {
        movies.innerHTML = "Enter movie name";
        return;
    }
    try {
        let response = await fetch(
            `https://www.omdbapi.com/?t=${movieName}&apikey=c6c606f6`
        );
        let data = await response.json();
        console.log(data);

        if (data.Response === "False") {
            movies.innerHTML = "Movie not found";
            return;
        }
        let details = {
            title: data.Title,
            year: data.Year,
            genre: data.Genre,
            runtime: data.Runtime,
            plot: data.Plot
        };
        movies.innerHTML = `
            <p>Title: ${details.title} <br>
            Year: ${details.year} <br>
            Genre: ${details.genre} <br>
            Runtime: ${details.runtime} <br>
            Plot: ${details.plot} </p>
        `;

    } 
    catch(error){
        movies.innerHTML = "Fetch Error";
    }
});
