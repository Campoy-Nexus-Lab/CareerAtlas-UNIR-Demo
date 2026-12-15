'use strict';
// Estado personal, no compartido. No se envían datos a servidores.
const personalKey = 'career-atlas-3058-checklist-v3';
const tasks = Array.from(document.querySelectorAll('input[data-task]'));
const counter = document.getElementById('counter');
const notice = document.getElementById('copy-message');
let stored = {};
try {
  const obj = JSON.parse(localStorage.getItem(personalKey) || '{}');
  if (obj && typeof obj === 'object' && !Array.isArray(obj)) stored = obj;
} catch (_) { stored = {}; }
function updateCounter() {
  notice.parentElement.querySelector("textarea")?.remove();
  notice.textContent = "";
  counter.textContent = `${tasks.filter(t => t.checked).length}/${tasks.length}`;
}
tasks.forEach(t => {
  t.checked = stored[t.dataset.task] === true;
  t.addEventListener('change', () => {
    stored[t.dataset.task] = t.checked;
    try { localStorage.setItem(personalKey, JSON.stringify(stored)); } catch (_) {/* navegador sin almacenamiento */}
    updateCounter();
  });
});
document.getElementById('clear-checks').addEventListener('click', () => {
  stored = {};
  tasks.forEach(t => { t.checked = false; });
  try { localStorage.removeItem(personalKey); } catch (_) {/* navegador sin almacenamiento */}
  updateCounter();
  notice.textContent = 'Se limpiaron únicamente las marcas de este navegador.';
});
document.getElementById('copy-report').addEventListener('click', async () => {
  const checked = tasks.filter(t => t.checked);
  const text = 'Career Atlas · Mi avance (marcas personales, sin verificación conjunta)\n' +
    `${checked.length}/${tasks.length} actividades marcadas\n` +
    (checked.length ? checked.map(t => '✓ ' + t.closest('label').querySelector('span').textContent).join('\n') : 'Aún no marqué ninguna actividad.') +
    '\n\nNota: son marcas personales. Confirmar evidencia y entregas por separado.';
  try {
    await navigator.clipboard.writeText(text);
    notice.textContent = 'Resumen copiado. Puedes pegarlo en WhatsApp.';
  } catch (_) {
    // Degradación accesible para contexto sin HTTPS/Clipboard API.
    notice.parentElement.querySelector("textarea")?.remove();
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('aria-label', 'Resumen del avance');
    ta.style.width = '100%'; ta.style.height = '150px';
    document.querySelector('.check-actions').appendChild(ta);
    ta.focus(); ta.select();
    notice.textContent = 'Selecciona y copia el resumen mostrado.';
  }
});
updateCounter();
// Son escenas educativas; nunca calculan puntajes ni consultan el corpus experimental.
const examples = {
  sap: {
    title:'Consultor SAP FI',task:'Una vacante pide documentar y validar procesos financieros con SAP.',
    evidence:'Informe ficticio de pruebas de aceptación',question:'¿Existe una prueba revisada y autorizada que permita conectar el trabajo realizado con ese requisito?',
    caveat:'Un documento compartible puede respaldar una competencia; su ausencia no equivale a incapacidad.'
  },
  python: {
    title:'Programador Python / SQL',task:'La vacante necesita desarrollar integraciones de datos con Python, consultas SQL y pruebas.',
    evidence:'Repositorio técnico y resultados de pruebas',question:'¿Hay código propio, pruebas ejecutadas y una revisión que permitan relacionar el trabajo con esos requisitos?',
    caveat:'No basta con mencionar Python en el CV: la investigación examina si una muestra autorizada cambia el ranking.'
  },
  lead: {
    title:'Líder técnico',task:'La vacante pide revisar arquitectura, tomar decisiones técnicas y coordinar calidad de software.',
    evidence:'Decisiones técnicas y revisiones documentadas',question:'¿Hay registros de decisiones, revisiones o resultados verificables que describan decisiones y su contexto?',
    caveat:'Ejemplo exploratorio de un rol más sénior: no amplía el corpus júnior/semisénior congelado del experimento.'
  }
};
const select = document.getElementById('role-choice');
select.addEventListener('change', () => {
  const ex = examples[select.value];
  if (!ex) return;
  for (const [id, key] of [['role-title','title'],['role-task','task'],['role-evidence','evidence'],['role-question','question'],['role-caveat','caveat']]) {
    document.getElementById(id).textContent = ex[key];
  }
});
