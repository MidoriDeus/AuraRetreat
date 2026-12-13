// Contacto: reemplazar por el número real del retiro.
const WHATSAPP = '56912345678';
const waLink = (text) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

document.querySelectorAll('.js-wa').forEach((a) => {
  a.href = waLink('Hola, me interesa reservar un retiro en Aura.');
});
document.getElementById('year').textContent = new Date().getFullYear();

// Navbar: fondo sólido al bajar del hero
const navbar = document.getElementById('navbar');
const hero = document.getElementById('inicio');
new IntersectionObserver(([entry]) => {
  navbar.classList.toggle('scrolled', !entry.isIntersecting);
}, { rootMargin: '-80px 0px 0px 0px' }).observe(hero);

// Menú móvil
const menuBtn = document.querySelector('.menu-btn');
const menu = document.getElementById('menu');
const setMenu = (open) => {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
  navbar.classList.toggle('menu-open', open);
};
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && navbar.classList.contains('menu-open')) { setMenu(false); menuBtn.focus(); }
});

// Los botones de programa preseleccionan el formulario
const form = document.getElementById('reserva');
const programa = document.getElementById('f-programa');
document.querySelectorAll('[data-programa]').forEach((a) => {
  a.addEventListener('click', () => { if (a.dataset.programa) programa.value = a.dataset.programa; });
});

// Fecha mínima: hoy
const fecha = document.getElementById('f-fecha');
fecha.min = new Date().toISOString().slice(0, 10);

// Validación y envío por WhatsApp
const showError = (input, show) => {
  input.setAttribute('aria-invalid', String(show));
  const err = document.getElementById('e-' + input.name);
  err.hidden = !show;
  if (show) input.setAttribute('aria-describedby', err.id); else input.removeAttribute('aria-describedby');
};

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const { nombre, email, personas, mensaje } = form.elements;
  const badName = !nombre.value.trim();
  const badEmail = !/^\S+@\S+\.\S+$/.test(email.value);
  showError(nombre, badName);
  showError(email, badEmail);
  if (badName || badEmail) { (badName ? nombre : email).focus(); return; }

  const llegada = fecha.value ? new Date(fecha.value + 'T12:00').toLocaleDateString('es-CL', { day: 'numeric', month: 'long' }) : 'fecha por definir';
  const texto = [
    `Hola, soy ${nombre.value.trim()} (${email.value}).`,
    `Quiero consultar por ${programa.value ? `el programa "${programa.value}"` : 'un retiro'} para ${personas.value} ${personas.value === '1' ? 'persona' : 'personas'}, llegada: ${llegada}.`,
    mensaje.value.trim(),
  ].filter(Boolean).join('\n');

  window.open(waLink(texto), '_blank', 'noopener');
  const ok = form.querySelector('.form-ok');
  ok.textContent = 'Abrimos WhatsApp con tu solicitud. Si no se abrió, escríbenos a reservas@auraretreat.com.';
  ok.hidden = false;
  form.reset();
});
