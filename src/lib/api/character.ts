import { Country } from "@/types";
import { api } from "./axios";

export const getAllCountries = async () => {
    const response = await api.get<Country[]>("/all?fields=name,flags,flag,capital,region,population,languages,cca2");
    return response.data;
};

export const getCountryByName = async (name: string) => {
    const response = await api.get<Country[]>(`/name/${name}?fullText=true`);
    return response.data[0];
};
