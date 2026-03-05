export type Country = {
    name: {
        common: string;
        official: string;
    };
    flags: {
        png: string;
        svg: string;
        alt?: string;
    };
    capital?: string[];
    region: string;
    population: number;
    languages?: { [key: string]: string };
    flag: string;
    cca2: string;
}
