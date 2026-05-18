import { useState, useEffect } from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [savedCities, setSavedCities] = useState([]);

  useEffect(() => { loadSavedCities(); }, []);

  async function loadSavedCities() {
    
    const res = await fetch('/api/cities');
    const data = await res.json();
    if (Array.isArray(data)) setSavedCities(data);
  }

  async function handleSearch(e) {
    e.preventDefault();
    setError('');
    setWeather(null);
    setLoading(true);
    
    const res = await fetch(`/api/weather?city=${encodeURIComponent(city)}`);
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error); return; }
    setWeather(data);
  }

  async function handleSave() {
    
    await fetch('/api/cities', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ city_name: weather.location, country: weather.country }),
    });
    loadSavedCities();
  }

  async function handleDelete(id) {
    await fetch(`/api/cities/${id}`, { method: 'DELETE' });
    loadSavedCities();
  }

  const chartData = weather ? {
    labels: ['Temperature (°F)', 'Humidity (%)', 'Wind Speed (mph)', 'Feels Like (°F)'],
    datasets: [{
      label: weather.location,
      data: [weather.temperature, weather.humidity, weather.wind_speed, weather.feels_like],
      backgroundColor: ['#4e9af1', '#66bb6a', '#ffa726', '#ab47bc'],
    }],
  } : null;

  return (
    <div>
      <h1>Weather Dashboard</h1>

      <form onSubmit={handleSearch}>
        <input
          value={city}
          onChange={e => setCity(e.target.value)}
          placeholder="Enter a city name"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}

      {weather && (
        <div className="card">
          <h2>{weather.location}, {weather.country}</h2>
          <img src={weather.icon} alt={weather.description} />
          <table>
            <tbody>
              <tr><th>Condition</th><td>{weather.description}</td></tr>
              <tr><th>Temperature</th><td>{weather.temperature}°F</td></tr>
              <tr><th>Feels Like</th><td>{weather.feels_like}°F</td></tr>
              <tr><th>Humidity</th><td>{weather.humidity}%</td></tr>
              <tr><th>Wind Speed</th><td>{weather.wind_speed} mph</td></tr>
            </tbody>
          </table>
          <button onClick={handleSave} style={{ marginTop: '12px', marginLeft: 0 }}>Save City</button>

          <h2>Current Conditions Chart</h2>
          <Bar data={chartData} />
        </div>
      )}

      <h2>Saved Cities</h2>
      {savedCities.length === 0 && <p>No saved cities yet.</p>}
      {savedCities.map(c => (
        <div className="city-row" key={c.id}>
          <span>{c.city_name}, {c.country}</span>
          <button className="delete" onClick={() => handleDelete(c.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
