'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { getCountryByName } from "@/lib/api/character";
import { Country } from "@/types";

const CountryPage = () => {
    const params = useParams();
    const router = useRouter();
    const [country, setCountry] = useState<Country | null>(null);

    useEffect(() => {
        if (params.name) {
            getCountryByName(params.name as string).then((data) => {
                setCountry(data);
            });
        }
    }, [params.name]);

    if (!country) return <p>Cargando...</p>;

    const languages = country.languages ? Object.values(country.languages).join(", ") : "N/A";

    return (
        <div className="detail-container">
            <a className="back-link" onClick={() => router.push("/")}> Volver atrás</a>
            <img className="detail-flag" src={country.flags.png} alt={country.flags.alt || country.name.common} />
            <div className="detail-info">
                <h1>{country.name.common}</h1>
                <p><span>Nombre oficial:</span> {country.name.official}</p>
                <p><span>Capital:</span> {country.capital?.[0] || "N/A"}</p>
                <p><span>Región:</span> {country.region}</p>
                <p><span>Población:</span> {country.population.toLocaleString()}</p>
                <p><span>Idiomas:</span> {languages}</p>
            </div>
        </div>
    );
}

export default CountryPage;
