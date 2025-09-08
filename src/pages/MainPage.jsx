import React from "react";
import { data } from "react-router-dom";
export default function MainPage(){
    const [weather, setWeather] = React.useState(null);



    React.useEffect(() => {
        fetch("https://api.open-meteo.com/v1/forecast?latitude=43.5297&longitude=5.4474&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max,weathercode&timezone=Europe/Paris&forecast_days=7&current_weather=true")
        .then(response => response.json())
        .then(data =>{
            setWeather(data);
            console.log(data)
        })
    }, []);

    return (
    <div>
        <h1>Main Page</h1>
        {weather &&(
            <div>
                <p>{weather.current_weather.temperature} {weather.current_weather_units.temperature}</p>
                <p>{weather.current_weather.winddirection} {weather.current_weather_units.winddirection}</p>
                <p>{weather.current_weather.windspeed} {weather.current_weather_units.windspeed}</p>
                <p>{weather.timezone}</p>
                <p>{weather.latitude}</p>
                <p>{weather.longitude}</p>
                <p> {new Date(weather.current_weather.time).toLocaleDateString("fr-FR", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                    hour: "2-digit",
                    minute: "2-digit"
                })}
                </p>

            </div>
        )}
        
    </div>
    );
};