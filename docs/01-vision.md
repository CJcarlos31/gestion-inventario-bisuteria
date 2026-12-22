# Visión del proyecto — Gestión de inventario y ventas · Bisutería

## 1. Concepto
PWA (aplicación web instalable) para llevar el inventario y las ventas de un negocio de bisutería desde el computador y el celular. Funciona sin conexión y guarda los datos en el propio dispositivo.

- **Estilo visual:** interfaz limpia, fondo gris cálido, tarjetas blancas de esquinas redondeadas, color de acento verde turquesa (`#1fb894`) y ventanas emergentes (modales) simples. Referencia: la imagen de la interfaz "LAT GO" que se compartió al inicio.
- **Idioma:** español. **Moneda:** configurable (por defecto `Bs`).
- **Usuario:** dueña/o de un negocio pequeño, sin conocimientos técnicos.

## 2. Principios
1. **Rápida de usar:** vender un producto en pocos toques.
2. **Sin conexión primero:** nada depende de internet.
3. **Sin dependencias:** HTML, CSS y JavaScript puros, sin compilar. Se abre sirviendo la carpeta.
4. **Los datos son del usuario:** respaldo y restauración en un archivo JSON.
5. **Móvil y escritorio:** menú lateral en pantallas grandes, barra inferior en el celular.

## 3. Módulos (estado actual)
| Módulo | Qué hace |
|---|---|
| Inicio | Ventas de hoy y del mes, ganancia, valor del inventario, gráfico de 7 días, productos por reponer, últimas ventas |
| Inventario | Productos con foto, código automático, categoría, material, costo, precio, stock y stock mínimo; reposición ("Nueva compra") |
| Vender | Cuadrícula de productos, carrito, descuento, forma de pago, cliente opcional, recibo imprimible |
| Ventas | Historial por periodo, detalle, anulación con devolución de stock |
| Clientes | Registro con teléfono y total comprado |
| Ajustes | Nombre y moneda, exportar/importar respaldo, CSV de inventario, datos de ejemplo, borrar todo |

## 4. Límites conocidos
- Los datos viven solo en el dispositivo (`localStorage`); no hay sincronización entre celular y computador.
- Capacidad aproximada de 5 MB: las fotos se reducen a ~420 px para ahorrar espacio.
- Un solo usuario, sin inicio de sesión.
- La instalación y el modo sin conexión requieren servir la app por `localhost` o HTTPS.
