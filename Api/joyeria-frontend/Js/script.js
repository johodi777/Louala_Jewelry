// 🔁 Scroll suave para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ✨ Animación simple al hacer scroll (fade-in)
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.2
});

document.querySelectorAll('.product, .section').forEach(el => {
  el.classList.add('fade-in');
  observer.observe(el);
});

async function cargarProductos() {
    const res = await fetch('http://localhost:4000/api/productos');
    const productos = await res.json();
    const contenedor = document.getElementById('catalogo');

    productos.forEach(p => {
      contenedor.innerHTML += `
        <div class="product">
          <img src="${p.imagen_url}" alt="${p.nombre}" />
          <h4>${p.nombre}</h4>
          <p>${p.descripcion}</p>
          <p><strong>$${p.precio}</strong></p>
        </div>
      `;
    });
  }

  cargarProductos();