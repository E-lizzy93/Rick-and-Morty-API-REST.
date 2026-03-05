
const ENDPOINT = "https://rickandmortyapi.com/api/character/1,2,3,4,5,6,7,8,9,10";


let personajesCache = null;


const btnFetch = document.querySelector("#btnFetch");
const btnListar = document.querySelector("#btnListar");
const btnAgrupar = document.querySelector("#btnAgrupar");
const selectPersonaje = document.querySelector("#selectPersonaje");
const btnFicha = document.querySelector("#btnFicha");
const statusText = document.querySelector("#statusText");
const output = document.querySelector("#output");


function setStatus(texto) {
  statusText.textContent = `Estado: ${texto}`;
}

function limpiarOutput() {
  output.innerHTML = `<p class="muted">Aquí se mostrará la lista / agrupación / ficha.</p>`;
}

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}


async function getPersonajes() {
 
  if (Array.isArray(personajesCache)) {
    console.log("📦 Usando datos desde caché (NO se llama a la API).");
    setStatus("usando caché local (sin fetch)");
    return personajesCache;
  }

  console.log("🌐 Llamando a la API por primera vez...");
  setStatus("cargando desde API…");

  const res = await fetch(ENDPOINT);


  if (!res.ok) {
    throw new Error(`Error HTTP: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();

  personajesCache = data;

  console.log("✅ Datos recibidos y guardados en caché:", personajesCache);
  setStatus("datos cargados desde API y guardados en caché");

  return personajesCache;
}

function renderLista(personajes) {
  limpiarOutput();

  const ul = el("ul", "list");
  personajes.forEach((p) => {
    const li = el("li");
    li.textContent = `ID: ${p.id} - Nombre: ${p.name} - Especie: ${p.species}`;
    ul.appendChild(li);
  });

  output.appendChild(ul);
}


function agruparPorEspecie(personajes) {
  return personajes.reduce((acc, p) => {
    const key = p.species || "Unknown";
    if (!acc[key]) acc[key] = [];
    acc[key].push(p);
    return acc;
  }, {});
}

function renderAgrupadoPorEspecie(personajes) {
  limpiarOutput();

  const grupos = agruparPorEspecie(personajes);

 
  const especiesOrdenadas = Object.keys(grupos).sort((a, b) => a.localeCompare(b));

  especiesOrdenadas.forEach((especie) => {
   
    const items = grupos[especie].slice().sort((a, b) => a.name.localeCompare(b.name));

    const box = el("div", "group");
    const h3 = el("h3", null, especie);
    box.appendChild(h3);

    const ul = el("ul", "list");
    items.forEach((p) => {
      const li = el("li");
      li.textContent = `- ${p.name} (ID: ${p.id})`;
      ul.appendChild(li);
    });

    box.appendChild(ul);
    output.appendChild(box);
  });
}


function renderFicha(personaje) {
  limpiarOutput();

  const card = el("div", "card-persona");

  const img = document.createElement("img");
  img.src = personaje.image;
  img.alt = `Imagen de ${personaje.name}`;

  const info = el("div", "kv");
  info.appendChild(el("div", null, `ID: ${personaje.id}`));
  info.appendChild(el("div", null, `Nombre: ${personaje.name}`));
  info.appendChild(el("div", null, `Especie: ${personaje.species}`));

  card.appendChild(img);
  card.appendChild(info);

  output.appendChild(card);
}


function poblarSelect(personajes) {
  selectPersonaje.innerHTML = ""; 
  const opt0 = document.createElement("option");
  opt0.value = "";
  opt0.textContent = "Selecciona un personaje…";
  selectPersonaje.appendChild(opt0);

  personajes.forEach((p) => {
    const opt = document.createElement("option");
    opt.value = String(p.id);
    opt.textContent = `${p.id} - ${p.name}`;
    selectPersonaje.appendChild(opt);
  });

  selectPersonaje.disabled = false;
  btnFicha.disabled = false;
}


btnFetch.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    renderLista(personajes);
    poblarSelect(personajes);
  } catch (err) {
    console.error(err);
    setStatus("error al cargar datos");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});


btnListar.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    renderLista(personajes);
    poblarSelect(personajes);
  } catch (err) {
    console.error(err);
    setStatus("error al mostrar lista");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});

btnAgrupar.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    renderAgrupadoPorEspecie(personajes);
    poblarSelect(personajes);
  } catch (err) {
    console.error(err);
    setStatus("error al agrupar");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});

btnFicha.addEventListener("click", async () => {
  try {
    const personajes = await getPersonajes();
    const id = Number(selectPersonaje.value);

    if (!id) {
      output.innerHTML = `<p>⚠️ Selecciona un personaje primero.</p>`;
      return;
    }

    const personaje = personajes.find((p) => p.id === id);

    if (!personaje) {
      output.innerHTML = `<p>⚠️ No se encontró el personaje con ID ${id}.</p>`;
      return;
    }

    renderFicha(personaje);
  } catch (err) {
    console.error(err);
    setStatus("error al mostrar ficha");
    output.innerHTML = `<p>❌ Error: ${err.message}</p>`;
  }
});