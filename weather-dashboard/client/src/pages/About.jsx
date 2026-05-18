export default function About() {
  return (
    <div>
      <h1>About</h1>

      <h2>What is this?</h2>
      <p>A simple weather dashboard that lets you search current weather for any city and look up country info for travel planning.</p>

      <h2>Who is it for?</h2>
      <p>Students, commuters, and travelers who want quick weather and destination information without ads or clutter.</p>

      <h2>Data Sources</h2>
      <ul>
        <li>Weather: <a href="https://weatherstack.com" target="_blank" rel="noreferrer">Weatherstack API</a></li>
        <li>Country info: <a href="https://restcountries.com" target="_blank" rel="noreferrer">RestCountries API</a></li>
        <li>Database: <a href="https://supabase.com" target="_blank" rel="noreferrer">Supabase</a></li>
      </ul>

      <h2>Tech Stack</h2>
      <ul>
        <li>Frontend: React, Chart.js</li>
        <li>Backend: Node.js, Express</li>
        <li>Database: Supabase (PostgreSQL)</li>
        <li>Deployed on: Vercel</li>
      </ul>

      <h2>How to Use</h2>
      <ol>
        <li>Go to <strong>Home</strong>, type a city, and click Search.</li>
        <li>Click <strong>Save City</strong> to bookmark it.</li>
        <li>Go to <strong>Destination</strong> to look up a country by name.</li>
      </ol>
    </div>
  );
}
