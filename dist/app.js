const form = document.querySelector('#rsvp');
const date = document.querySelector('#date');
const time = document.querySelector('#time');
const status = document.querySelector('#status');
let confirmed;
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Asuncion', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
date.min = today();
function selectedDate() { return new Date(`${date.value}T${time.value}:00-03:00`); }
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  date.min = today();
  if (!form.reportValidity()) return;
  if (selectedDate() <= new Date()) { status.textContent = 'Elegí una fecha y hora que todavía no hayan pasado.'; return; }
  if (form.elements._honey.value) return;
  const button = form.querySelector('button');
  button.disabled = true;
  status.textContent = 'Enviando tu respuesta…';
  const selection = { date: date.value, time: time.value, note: document.querySelector('#note').value.trim() };
  try {
    const response = await fetch('https://formsubmit.co/ajax/celso.abente16@gmail.com', {
      method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ _subject: 'Nati eligió fecha para cenar tteokbokki', _template: 'table', Nombre: 'Nati', Fecha: selection.date, Hora: selection.time + ' (Paraguay, America/Asuncion)', Lugar: 'Koreko Express, Luque', Plan: 'Cena de tteokbokki', Nota: selection.note || 'Sin nota', _honey: '' }),
      signal: AbortSignal.timeout(20000)
    });
    const result = await response.json();
    if (!response.ok || ![true, 'true'].includes(result.success)) throw new Error('Envío no confirmado');
    confirmed = selection;
    document.querySelector('#chosen').textContent = new Intl.DateTimeFormat('es-PY', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Asuncion' }).format(selectedDate()) + ' · Koreko Express, Luque';
    form.hidden = true;
    document.querySelector('#success').hidden = false;
    status.textContent = '';
  } catch {
    status.textContent = 'No pudimos confirmar el envío. Tus datos siguen acá: revisá tu conexión e intentá de nuevo.';
  } finally { button.disabled = false; }
});
document.querySelector('#edit').addEventListener('click', () => { form.hidden = false; document.querySelector('#success').hidden = true; date.focus(); });
document.querySelector('#calendar').addEventListener('click', () => {
  if (!confirmed) return;
  const start = new Date(`${confirmed.date}T${confirmed.time}:00-03:00`);
  const stamp = value => value.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Cena con Nati//ES', 'CALSCALE:GREGORIAN', 'BEGIN:VEVENT', `UID:${crypto.randomUUID()}@nati-invitacion`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(new Date(start.getTime() + 2 * 60 * 60 * 1000))}`, 'SUMMARY:Cena de tteokbokki con Celso', 'LOCATION:Koreko Express\\, Luque', 'DESCRIPTION:Comida coreana y una buena charla. Duración estimada: 2 horas.', 'END:VEVENT', 'END:VCALENDAR', ''].join('\r\n');
  const url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a'); link.href = url; link.download = 'cena-con-celso.ics'; link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
