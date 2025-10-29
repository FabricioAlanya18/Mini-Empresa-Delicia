# Mini‑ERP Delicia

Aplicación de consola que simula la gestión de ventas para una panadería‑pastelería. Implementa Programación Orientada a Objetos en JavaScript (ES Modules), todo en memoria.

## Ejecución

```bash
node app.js
npm start
```

## Estructura

```
mini-erp-delicia/
├─ package.json
├─ app.js
├─ data/
│  └─ productos.js
├─ domain/
│  ├─ Producto.js
│  ├─ ItemCarrito.js
│  ├─ Carrito.js
│  ├─ Catalogo.js
│  └─ Cliente.js
├─ services/
│  ├─ TicketService.js
│  └─ ReporteService.js
├─ core/
│  ├─ Tienda.js
│  └─ TiendaOnline.js
└─ README.md
```

## Menú

1. Registrar venta → agregar al carrito por ID o por nombre .
2. Listar productos.
3. Buscar producto.
4. Ver carrito .
5. Calcular total.
6. Generar ticket.
7. Reportes.
8. Salir.

## Descuento escalonado

- ≥ 100 → 15 %
- 50 – 99.99 → 10 %
- 20 – 49.99 → 5 %
- < 20 → 0 %

## IGV

Se aplica luego del descuento: `IGV = (Subtotal − Descuento) * 0.18`
