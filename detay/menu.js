// Each HTML entry loads only its own menu, including when opened from disk.
function add(parent, tag, text) {
  const element = document.createElement(tag);
  if (text != null) element.textContent = text;
  parent.append(element);
  return element;
}

function renderDay(week, day, date) {
  const article = add(week, 'article');
  const weekday = date.toLocaleDateString('en', { weekday: 'long', timeZone: 'UTC' });
  const time = add(add(article, 'h2'), 'time', date.getUTCDate() + ' November / ' + weekday);
  time.dateTime = day.date;
  const dishes = add(article, 'ul');
  dishes.lang = 'tr';
  for (const item of day.items) {
    const dish = add(dishes, 'li', item.name ?? item);
    if (item.allergens?.length) {
      dish.prepend('! ');
      dish.title = item.allergens.join(', ');
    }
    if (item.energy != null) add(dish, 'span', ' ' + item.energy + ' ' + item.unit);
  }
  if (day.total) add(article, 'p', 'Lunch total: ' + day.total);
}

if (!mountDesktopPreview()) renderMenu();

function renderMenu() {
const nav = add(document.body, 'nav');
for (const label of ['Tickets', 'Table']) {
  const link = add(nav, 'a', label);
  link.href = 'index.html#' + label.toLowerCase();
}
const main = add(document.body, 'main');
main.tabIndex = 0;
main.setAttribute('aria-label', menu.name + ' · November 2026 lunch menu');
const header = add(main, 'header');
add(header, 'h1', menu.name + ' Menu');
add(header, 'p', menu.service);
if (menu.price) {
  add(header, 'p', 'Price: ' + menu.price + (menu.reported ? ' (reported, not officially confirmed)' : ''));
}
add(header, 'p', 'Information: ' + menu.note);
let week;
for (const day of menu.days) {
  const date = new Date(day.date);
  if (!week || date.getUTCDay() === 1) {
    week = add(main, 'section');
    week.setAttribute('aria-label', 'Week including ' + day.date);
  }
  renderDay(week, day, date);
}
const arrow = add(document.body, 'div');
arrow.setAttribute('aria-hidden', 'true');
}
