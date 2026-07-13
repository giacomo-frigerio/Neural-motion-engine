# Neural Cinematic Web

Esperienza interattiva full-screen realizzata con React, TypeScript, Vite, Three.js e React Three Fiber.

## Requisiti

- Node.js 20 o superiore
- npm 10 o superiore
- Browser moderno con WebGL

## Avvio rapido

```bash
npm install
npm run dev
```

Aprire nel browser l'indirizzo mostrato dal terminale, normalmente:

```text
http://localhost:5173
```

## Comandi disponibili

```bash
npm run dev
```

Avvia il server di sviluppo con hot reload.

```bash
npm run build
```

Esegue il controllo TypeScript e genera la build di produzione in `dist`.

```bash
npm run preview
```

Avvia localmente la build di produzione.

```bash
npm run lint
```

Controlla il codice con ESLint.

## Interazioni

- Movimento del mouse: il campo neurale segue il puntatore.
- Click: genera un'onda d'urto.
- Pressione prolungata: inverte temporaneamente la forza gravitazionale.
- Doppio click: genera un doppio impulso.
- Inattività: la rete continua a respirare e muoversi autonomamente.

## Struttura

```text
src/
├── features/
│   └── neural-experience/
│       ├── components/
│       ├── hooks/
│       ├── utils/
│       ├── config.ts
│       ├── NeuralExperience.tsx
│       └── types.ts
├── styles/
├── App.tsx
└── main.tsx
```

## Personalizzazione

I parametri principali si trovano in:

```text
src/features/neural-experience/config.ts
```

Per modificare colori, testi e layout:

```text
src/styles/global.css
src/features/neural-experience/components/IntroOverlay.tsx
```

## Note sulle prestazioni

Il numero di particelle viene ridotto automaticamente sui dispositivi con pochi core o con `prefers-reduced-motion` attivo.
