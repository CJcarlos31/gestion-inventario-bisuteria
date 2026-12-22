# Lista de programación (técnico)

Mismas reglas que la lista de ideas, pero lo que se agrega pasa a [04-guia-de-programacion.md](04-guia-de-programacion.md).

**Hecho**
- [x] Estado global `S` con persistencia en `localStorage` (`bisuteria-v1`).
- [x] Enrutador por hash (`#inicio`, `#inventario`, `#vender`, `#ventas`, `#clientes`, `#ajustes`).
- [x] Modales con `openModal` / `closeModal` y `confirmBox`.
- [x] Reducción de fotos con canvas (`downscale`, máx. 420 px, JPEG 0.78).
- [x] Carrito, cobro y descuento de stock (`checkout`).
- [x] Anulación de venta con devolución de stock.
- [x] Service worker (`sw.js`) con caché de la aplicación y manifiesto.
- [x] Iconos PNG generados con `make_icons.py`, sin dependencias.

**Pendiente**
1. **Migrar el almacenamiento a IndexedDB:** quitar el límite de ~5 MB de `localStorage`.
2. **Versionado de datos:** campo `version` en `S` y función de migración al importar respaldos antiguos.
3. **Pruebas automáticas** de `checkout`, anulación y reposición de stock.
4. **Paginación o lista virtual** si el inventario supera ~500 productos.
5. **Aviso de actualización:** cuando haya un `sw.js` nuevo, mostrar "Hay una versión nueva, recargar".
6. **Escáner de códigos** con `BarcodeDetector` y alternativa si el navegador no lo soporta.
7. **Impresión de recibos:** formato de 58/80 mm.
8. **Accesibilidad:** foco dentro de los modales y etiquetas `aria` en botones solo con icono.
9. **Separar `app.js`** en módulos (`state`, `ui`, `views/*`) cuando crezca.
