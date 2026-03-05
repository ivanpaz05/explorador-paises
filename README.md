# Explorador de Países

Práctica de Next.js que consume la API pública REST Countries para listar países, buscar por nombre y ver el detalle de cada uno.

## Cómo ejecutar

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en el navegador.

## Estructura

```
src/
├── app/
│   ├── components/
│   │   └── CountryCard.tsx   # Tarjeta reutilizable de país
│   ├── country/[name]/
│   │   └── page.tsx          # Página dinámica de detalle
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx              # Página principal con buscador
├── lib/api/
│   ├── axios.ts              # Instancia de axios
│   └── character.ts          # Llamadas a la API
└── types/
    ├── country.ts            # Tipo Country
    └── index.ts
```

## API

REST Countries — https://restcountries.com/
