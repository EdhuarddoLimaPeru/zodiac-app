// app.js

// Datos de los signos zodiacales con rasgos y frases motivacionales
const zodiacSigns = [
  { name: "Aries", start: "03-21", end: "04-19", traits: "Aries, tú eres pura energía y fuego, el líder nato que no necesita que nadie le diga qué hacer.Siempre estás buscando aventuras, como si la vida fuera un videojuego de nivel infinito.Valiente hasta el exceso, a veces hasta pareces que no conoces la palabra “miedo”.Pero sí, admitámoslo, a veces eres un poquito impaciente… y un poquito mandón.Nunca te detienes, incluso cuando deberías… y eso hace que todos nos riamos de tus locuras.Tienes un corazón enorme, siempre quieres ayudar, aunque tu forma de hacerlo sea dramáticamente exagerada.Si alguien se atreve a competir contigo, mejor que se prepare: ¡Aries nunca juega en modo fácil!En resumen: eres fuego puro, risa garantizada y un héroe de tus propias aventuras… aunque a veces olvides ponerte los zapatos antes de salir.", phrase: "¡Hoy es un gran día para comenzar algo nuevo!" },
  { name: "Tauro", start: "04-20", end: "05-20", traits: "Paciente, confiable, determinado", phrase: "La constancia trae grandes recompensas." },
  { name: "Géminis", start: "05-21", end: "06-20", traits: "Versátil, curioso, comunicativo", phrase: "Explora nuevas ideas y comparte tu conocimiento." },
  { name: "Cáncer", start: "06-21", end: "07-22", traits: "Emocional, protector, intuitivo", phrase: "Confía en tu intuición, te guiará bien." },
  { name: "Leo", start: "07-23", end: "08-22", traits: "Creativo, generoso, líder nato", phrase: "Deja que tu luz brille hoy y siempre." },
  { name: "Virgo", start: "08-23", end: "09-22", traits: "Analítico, perfeccionista, práctico", phrase: "La atención a los detalles marca la diferencia." },
  { name: "Libra", start: "09-23", end: "10-22", traits: "Diplomático, justo, sociable", phrase: "Busca el equilibrio y la armonía en tus acciones." },
  { name: "Escorpio", start: "10-23", end: "11-21", traits: "Apasionado, determinado, misterioso", phrase: "Tu intensidad puede mover montañas." },
  { name: "Sagitario", start: "11-22", end: "12-21", traits: "Optimista, aventurero, honesto", phrase: "Atrévete a explorar nuevos horizontes." },
  { name: "Capricornio", start: "12-22", end: "01-19", traits: "Responsable, disciplinado, ambicioso", phrase: "La perseverancia te llevará lejos." },
  { name: "Acuario", start: "01-20", end: "02-18", traits: "Innovador, humanitario, independiente", phrase: "Tu originalidad es tu superpoder." },
  { name: "Piscis", start: "02-19", end: "03-20", traits: "Empático, imaginativo, sensible", phrase: "Deja que tu creatividad fluya libremente." }
];

// Función para calcular edad
function calculateAge(birthDate) {
  const today = new Date();
  const birth = new Date(birthDate);
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    age--;
  }
  return age;
}

// Función para obtener signo zodiacal
function getZodiacSign(day, month) {
  const formatted = `${String(month).padStart(2,'0')}-${String(day).padStart(2,'0')}`;
  for (const sign of zodiacSigns) {
    if (
      (formatted >= sign.start && formatted <= sign.end) ||
      (sign.start > sign.end && (formatted >= sign.start || formatted <= sign.end)) // para Capricornio
    ) {
      return sign;
    }
  }
  return null;
}

// Manejar formulario
const form = document.getElementById("birthdayForm");
const resultsDiv = document.getElementById("results");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const birthdate = document.getElementById("birthdate").value;
  if (!birthdate) return;

  const birth = new Date(birthdate);
  const age = calculateAge(birthdate);
  const day = birth.getDate();
  const month = birth.getMonth() + 1;

  const zodiac = getZodiacSign(day, month);

  resultsDiv.innerHTML = `
    <p><strong>Edad:</strong> ${age} años</p>
    <p><strong>Signo zodiacal:</strong> ${zodiac.name}</p>
    <p><strong>Rasgos de personalidad:</strong> ${zodiac.traits}</p>
    <p><strong>Frase motivacional:</strong> "${zodiac.phrase}"</p>
  `;
});
