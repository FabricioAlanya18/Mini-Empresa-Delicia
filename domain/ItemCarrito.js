export class ItemCarrito {
  constructor(producto, cantidad) {
    if (!producto) throw new Error("Producto requerido");
    if (!Number.isFinite(cantidad) || cantidad <= 0) throw new Error("Cantidad debe ser > 0");
    this.producto = producto;
    this.cantidad = Number(cantidad);
  }
  subtotal() {
    return this.producto.precio * this.cantidad;
  }
}
