;const input = document.getElementById('input');
const btn = document.getElementById('btn');
const weatherInfoHTML = document.getElementById('weather-info');
const url = 'https://api.openweathermap.org/data/2.5/weather';
const key = '115e96bb6de1d7090e741a3f3aa6e3c6';

async function getLocation(){
  try{
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${key}`)
    const data = await response.json();
    fetchWeather(data.coord.lat, data.coord.lon, input.value)
  } catch (err){
    alert('City not found or internet connection interupted')
  }
}
async function fetchWeather(lat, lon, city){
  let html = '';
  try{
    const response = await fetch(`${url}?lat=${lat}&lon=${lon}&appid=${key}`)
    const data = await response.json();
    console.log(data);
    html = `
    <p>City name: ${city}</p>
    <p>Current Weather: ${data.weather[0].main}</p>
    <p>Description: ${data.weather[0].description}</p>
    <p>Temperature: ${(data.main.temp - 273).toFixed(2)}&degC</p>
    <p>Humidity: ${data.main.humidity}
    `
    weatherInfoHTML.innerHTML = html;
    alert(data)
  } catch (err){
    alert(err)
  }
}

btn.addEventListener('click', getLocation);