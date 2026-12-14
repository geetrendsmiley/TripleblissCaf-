// EDIT THIS: the bakery's WhatsApp number, digits only, e.g. 2348012345678
const WHATSAPP = '';

// EDIT THIS: products, prices and photos
const PRODUCTS = [
  ['Celebration Cakes', 'For birthdays, anniversaries and unforgettable moments.', 'Enquire for price', 'cakes.jpg', '🎂'],
  ['Cupcakes', 'Sweet, fluffy treats for sharing or gifting.', 'Enquire for price', 'cupcakes.jpg', '🧁'],
  ['Brownies & Treats', 'Chocolate treats for your sweet cravings.', 'Enquire for price', 'brownies.jpg', '🍫'],
  ['Pastries & Snacks', 'Pastries and savoury snacks for any time of day.', 'Enquire for price', 'pastries.jpg', '🥐']
];

function send(message) {
  if (!WHATSAPP) return alert('Online ordering is not set up yet. Please visit our shop.');
  location.href = 'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(message);
}

document.getElementById('products').innerHTML = PRODUCTS.map(([name, text, price, img, icon]) =>
  `<article class="card"><div class="photo" style="--img:url('images/${img}')">${icon}</div><h3>${name}</h3><p>${text}</p><p><strong>${price}</strong></p><a class="btn" data-order="${name}">Order</a></article>`).join('');

document.querySelectorAll('[data-order]').forEach(a => {
  a.href = '#';
  a.onclick = e => { e.preventDefault(); send(`Hello Triplebliss, I would like to order ${a.dataset.order}.`); };
});

document.getElementById('cake').onsubmit = e => {
  e.preventDefault();
  const lines = [...new FormData(e.target)].map(([k, v]) => `${k}: ${v}`);
  send('Hello Triplebliss, I would like a custom cake.\n' + lines.join('\n'));
};

const nav = document.getElementById('nav'), toggle = document.getElementById('toggle');
toggle.onclick = () => toggle.setAttribute('aria-expanded', nav.classList.toggle('open'));
nav.onclick = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', false); };

document.getElementById('share').onclick = () => navigator.share
  ? navigator.share({ title: document.title, url: location.href }).catch(() => {})
  : navigator.clipboard.writeText(location.href).then(() => alert('Link copied'));

// Hide the placeholder emoji once a real photo exists
document.querySelectorAll('.photo').forEach(el => {
  const i = new Image();
  i.onload = () => el.classList.add('has-img');
  i.src = el.style.getPropertyValue('--img').slice(5, -2);
});
