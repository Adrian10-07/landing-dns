// Carpeta donde están tus imágenes
const imageFolder = 'assets/';

// Lista de imágenes automáticamente cargadas
// Puedes agregar o quitar sin tocar el HTML
const images = [
  'Captura de pantalla 2024-12-27 151628.png',
  'desktop-wallpaper-arctic-monkeys-arctic-monkey-logo.jpg',
  'pruebas.png',
  'wallpaperflare.com_wallpaper.jpg',
  'wp1817424-arctic-monkeys-wallpapers.jpg',
  'wp1817454-arctic-monkeys-wallpapers.jpg',
  'wp1817585-arctic-monkeys-wallpapers.png'
];

// --- Cargar imágenes dinámicamente ---
const gallery = document.getElementById('gallery');

images.forEach(file => {
  const div = document.createElement('div');
  div.classList.add('gallery-item');
  div.innerHTML = `<img src="${imageFolder}${file}" alt="${file}">`;
  gallery.appendChild(div);
});

activateLightbox();

// --- Función Lightbox ---
function activateLightbox() {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const closeBtn = document.querySelector('.close');
  const galleryItems = document.querySelectorAll('.gallery-item img');

  galleryItems.forEach(img => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.src;
      lightbox.classList.add('active');
    });
  });

  closeBtn.addEventListener('click', () => {
    lightbox.classList.remove('active');
  });

  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) lightbox.classList.remove('active');
  });
}
