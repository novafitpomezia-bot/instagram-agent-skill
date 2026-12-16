# Kit grafico gennaio 2027

Un solo stile per tutto il mese. Si cambiano la foto e le frasi, non il layout.

## Regole fisse
- **Colori:** fondo nero `#0A0A0A`, testo bianco, grigio `#A6A6A6` per la riga piccola sopra il titolo. Il rosso Nova `#E30613` compare **una volta sola** per creatività: la barretta, il "+1" o il "€".
- **Font:** Montserrat. Il titolo ha una riga in grassetto (800) e una sottile (300). La riga sopra il titolo è piccola, in maiuscolo e spaziata ("GENNAIO 2027").
- **Foto:** sempre vere, della palestra, in **bianco e nero**, rilavorate in modo da togliere il giallo, alzare il contrasto e renderle più nitide. Le versioni a colori rilavorate sono in `foto/*-colore.jpg`.
- **In fondo:** "Inizi a gennaio, paghi da febbraio. / 24,90 €/mese".
- **Il pulsante NON c'è di default.** Nelle sponsorizzate il pulsante lo mette Meta ("Scopri di più", "Ulteriori informazioni"…) e con il modulo contatti nessuno deve scrivere INFO: una scritta nella grafica verrebbe contraddetta. Si aggiunge solo quando lo chiede il titolare (per esempio nelle storie: "Scrivici INFO"), con il campo `cta` nel JSON.
- **Logo:** bianco, sempre presente.
- **Zone sicure 9:16:** niente testo nei 300 px in alto e nei 400 px in basso.

## I 3 layout
1. **Foto:** foto in bianco e nero in alto, barretta rossa, testo sul nero sotto. Va bene per persone e sala.
2. **Numero:** foto scura a tutto schermo con un numero gigante vuoto (12, 0, 6:30…) e l'accento rosso. **Solo con foto senza volti** (sala, attrezzi, ring, Queenax): sulle persone il numero copre le facce.
3. **Solo grafica:** niente foto, una parola o un numero gigante in grigio scuro sullo sfondo e il testo grande. Serve quando non c'è una foto adatta.

## Come si fa una creatività nuova
1. Metti la foto in `foto/` (oppure chiedi a Claude di rilavorarla).
2. Aggiungi una riga in `creativita.json`, per esempio:
   `{"id":"B1","layout":"foto","foto":"nuova-bn.jpg","titolo":"Le scuse non sono incluse.","light":"Il trainer sì."}`
3. `node render.js B1` → in `out/` trovi `B1_9x16.png` e `B1_4x5.png`.

I campi sono:
- `layout` (`foto` / `numero` / `grafica`)
- `foto` e `pos` (inquadratura, es. `"center 30%"`)
- `kicker` (la riga piccola)
- `titolo` (grassetto) e `light` (sottile)
- `sub`
- `numero` e `rosso` (per i layout numero e grafica)
- `offerta` (cambia la prima riga in fondo)

## Il set attuale
| # | Layout | Frase |
|---|---|---|
| A1 | Foto (sala) | Il primo mese è nostro. / I prossimi 12 sono tuoi. |
| A2 | Grafica (GEN) | Inizi a gennaio. / Paghi da febbraio. |
| A3 | Numero (0 €) | Gennaio lo paghiamo noi. |
| A4 | Grafica (6:30) | Dopo il lavoro sei stanco? / Apriamo alle 6:30. |
| A5-finale | Numero (12+1) | Chiusura della clip di Dario |
| A6 | Foto (Dario) | Il trainer è incluso. / Non sei un numero. |

A3, A4 e A6 nel planning sono in movimento: queste immagini sono il fotogramma finale, da animare con le scritte che entrano una alla volta.
