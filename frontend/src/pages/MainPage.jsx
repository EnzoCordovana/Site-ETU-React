import React from "react";

/**
 * 
 * @returns La page MainPage qui affiche les données météo actuelles en utilisant l'API Open-Meteo.
 */
export default function MainPage() {
  const [weather, setWeather] = React.useState(null);

  React.useEffect(() => {
    fetch(
      "https://api.open-meteo.com/v1/forecast?latitude=43.5297&longitude=5.4474&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,windspeed_10m_max,weathercode&timezone=Europe/Paris&forecast_days=7&current_weather=true"
    )
      .then((response) => response.json())
      .then((data) => {
        setWeather(data);
      });
  }, []);

  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-blue-800">Météo du jour</h1>

      {weather ? (
        <div className="bg-white shadow-lg rounded-xl p-6 w-full max-w-md">
          <h2 className="text-2xl font-semibold mb-4 text-center text-gray-800">
            {new Date(weather.current_weather.time).toLocaleDateString("fr-FR", {
              weekday: "long",
              year: "numeric",
              month: "long",
              day: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </h2>

          <div className="grid grid-cols-2 gap-4 text-gray-700">
            <div className="flex flex-col items-center p-4 bg-blue-100 rounded-lg">
              <p className="font-semibold">Température</p>
              <p className="text-xl">
                {weather.current_weather.temperature} {weather.current_weather_units?.temperature}
              </p>
            </div>

            <div className="flex flex-col items-center p-4 bg-green-100 rounded-lg">
              <p className="font-semibold">Vitesse du vent</p>
              <p className="text-xl">
                {weather.current_weather.windspeed} {weather.current_weather_units?.windspeed}
              </p>
            </div>

            <div className="flex flex-col items-center p-4 bg-yellow-100 rounded-lg">
              <p className="font-semibold">Direction du vent</p>
              <p className="text-xl">
                {weather.current_weather.winddirection} {weather.current_weather_units?.winddirection}
              </p>
            </div>

            <div className="flex flex-col items-center p-4 bg-purple-100 rounded-lg">
              <p className="font-semibold">Coordonnées</p>
              <p className="text-sm">{weather.latitude}°, {weather.longitude}°</p>
            </div>
          </div>

          <p className="mt-4 text-center text-gray-600">Fuseau horaire : {weather.timezone}</p>
        </div>
      ) : (
        <p className="text-gray-500 mt-6">Chargement des données météo...</p>
      )}
    </div>
  );
}
