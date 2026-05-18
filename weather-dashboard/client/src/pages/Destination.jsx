import { useState } from 'react';

export default function Destination() {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSearch(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    const res = await fetch(`/api/destination?country=${encodeURIComponent(query)}`);
    const data = await res.json();
    setLoading(false);
    if (!res.ok) { setError(data.error); return; }
    setResult(data);
  }

  return (
    <div>
      <h1>Destination Info</h1>
      <p>Search for a country to see key facts.</p>

      <form onSubmit={handleSearch}>
        <input
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Enter a country (e.g. Japan)"
        />
        <button type="submit">Search</button>
      </form>

      {error && <p className="error">{error}</p>}
      {loading && <p>Loading...</p>}

      {result && (
        <div className="card">
          <img src={result.flag} alt={`Flag of ${result.name}`} style={{ height: '60px', marginBottom: '12px' }} />
          <h2>{result.name}</h2>
          <table>
            <tbody>
              <tr><th>Capital</th><td>{result.capital}</td></tr>
              <tr><th>Region</th><td>{result.region}</td></tr>
              <tr><th>Population</th><td>{result.population}</td></tr>
              <tr><th>Currency</th><td>{result.currencies}</td></tr>
              <tr><th>Languages</th><td>{result.languages}</td></tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
