const yearElement = document.querySelector('#year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Calendário de Agosto com eventos da Juventude
const events = {
  '2026-08-02': [{time: '09:00', title: 'EBD dos Jovens - Sirley'}],
  '2026-08-03': [{time: '', title: 'Semana de Oração (início)'}],
  '2026-08-04': [{time: '', title: 'Semana de Oração'}],
  '2026-08-05': [{time: '', title: 'Semana de Oração'}],
  '2026-08-06': [{time: '', title: 'Semana de Oração'}],
  '2026-08-07': [{time: '', title: 'Semana de Oração (término)'}],
  '2026-08-08': [{time: '05:50', title: 'Café / Devocional / Comunhão'}],
  '2026-08-09': [{time: '09:00', title: 'EBD dos Jovens - Leninha'}],
  '2026-08-16': [
    {time: '09:00', title: 'EBD dos Jovens - Jeffinho'},
    {time: '', title: '16/08 - Dia do Jovem Batista'}
  ],
  '2026-08-23': [{time: '08:00', title: 'Café compartilhado'}, {time: '09:00', title: 'EBD dos Jovens - Amanda'}],
  '2026-08-29': [{time: '19:00', title: 'Culto dos Jovens'}, {time: '', title: 'Pós-culto com pizza'}],
  '2026-08-30': [{time: '09:00', title: 'EBD dos Jovens - Jhonata'}]
};

function buildAugustCalendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid) return;

  // Agosto de 2026
  const year = 2026;
  const month = 7; // 0-based: 7 = agosto

  const firstDay = new Date(year, month, 1).getDay(); // 0=Dom
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Preencher dias vazios antes do dia 1
  for (let i = 0; i < firstDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-day empty';
    grid.appendChild(empty);
  }

  for (let d = 1; d <= daysInMonth; d++) {
    const date = new Date(year, month, d);
    const iso = date.toISOString().slice(0, 10);

    const dayEl = document.createElement('div');
    dayEl.className = 'calendar-day';

    if (iso === new Date().toISOString().slice(0,10)) {
      dayEl.classList.add('today');
    }

    const num = document.createElement('div');
    num.className = 'date-num';
    num.textContent = d;
    dayEl.appendChild(num);

    if (events[iso]) {
      events[iso].forEach(ev => {
        const evEl = document.createElement('div');
        evEl.className = 'event';
        evEl.innerHTML = (ev.time ? `<span class="time">${ev.time}</span>` : '') + `<span class="title">${ev.title}</span>`;
        dayEl.appendChild(evEl);
      });
    }

    grid.appendChild(dayEl);
  }
}

document.addEventListener('DOMContentLoaded', buildAugustCalendar);

// Calendário de Agosto - Mês da Juventude Batista
const calendarGrid = document.querySelector('#calendar-grid');

const eventosAgosto = {
  '2026-08-02': [{ title: 'EBD dos Jovens - Sirley', time: '09:00' }],
  '2026-08-03': [{ title: 'Semana de Oração (início)', time: '' }],
  '2026-08-04': [{ title: 'Semana de Oração', time: '' }],
  '2026-08-05': [{ title: 'Semana de Oração', time: '' }],
  '2026-08-06': [{ title: 'Semana de Oração', time: '' }],
  '2026-08-07': [{ title: 'Semana de Oração (término)', time: '' }],
  '2026-08-08': [{ title: 'Café / Devocional / Comunhão', time: '05:50' }],
  '2026-08-09': [{ title: 'EBD dos Jovens - Leninha', time: '09:00' }],
  '2026-08-16': [
    { title: 'EBD dos Jovens - Jeffinho', time: '09:00' },
    { title: '16/08 - Dia do Jovem Batista', time: '' },
  ],
  '2026-08-23': [
    { title: 'Café compartilhado', time: '08:00' },
    { title: 'EBD dos Jovens - Amanda', time: '09:00' },
  ],
  '2026-08-29': [
    { title: 'Culto dos Jovens', time: '19:00' },
    { title: 'Pós culto com pizza', time: '' },
  ],
  '2026-08-30': [{ title: 'EBD dos Jovens - Jhonata', time: '09:00' }],
};

function buildCalendar(year = 2026, month = 7) { // month: 0-indexed (7 = Agosto)
  if (!calendarGrid) return;
  calendarGrid.innerHTML = '';

  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);

  const startWeekDay = firstDay.getDay(); // 0 (domingo) - 6 (sábado)
  const totalDays = lastDay.getDate();

  // Fill blanks for days before the 1st
  for (let i = 0; i < startWeekDay; i++) {
    const empty = document.createElement('div');
    empty.className = 'calendar-day';
    empty.setAttribute('aria-hidden', 'true');
    calendarGrid.appendChild(empty);
  }

  for (let d = 1; d <= totalDays; d++) {
    const day = document.createElement('div');
    day.className = 'calendar-day';

    const dateNum = document.createElement('div');
    dateNum.className = 'date-num';
    dateNum.textContent = d;
    day.appendChild(dateNum);

    const iso = new Date(year, month, d).toISOString().split('T')[0];
    const evts = eventosAgosto[iso];
    if (evts) {
      evts.forEach((e) => {
        const item = document.createElement('div');
        item.className = 'event';
        item.innerHTML = `<span class="time">${e.time}</span><span class="title">${e.title}</span>`;
        day.appendChild(item);
      });
    }

    // highlight today if within month
    const today = new Date();
    if (today.getFullYear() === year && today.getMonth() === month && today.getDate() === d) {
      day.classList.add('today');
    }

    calendarGrid.appendChild(day);
  }
}

// Monta calendário de Agosto 2026
buildCalendar(2026, 7);
