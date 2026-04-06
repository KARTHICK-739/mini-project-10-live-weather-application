import React from "react";

function Forecast({ forecast }) {
  return (
    <div className="forecast">
      {forecast.map((item, index) => (
        <div key={index} className="forecastCard">
          <p>{new Date(item.dt_txt).toLocaleDateString()}</p>

          <p>{item.main.temp} °C</p>

          <p>{item.weather[0].main}</p>
        </div>
      ))}
    </div>
  );
}

export default Forecast;
