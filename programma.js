const indirizzoEventi =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSzJ2Bca3BJYIwN3wkIp12804ieI4ixY6uPiwAMCQxXgCC88CkJITn1DIG-CpR4dNY_HrCb0Rnw4nCV/pub?gid=1097088755&single=true&output=csv";

const indirizzoSedi =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSzJ2Bca3BJYIwN3wkIp12804ieI4ixY6uPiwAMCQxXgCC88CkJITn1DIG-CpR4dNY_HrCb0Rnw4nCV/pub?gid=798106170&single=true&output=csv";

const contenitoreEventi = document.querySelector("#event-grid");

function creaElemento(tag, testo, classe) {
  const elemento = document.createElement(tag);
  elemento.textContent = testo;

  if (classe) {
    elemento.className = classe;
  }

  return elemento;
}

function formattaData(data) {
  const [anno, mese, giorno] = data.split("-").map(Number);
  const dataLocale = new Date(anno, mese - 1, giorno);

  return new Intl.DateTimeFormat("it-IT", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(dataLocale);
}

function creaScheda(evento, sedi) {
  // Nel CSV i valori, compresi gli ID, arrivano come testo.
  const sede = sedi.find((elemento) => elemento.id === evento.sede_id);

  const scheda = document.createElement("article");
  scheda.className = "event-card";

  const immagine = document.createElement("img");
  immagine.src = evento.immagine;
  immagine.alt = evento.immagine_alt;
  immagine.width = 900;
  immagine.height = 600;
  scheda.appendChild(immagine);

  const corpo = document.createElement("div");
  corpo.className = "event-body";

  corpo.appendChild(
    creaElemento(
      "p",
      `${formattaData(evento.data)} · ${evento.orario} · ${evento.categoria}`,
      "event-meta"
    )
  );

  corpo.appendChild(creaElemento("h3", evento.titolo));
  corpo.appendChild(creaElemento("p", evento.descrizione));

  const luogo = document.createElement("p");
  luogo.className = "event-place";

  const etichetta = document.createElement("strong");
  etichetta.textContent = "Sede: ";
  luogo.appendChild(etichetta);

  luogo.appendChild(
    document.createTextNode(
      sede ? `${sede.nome} — ${sede.indirizzo}` : "Sede da definire"
    )
  );

  corpo.appendChild(luogo);
  scheda.appendChild(corpo);

  return scheda;
}

async function leggiCSV(indirizzo) {
  const risposta = await fetch(indirizzo);

  if (!risposta.ok) {
    throw new Error("Non è stato possibile leggere un foglio pubblicato.");
  }

  const testo = await risposta.text();
  const risultato = Papa.parse(testo, {
    header: true,
    skipEmptyLines: true
  });

  if (risultato.errors.length > 0) {
    throw new Error("Il CSV contiene un errore di lettura.");
  }

  return risultato.data;
}

async function caricaProgramma() {
  try {
    const [eventi, sedi] = await Promise.all([
      leggiCSV(indirizzoEventi),
      leggiCSV(indirizzoSedi)
    ]);

    if (eventi.length === 0) {
      contenitoreEventi.textContent =
        "Al momento non ci sono eventi in programma.";
      return;
    }

    contenitoreEventi.replaceChildren();

    eventi.forEach((evento) => {
      contenitoreEventi.appendChild(creaScheda(evento, sedi));
    });
  } catch (errore) {
    contenitoreEventi.textContent =
      "Il programma non è disponibile. Riprova più tardi.";
    console.error("Errore nel caricamento del programma:", errore);
  }
}

caricaProgramma();
