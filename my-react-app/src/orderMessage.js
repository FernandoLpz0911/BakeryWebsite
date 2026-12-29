// "2027-01-09" and "17:30" come from the date and time fields.
function when(date, time, language) {
  const [year, month, day] = date.split('-').map(Number);
  const [hours, minutes] = (time || '0:0').split(':').map(Number);
  const moment = new Date(year, month - 1, day, hours, minutes);
  return {
    date: moment.toLocaleDateString(language, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }),
    time: time && moment.toLocaleTimeString(language, { hour: 'numeric', minute: '2-digit', hour12: true }),
  };
}

/** The subject and message of an order request, written in the visitor's language. */
export default function orderMessage(order, text, language) {
  const pickup = when(order.date, order.time, language);
  const label = (name) => name.replace(/ \((Optional|opcional)\)/, '').replace(/^¿|\?$/g, '');
  const lines = [
    [text.item, order.item],
    [text.people, order.people],
    [text.date, pickup.date],
    [text.time, pickup.time],
    [text.notes, order.notes],
  ];
  return {
    subject: `${text.order}: ${order.item}, ${pickup.date}`,
    message: lines.filter(([, value]) => value).map(([name, value]) => `${label(name)}: ${value}`).join('\n'),
  };
}

/** Today in the visitor's time zone, as the date field wants it. */
export function today(now = new Date()) {
  const pad = (number) => String(number).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
