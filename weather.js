let input = document.getElementById("input-box");
let searchBtn = document.getElementById("search-button")
let detailsDiv = document.getElementById("details")

searchBtn.addEventListener("click", function(){
    let cityName = input.value.trim();
    if (cityName === ""){
       return  alert('Empty input');
    }
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${cityName}&count=1`)
    .then(function(response){
        return response.json();
    })
    .then(function(data){
        console.log(data);
        if (!data.results || data.results.length === 0) {
            alert ("City not found");
            return;
        }
        let longitude = data.results[0].longitude;
        let latitude = data.results[0].latitude;
        let cityName = data.results[0].name;
        let countryName = data.results[0].country;

        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`)
        .then(function(res){
            return res.json();
        })
        .then(function(weatherdata){
            if (!weatherdata.current_weather) {
                alert("Missing weather data");
                return;
            }
            detailsDiv.innerText = `
            CityName: ${cityName} 
            CountryName: ${countryName}
            Temperature(°C): ${weatherdata.current_weather.temperature}
            WindSpeed: ${weatherdata.current_weather.windspeed}
            `
        })

    })
    .catch(function(error){
        console.log(error.message);
    })
})
