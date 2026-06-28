let cityInput = document.querySelector("#city");

let searchCity = document.querySelector("#search");

let loader = document.querySelector(".loader");

let weatherCard =document.querySelector(".weather-Card");

let icon =document.querySelector("#weather-icon");

let searchedCity = document.querySelector("#searched-city");

let temp =document.querySelector("#temp");

let description = document.querySelector("#description");

let humidity = document.querySelector("#humidity");

let wind =document.querySelector("#wind");

let feels = document.querySelector("#feels");

let err = document.querySelector(".Moreinfo");

let errmsg = document.querySelector("#err");

let apiUrl = "https://api.openweathermap.org/data/2.5/weather";

let apiKey = "YOUR_API_KEY_HERE";

// let fullUrl = `${apiUrl}?q=${weatherState.city}&appid=${apiKey}&units=metric`;

const weatherState = {
    
    city : "",
    
    weatherData :{},
    
    loading : false,
    
    error:"", 
}

const readCity = () => {
    
    weatherState.city = cityInput.value.trim(); 
    
    console.log(weatherState.city);
}

const cityRegex =  /^[a-zA-Z\s-]+$/;

const validateInput = () => {
    
    if (!weatherState.city||
    
        /^\d+$/.test(weatherState.city)||
    
        !cityRegex.test(weatherState.city)
) {
      
    return false
    
}

else{

    return true

}

}

const showloader =() => {
     
   
    loader.classList.remove("hide");

    
    
}

const getWeather = async () => {
       
    let fullUrl = `${apiUrl}?q=${weatherState.city}&appid=${apiKey}&units=metric`;

       
    let response = await fetch(fullUrl);
       
       
    let data = await response.json();


    if (!response.ok || Number(data.cod) !== 200) {

    throw new Error(data.message || "City not found");

}

    return data 

}

const hideloader = () => {
    

    loader.classList.add("hide");

}
const displayWeather = () => {

    const data = weatherState.weatherData;

    weatherCard.classList.remove("hide");

    icon.src =
        `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;

    searchedCity.innerText = data.name;

    description.innerText = data.weather[0].description.replace(/\b\w/g,c=>c.toUpperCase());

    temp.innerText = `${Math.round(data.main.temp)} °C`;

    humidity.innerText = `${data.main.humidity}%`;

    wind.innerText = `${data.wind.speed} m/s`;

    feels.innerText = `${Math.round(data.main.feels_like)} °C`;

}
const showerror = (msg) => {

    weatherState.error = msg;
    
    errmsg.innerText = msg;
    
    err.classList.remove("hide");

}

const hideweather = () => {

        weatherCard.classList.add("hide");

}

const resetState = () => {

    weatherState.weatherData = {};

    weatherState.error = "";

};


const hideerror = () => {

    errmsg.innerText = "";

    err.classList.add("hide");

}

cityInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        searchCity.click();
    }
});
 
searchCity.addEventListener("click", async () => {

    hideerror();

    hideweather();

    resetState();

    readCity();

    if (!validateInput()) {

        showerror("Invalid city name");

        return;

    }
     
    
    try {

    

        searchCity.disabled = true;

        showloader();

        weatherState.weatherData = await getWeather();

        displayWeather();

    }

    catch(error){

        showerror(error.message);

    }

    finally{

        hideloader();
     
         searchCity.disabled = false;


    }

});