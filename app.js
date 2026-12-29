let edadActual = "0-11m";
let areaActual = "todas";

const ageButtons = document.querySelectorAll(".age-btn");
const tabButtons = document.querySelectorAll(".tab-btn");
const areaButtons = document.querySelectorAll(".chip");
const activitiesGrid = document.getElementById("activitiesGrid");
const milestonesContainer = document.getElementById("milestonesContainer");
const btnSurprise = document.getElementById("btnSurprise");

function renderActividades(listaPersonalizada = null) {
  const filtradas = listaPersonalizada || ACTIVIDADES.filter(act => {
    const coincideEdad = act.edad === edadActual;
    const coincideArea = areaActual === "todas" || act.area === areaActual;
    return coincideEdad && coincideArea;
  });

  if (filtradas.length === 0) {
    activitiesGrid.innerHTML = `
      <div class="card">
        <h3>Aún no hay actividades cargadas aquí</h3>
        <p class="card-detail">Pronto agregaremos más juegos para esta combinación de edad y área en <code>data.js</code>.</p>
      </div>
    `;
    return;
  }

  activitiesGrid.innerHTML = filtradas.map(act => {
    const mensajeWA = encodeURIComponent(
      `Mira esta actividad para jugar en casa: *${act.titulo}* (${AREAS_LABEL[act.area]}). Paso a paso: ${act.pasos}`
    );
    return `
      <article class="card" data-area="${act.area}">
        <div class="card-meta">
          <span class="tag-area">${AREAS_LABEL[act.area]}</span>
          <span>⏱ ${act.duracion}</span>
        </div>
        <h3>${act.titulo}</h3>
        <p class="card-detail"><strong>Materiales:</strong> ${act.materiales}</p>
        <p class="card-detail"><strong>¿Cómo jugar?</strong> ${act.pasos}</p>
        <p class="card-detail"><strong>Fortalece:</strong> ${act.fortalece}</p>
        <div class="card-tip">💡 <strong>Ojo al dato:</strong> ${act.tip}</div>
        <a class="btn-whatsapp" href="https://wa.me/?text=${mensajeWA}" target="_blank" rel="noopener">
          Compartir por WhatsApp
        </a>
      </article>
    `;
  }).join("");
}

function renderHitos() {
  const data = HITOS[edadActual];
  if (!data) return;

  const bloques = Object.keys(AREAS_LABEL).map(areaKey => {
    const items = (data[areaKey] || []).map(i => `<li>${i}</li>`).join("");
    return `
      <div class="milestone-card">
        <h3>${AREAS_LABEL[areaKey]}</h3>
        <ul>${items}</ul>
      </div>
    `;
  }).join("");

  const alertasItems = (data.alertas || []).map(a => `<li>${a}</li>`).join("");
  const alertaHTML = `
    <div class="milestone-card alert-card">
      <h3>¿Cuándo consultar? (Señales de alerta)</h3>
      <ul>${alertasItems}</ul>
    </div>
  `;

  milestonesContainer.innerHTML = bloques + alertaHTML;
}

// Eventos de edad
ageButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    ageButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    edadActual = btn.dataset.age;
    renderActividades();
    renderHitos();
  });
});

// Eventos de pestañas
tabButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    tabButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const target = btn.dataset.tab;
    document.querySelectorAll(".tab-content").forEach(sec => sec.classList.remove("active"));
    document.getElementById(`tab-${target}`).classList.add("active");
  });
});

// Eventos de filtro por área
areaButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    areaButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    areaActual = btn.dataset.area;
    renderActividades();
  });
});

// Botón "¡Sorpréndeme!"
btnSurprise.addEventListener("click", () => {
  const deEstaEdad = ACTIVIDADES.filter(a => a.edad === edadActual);
  if (deEstaEdad.length === 0) return;
  const randomAct = deEstaEdad[Math.floor(Math.random() * deEstaEdad.length)];
  renderActividades([randomAct]);
});

// Carga inicial
renderActividades();
renderHitos();
