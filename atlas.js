const select = document.querySelector('#caso');
const fields = ['skill', 'task', 'question'].map(id => document.getElementById(id));
const examples = [
  fields.map(field => field.textContent),
  ['Planificación del riego', 'Un vivero necesita adaptar el riego a suelos distintos.', '¿Qué observaciones permitirían decidir cuándo regar cada zona?'],
  ['Control del secado', 'Un taller necesita evitar fisuras en piezas de arcilla.', '¿Cómo distinguirías un secado irregular de un defecto de moldeado?']
];
select.addEventListener('change', () => {
  fields.forEach((field, i) => { field.textContent = examples[select.selectedIndex][i]; });
});
