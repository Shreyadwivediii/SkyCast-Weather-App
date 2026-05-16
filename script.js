const apiUrl =
    "https://api.openweathermap.org/data/2.5/weather?appid=78c23b8cf7cbbb4ee3f94a28a23e7fd1&units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");
const errorMsg = document.querySelector(".error-msg");

async function checkWeather(city) {
    if (city.trim() === "") {
        errorMsg.style.display = "block";
        errorMsg.innerHTML = "Please type a city name";
        return;
    }

    try {
        const response = await fetch(apiUrl + city);

        if (response.status === 404) {
            errorMsg.style.display = "block";
            errorMsg.innerHTML = "City not found. Try another city.";
            return;
        }

        const data = await response.json();

        errorMsg.style.display = "none";

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML =
            Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML =
            data.main.humidity + "%";
        document.querySelector(".wind").innerHTML =
            data.wind.speed + " km/h";
        document.querySelector(".condition").innerHTML =
            data.weather[0].main;

        if (data.weather[0].main === "Clouds") {
            weatherIcon.src = "./clouds.png";
        } 
        else if (data.weather[0].main === "Clear") {
            weatherIcon.src = "./clear.png";
        } 
        else if (data.weather[0].main === "Rain") {
            weatherIcon.src = "./rain.png";
        } 
        else if (data.weather[0].main === "Drizzle") {
            weatherIcon.src = "./drizzle.png";
        } 
        else if (data.weather[0].main === "Mist") {
            weatherIcon.src = "./mist.png";
        } 
        else if (data.weather[0].main === "Snow") {
            weatherIcon.src = "./snow.png";
        }
    } catch (error) {
        errorMsg.style.display = "block";
        errorMsg.innerHTML = "Something went wrong. Please try again.";
    }
}

searchBtn.addEventListener("click", function () {
    checkWeather(searchBox.value);
});

searchBox.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);
    }
});

checkWeather("Bhopal");