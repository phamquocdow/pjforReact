import { useState, useEffect } from "react";
// import "./App2.css";

export default function App2() {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCountries = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        "https://restcountries.com/v3.1/all?fields=name,capital,flags,population,region,area"
      );
      const data = await res.json();
      setCountries(data);
    } catch (err) {
      setError("Lỗi fetch data");
    }
    setLoading(false);
  };

  const searchCountries = async () => {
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
        setError("Không có dữ liệu");
      }
    } catch (err) {
      setError("Không tìm thấy");
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchCountries();
  }, []);

  return (
    <div className="App">
      <h1>Tìm kiếm quốc gia</h1>

      <div className="search">
        <input
          type="text"
          placeholder="Nhập quốc gia"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={searchCountries}>Tìm kiếm</button>
      </div>

      {loading && <h2>Loading...</h2>}
      {error && <h2>{error}</h2>}

      {!loading && !error && (
        <div className="grid">
          {countries.map((country) => (
            <div className="card" key={country.name.common}>
              <img src={country.flags?.png} alt={country.name?.common} />
              <h3>{country.name.common}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}