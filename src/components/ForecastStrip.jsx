const ForecastStrip = ({ data }) => {
  if (!data) return null;

  // The forecast API returns data every 3 hours
  // We filter to get one entry per day (at 12:00 PM)
  const dailyForecasts = data.list.filter((item) =>
    item.dt_txt.includes("12:00:00")
  );

  return (
    <div className="forecast-strip">
      <h3>5-Day Forecast</h3>
      <div className="forecast-strip__items">
        {dailyForecasts.map((item) => {
          const { dt_txt, main, weather } = item;
          const { icon, description } = weather[0];
          const date = new Date(dt_txt);

          return (
            <div className="forecast-item" key={dt_txt}>
              <p className="forecast-item__day">
                {date.toLocaleDateString("en-US", { weekday: "short" })}
              </p>
              <img
                src={`https://openweathermap.org/img/wn/${icon}.png`}
                alt={description}
              />
              <p className="forecast-item__temp">
                {Math.round(main.temp_max)}° / {Math.round(main.temp_min)}°
              </p>
              <p className="forecast-item__desc">{description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ForecastStrip;