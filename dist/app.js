const form = document.querySelector('#rsvp');
const date = document.querySelector('#date');
const time = document.querySelector('#time');
const status = document.querySelector('#status');
let confirmed;
const pageUrl = new URL(window.location.href);
const returned = pageUrl.searchParams.get('enviado') === '1';
pageUrl.search = '';
pageUrl.hash = '';
form.elements._url.value = pageUrl.href;
form.elements._next.value = pageUrl.href + '?enviado=1#agendar';
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Asuncion', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
date.min = today();
function selectedDate() { return new Date(`${date.value}T${time.value}:00-03:00`); }
if (returned) {
  try {
    const saved = JSON.parse(sessionStorage.getItem('nati-dinner-selection'));
    if (saved && /^\d{4}-\d{2}-\d{2}$/.test(saved.date) && /^\d{2}:\d{2}$/.test(saved.time)) {
      date.value = saved.date;
      time.value = saved.time;
      document.querySelector('#note').value = saved.note || '';
      if (Number.isFinite(selectedDate().getTime())) confirmed = saved;
    }
  } catch {}
  document.querySelector('#chosen').textContent = confirmed ? new Intl.DateTimeFormat('es-PY', { dateStyle: 'full', timeStyle: 'short', timeZone: 'America/Asuncion' }).format(selectedDate()) + ' · Koreko Express, Luque' : 'Koreko Express, Luque';
  form.hidden = true;
  document.querySelector('#success').hidden = false;
  document.querySelector('#calendar').hidden = !confirmed;
  history.replaceState(null, '', pageUrl.pathname + '#agendar');
}
form.addEventListener('submit', (event) => {
  date.min = today();
  if (!form.reportValidity()) { event.preventDefault(); return; }
  if (selectedDate() <= new Date()) { event.preventDefault(); status.textContent = 'Elegí una fecha y hora que todavía no hayan pasado.'; return; }
  if (form.elements._honey.value) { event.preventDefault(); return; }
  const selection = { date: date.value, time: time.value, note: document.querySelector('#note').value.trim() };
  try { sessionStorage.setItem('nati-dinner-selection', JSON.stringify(selection)); } catch {}
  status.textContent = 'Abriendo la verificación del envío…';
  // Native POST allows the provider's CAPTCHA and activation flow without cross-origin fetch.
});
window.addEventListener('pageshow', () => { status.textContent = ''; });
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
