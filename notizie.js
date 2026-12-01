const indirizzoNotizie =
  "https://docs.google.com/spreadsheets/d/e/2PACX-1vSzJ2Bca3BJYIwN3wkIp12804ieI4ixY6uPiwAMCQxXgCC88CkJITn1DIG-CpR4dNY_HrCb0Rnw4nCV/pub?gid=1361393245&single=true&output=csv";

const contenitoreNotizie = document.querySelector("#news-list");

function formattaDataNotizia(valore) {
  const data = new Date(valore);

  if (Number.isNaN(data.getTime())) {
    return valore;
  }

  return new Intl.DateTimeFormat("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric"
  }).format(data);
}

async function caricaNotizie() {
  try {
    const risposta = await fetch(indirizzoNotizie);

    if (!risposta.ok) {
      throw new Error("Il foglio delle notizie non è raggiungibile.");
    }

    const testo = await risposta.text();
    const risultato = Papa.parse(testo, {
      header: true,
      skipEmptyLines: true
    });

    if (risultato.errors.length > 0) {
      throw new Error("Non è stato possibile leggere il CSV delle notizie.");
    }

    const notizie = risultato.data
      .filter((notizia) => notizia.titolo && notizia.link && notizia.data)
      .slice(0, 5);

    if (notizie.length === 0) {
      contenitoreNotizie.textContent =
        "Al momento non ci sono notizie disponibili.";
      return;
    }

    const elenco = document.createElement("ul");

    notizie.forEach((notizia) => {
      const elemento = document.createElement("li");
      const data = document.createElement("p");
      const collegamento = document.createElement("a");

      data.textContent = formattaDataNotizia(notizia.data);
      collegamento.textContent = notizia.titolo;
      collegamento.href = notizia.link;
      collegamento.target = "_blank";
      collegamento.rel = "noopener noreferrer";

      elemento.append(data, collegamento);
      elenco.appendChild(elemento);
    });

    contenitoreNotizie.replaceChildren(elenco);
  } catch (errore) {
    contenitoreNotizie.textContent =
      "Le notizie non sono al momento disponibili.";
    console.error("Errore nel caricamento delle notizie:", errore);
  }
}

caricaNotizie();
