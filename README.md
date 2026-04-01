# JF Indumentaria — Demo Web

## 📁 Estructura del proyecto

```
jf-indumentaria/
├── index.html        → Estructura HTML principal
├── css/
│   └── styles.css    → Todos los estilos y colores
├── js/
│   └── main.js       → Lógica del carrito y productos
├── assets/           → Imágenes y recursos (agregar acá las fotos)
└── README.md         → Este archivo
```

## 🚀 Cómo arrancar

1. Abrí la carpeta `jf-indumentaria` en VS Code
2. Instalá la extensión **Live Server** (Ritwick Dey)
3. Clic derecho en `index.html` → **Open with Live Server**

## ✏️ Qué editar y dónde

### Cambiar colores → `css/styles.css`
Buscá `:root` al inicio del archivo:
```css
:root {
  --gold: #c9a84c;   /* dorado */
  --bg:   #0a0a0a;   /* fondo negro */
  --white: #f5f5f0;  /* texto */
}
```

### Cambiar textos → `index.html`
Usá Ctrl+F para buscar el texto que querés cambiar.

### Agregar productos → `js/main.js`
Buscá `const products = [` y agregá un objeto nuevo:
```js
{ id: 9, name: 'Chomba Polo', cat: 'chombas', emoji: '👔',
  price: 25000, badge: 'new', sizes: ['S','M','L','XL'] },
```

### Agregar fotos reales
Guardá las imágenes en la carpeta `assets/` y en `main.js`
reemplazá el `emoji` por una etiqueta de imagen:
```js
image: 'assets/chomba.jpg'
```

## 📦 Categorías disponibles
- remeras
- shorts
- buzos
- camperas
- accesorios

## 🔧 Agregar nueva categoría
1. En `index.html` agregá el botón de filtro
2. En `js/main.js` agregá los productos con la nueva categoría
