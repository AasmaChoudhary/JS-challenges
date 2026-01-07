const input = document.getElementById("input-box")
const button = document.getElementById("search-button")
const movies = document.getElementById("display-section")

button.addEventListener("click", function(){
    let movieName = input.value;
    if (movieName === "") {
        movies.innerHTML = "Enter Name";
        return;
    }
    fetch(`https://www.omdbapi.com/?s=${movieName}&apikey=c6c606f6`)
    .then(function(Response){
        return Response.json();
    })
    .then(function(data){
        console.log(data);
        if (data.Response == "False"){
            movies.innerHTML='movie not found';
            return;
        }
        let list = [];
        data.Search.forEach(function(details){
            list.push(`
            <p>${details.Title} |
           ${details.Year}|
            ${details.Type}</p>
            `)
        })
        movies.innerHTML= list.join(" ");
    })
    .catch(function(){
        movies.innerHTML="error";
    })
})