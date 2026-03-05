'use client';

import Link from "next/link";
import { Country } from "@/types";

type Props = {
    country: Country;
}

const CountryCard = ({ country }: Props) => {
    return (
        <Link href={`/country/${country.name.common.toLowerCase()}`} className="country-card">
            <img src={country.flags.png} alt={country.flags.alt || country.name.common} />
            <div className="country-card-body">
                <h3>{country.name.common}</h3>
                <p>{country.region}</p>
            </div>
        </Link>
    );
}

export default CountryCard;
