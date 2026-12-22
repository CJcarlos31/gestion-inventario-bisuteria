# Guía de programación

## Estructura de la carpeta
```
index.html             Estructura base: #side, #top, #main, #tabbar, #overlay, #toasts
styles.css             Estilos y diseño responsive (puntos de corte 1100 / 860 / 420 px)
app.js                 Toda la lógica de la aplicación
sw.js                  Service worker (caché, funcionamiento sin conexión)
manifest.webmanifest   Datos de instalación de la PWA
make_icons.py          Genera icons/*.png (python make_icons.py)
icons/                 icon-192, icon-512, maskable-512
docs/                  Esta documentación
```

## Cómo ejecutarla
Hay que servirla por HTTP; abrir `index.html` directamente no activa la PWA.
```powershell
python -m http.server 5173
```
Abrir `http://localhost:5173`. Para instalarla en un celular se necesita HTTPS (GitHub Pages, Netlify, etc.).

## Modelo de datos
Todo vive en el objeto `S`, guardado como JSON en `localStorage` con la clave `bisuteria-v1`.
```
S = {
  products:  [{ id, name, sku, category, material, cost, price, stock, min, desc, img, created }],
  customers: [{ id, name, phone, notes }],
  sales:     [{ id, num, date, items:[{pid,name,sku,qty,price,cost}], subtotal, discount, total, method, customer, voided }],
  movements: [{ id, pid, date, type, qty, note }],      // entrada | venta | anulación (máx. 2000)
  settings:  { store, currency, seq, saleSeq }           // seq = código de producto, saleSeq = nº de venta
}
```
Las ventas guardan una **copia** de nombre, precio y costo, así que cambiar un producto no altera el historial. Las ventas anuladas (`voided`) se excluyen de todos los totales.

## Arquitectura de `app.js`
1. **Utilidades:** `$`, `$$`, `esc` (escapa HTML), `uid`, `num`, `dkey`, `norm` (quita tildes para buscar).
2. **Datos:** `S`, `save()`, `money()`, `P(id)`, `C(id)`, `move()`.
3. **UI base:** `toast`, `openModal`/`closeModal`, `confirmBox`, `downscale`.
4. **Navegación:** `ROUTES` + `render()`, que escucha `hashchange`. Cada ruta tiene una vista `vXxx()` que escribe en `#main`.
5. **Vistas:** `vDash`, `vInv`, `vPos`, `vSales`, `vCust`, `vSet`, más sus modales (`prodModal`, `saleModal`, `custModal`).
6. **Inicio:** `shell(); render();` y registro del service worker.

## Convenciones
- **Siempre escapar con `esc()`** cualquier texto del usuario que se inserte con `innerHTML`.
- Después de cambiar datos: `save()` y luego `render()` (o el `fill` parcial de la vista).
- Las listas con buscador (`invFill`, `posGrid`) se redibujan por separado para no perder el foco del campo de búsqueda.
- Las operaciones de stock pasan por `move()` para dejar trazabilidad.
- Un modal se cierra con `data-close`, con Escape o tocando el fondo.

## Reglas de negocio importantes
- `checkout()` vuelve a validar el stock antes de cobrar y descuenta cada línea.
- Anular una venta suma el stock de vuelta y registra un movimiento `anulación`.
- Ganancia = total de la venta − suma de (`cost` × `qty`) de sus líneas.
- Alerta de stock bajo: `stock <= min`; agotado: `stock <= 0`.
- El descuento no puede superar el subtotal.

## PWA y caché
- `sw.js` usa **caché primero con actualización en segundo plano** (stale-while-revalidate) y solo para el mismo origen.
- **Al cambiar cualquier archivo de la app, sube el número de `CACHE` en `sw.js`** (por ejemplo `bisuteria-v2`); si no, los usuarios seguirán viendo la versión anterior hasta la segunda carga.
- Si agregas archivos nuevos, añádelos a `SHELL` en `sw.js`.
- El manifiesto define atajos a "Nueva venta" e "Inventario".

## Respaldo
`Ajustes → Exportar respaldo` descarga `S` completo. Importar reemplaza todo `S` (hay confirmación). El CSV de inventario usa `;` y BOM UTF-8 para abrirse bien en Excel.

## Cómo agregar una pantalla nueva
1. Escribe `function vNueva() { setSub('…'); topAct(''); $('#main').innerHTML = …; }`.
2. Agrégala a `ROUTES` con `{ id, t, i, v }` (y un icono en `ICONS`).
3. Si es una sección secundaria, usa `hideTab: true` para que no aparezca en la barra inferior.
