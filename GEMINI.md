# Progetto: Creazione Sito Web per Artista Indipendente

## Obiettivo Generale
Generare i file HTML, CSS e JavaScript per un sito web portfolio di un artista indipendente in italiano. Il sito deve essere visivamente accattivante, moderno, minimale e focalizzato sulle opere. L'obiettivo è presentare l'artista e i suoi lavori, con la possibilità di venderli.

## Contesto Tecnico e Risorse
- **Server Documentazione Tecnica:** Hai accesso al server MCP `context7` per qualsiasi necessità di documentazione tecnica.
- **Accesso ai File:** Hai accesso in lettura all'intera directory del progetto. Le risorse principali sono:
    - **Directory Quadri:** `./paintings/` (contiene tutte le immagini delle opere in formato .jpg o .png).
    - **Foto Autore:** `./paintings/autore_foto.jpg` (da usare nella sezione biografia).
    - **File Contenuti:** `./info.md` (contiene i testi per biografia, mostre, recensioni, articoli e info contatti).

## Struttura del Sito e Funzionalità
Il sito dovrà essere composto da 4 pagine principali collegate da una barra di navigazione.

### 1. Pagina Principale / Galleria (index.html)
- **Header:** Logo/Nome dell'artista e menu di navigazione (Galleria, Biografia, Stile, Contatti).
- **Contenuto:** Una griglia (layout a card o masonry) che mostra le anteprime di tutti i quadri presenti nella directory `./paintings/`.
- **Interattività:**
    - Al passaggio del mouse su un quadro, mostra un'overlay con il nome del quadro (se disponibile).
    - Al click su un quadro, apri una finestra modale (utilizzando JavaScript) per visualizzarne i dettagli.
- **Modale Dettaglio Quadro:**
    - Immagine del quadro ingrandita.
    - Nome del quadro (se disponibile).
    - Storia/descrizione del quadro (se disponibile).
    - Prezzo (se disponibile).
    - Venduto (se è stato venduto).
    - Link "Acquista" (se disponibile).
    - **Specifica importante:** Se per un'immagine non viene trovata una voce corrispondente nel file `metadata.json`, la finestra modale deve mostrare **esclusivamente** l'immagine ingrandita, senza visualizzare alcun campo di testo (titolo, storia, prezzo, ecc.).
- **Footer:** Copyright, link ai social media, numero di telefono e indirizzo email dalla sezione `# Contatti` nel file `./info.md`.

### 2. Pagina Biografia (biografia.html)
- **Contenuto:**
    - Una sezione con la foto dell'artista (`./paintings/autore_foto.jpg`) affiancata dal testo della biografia.
    - Il testo della biografia deve essere estratto dal file `./info.md`, identificato dalla sezione `# Biografia`.
    - Alla fine della pagina c'è un bottone o un link che rimanda alla sezione Contatti.

### 3. Pagina Stile Artistico (stile.html)
- **Contenuto:**
    - Il contenuto della pagina ha il titolo "Dicono di me" che mostra recensioni e articoli di giornale. Il testo è da estrarre da `./info.md`, sotto le sezioni `# Recensioni (1,2,...)` e `# Articolo di giornale (1,2,...)`.

### 4. Pagina Contatti (contatti.html)
- **Contenuto:**
    - Una semplice pagina contatti chiara (con numero di telefono, email e social) per chi volesse contattare l'artista per possibili collaborazioni o acquisti dei quadri; le informazioni sono nella sezione `# Contatti` del file `./info.md`. Inoltre, la pagina ha un form per mandare un'email direttamente dal sito.

## Istruzioni di Implementazione (Fase 1: HTML/CSS/JS)

1.  **Design:**
    - **Stile:** Minimale, elegante, con ampi spazi bianchi per far risaltare le opere.
    - **Palette Colori:** Utilizza una palette di colori neutri (es. bianco, grigio chiaro, nero per il testo) per non competere con i colori dei quadri.
    - **Font:** Scegli un font sans-serif pulito e leggibile (es. Montserrat, Lato, Open Sans).

2.  **Tecnologia:**
    - Utilizza **HTML5 semantico** (`<header>`, `<footer>`, `<main>`, `<nav>`, `<section>`, `<article>`).
    - Utilizza **CSS3** per lo styling. Implementa un design responsive usando Flexbox o CSS Grid per la galleria e layout.
    - Utilizza **JavaScript (vanilla)** per le interattività (es. apertura modale, caricamento dinamico dei dati dei quadri).

3.  **Parsing del Contenuto:**
    - **`info.md`:** Il file è strutturato con header Markdown (`#`). Dovrai parsare il file per estrarre il contenuto relativo a ciascuna sezione (`# Biografia`, `# Recensione x`, `# Articolo di giornale x`, `# Contatti`) e inserirlo nelle pagine HTML corrispondenti.
    - **`paintings/`:** Per ottenere i metadati di ogni quadro (nome, storia, prezzo, link), assumi l'esistenza di un file `metadata.json` nella directory `paintings`. Scansiona la directory, e per ogni file immagine (es. `quadro1.jpg`), cerca una voce corrispondente in `metadata.json`.

    **Esempio di `metadata.json`:**
    ```
    [
      {
        "file": "quadro_astratto_1.jpg",
        "nome": "Caos Calmo",
        "storia": "Quest'opera rappresenta la tranquillità che si può trovare anche nei momenti più turbolenti della vita...",
        "prezzo": "€ 800",
        "venduto": false,
        "link_acquisto": "https://link.al.tuo.store/prodotto/1"
      },
      {
        "file": "ritratto_donna.png",
        "nome": "Sguardo",
        "storia": "Un ritratto che cattura l'essenza di un'emozione fugace."
      },
      {
        "file": "paesaggio_toscano.jpg"
      }
    ]
    ```

## Output Richiesto
Genera i seguenti file pronti per l'uso:
- `index.html`
- `biografia.html`
- `stile.html`
- `contatti.html`
- `style.css` (un unico foglio di stile)
- `script.js` (un unico file JavaScript)

Assicurati che i percorsi ai file siano corretti e che il sito sia navigabile e funzionante in locale.
