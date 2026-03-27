import React, { useEffect, useState } from "react";
import "./App.css";
import { Link } from 'react-router-dom'; 

export default function SearchCountry() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [region, setRegion] = useState("");

  const fetchCountries = async () => {
    setLoading(true);
    setError("");

    setTimeout(async () => {
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,area`
        );
        const data = await res.json();
        setCountries(data);
      } catch (err) {
        setError("Don't have information");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };
  const fetchRegion = async () => {
    setLoading(true);
    setError("");

    setTimeout(async () => {
      try {
        const res = await fetch(
          `https://restcountries.com/v3.1/region/${region}`
        );
        const data = await res.json();
        setCountries(data);
        console.log(countries);
      } catch (err) {
        setError("Don't have information");
      } finally {
        setLoading(false);
      }
    }, 1000);
  };
  const searchCountry = async () => {
    if (search === "") {
      fetchCountries();
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch(
        `https://restcountries.com/v3.1/name/${search}?fields=name,capital,flags,population,region,area`
      );

      const data = await res.json();

      if (Array.isArray(data)) {
        setCountries(data);
      } else {
        setCountries([]);
        setError("Don't have information");
      }
    } catch (err) {
      setCountries([]);
      setError("Don't have information");
    }

    setLoading(false);
  };

  useEffect(() => {
    if (region === "") {
      fetchCountries();
      return;
    }
    fetchRegion();
  }, [region]);

  return (
    <div className="App">
      <h1>Country Explorer</h1>
      <div className="search">
        <input
          type="text"
          placeholder="Enter country name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={searchCountry}>Search</button>
      </div>
      <select onChange={(e) => setRegion(e.target.value)}>
        <option value="asia">Asia</option>
        <option value="europe">Europe</option>
        <option value="america">America</option>
        <option value="africa">Africa</option>
      </select>
      {loading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}
      {!loading && !error && (
        <div className="grid">
          {countries.map((country) => {
            const nativeName = Object.values(country.name?.nativeName || {})[0];
            return (
              <div className="card" key={country.name.common}>
                <img src={country.flags?.png} alt={country.name?.common} />

                <h3>{country.name?.common}</h3>

                <p>
                  <b>English official:</b> {country.name?.official}
                </p>

                <p>
                  <b>Native official:</b> {nativeName?.official}
                </p>

                <p>
                  <b>Native common:</b> {nativeName?.common}
                </p>

                <p>
                  <b>Capital:</b> {country.capital?.[0]}
                </p>

                <p>
                  <b>Region:</b> {country.region}
                </p>

                <p>
                  <b>Population:</b> {country.population?.toLocaleString()}
                </p>

                <p>
                  <b>Area:</b> {country.area?.toLocaleString()} km²
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
