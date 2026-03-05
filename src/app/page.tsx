'use client';

import { useEffect, useState } from "react";
import { getAllCountries } from "@/lib/api/character";
import { Country } from "@/types";
import CountryCard from "./components/CountryCard";

const Home = () => {
    const [countries, setCountries] = useState<Country[]>([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        getAllCountries().then((data) => {
            const sorted = data.sort((a, b) => a.name.common.localeCompare(b.name.common));
            setCountries(sorted);
        });
    }, []);

    const filtered = countries.filter((c) =>
        c.name.common.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="container">
            <h1>Explorador de Países</h1>
            <input
                type="text"
                placeholder="Buscar país..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
            />
            <div className="countries-grid">
                {filtered.map((country) => (
                    <CountryCard key={country.cca2} country={country} />
                ))}
            </div>
        </div>
    );
}

export default Home;
