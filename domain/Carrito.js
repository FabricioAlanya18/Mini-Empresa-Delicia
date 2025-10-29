import { ItemCarrito } from "./ItemCarrito.js";

export class Carrito {
  #items = [];

  agregar(producto, cantidad=1) {
    if (!producto) throw new Error("Producto inválido");
    if (!Number.isFinite(cantidad) || cantidad <= 0) throw new Error("Cantidad debe ser > 0");
    const existente = this.#items.find(it => it.producto.id === producto.id);
    if (existente) {
      existente.cantidad += Number(cantidad);
    } else {
      this.#items.push(new ItemCarrito(producto, cantidad));
    }
  }

  eliminarPorId(id) {
    const idx = this.#items.findIndex(it => it.producto.id === id);
    if (idx >= 0) {
      this.#items.splice(idx, 1);
      return true;
    }
    return false;
  }

  vaciar() {
    this.#items = [];
  }

  items() {
    // devolver una copia superficial para proteger el encapsulamiento
    return this.#items.map(it => new ItemCarrito(it.producto, it.cantidad));
  }

  subtotal() {
    return this.#items.reduce((acc, it) => acc + it.subtotal(), 0);
  }

  descuentoEscalonado() {
    const sub = this.subtotal();
    let porcentaje = 0;
    if (sub >= 100) porcentaje = 0.15;
    else if (sub >= 50) porcentaje = 0.10;
    else if (sub >= 20) porcentaje = 0.05;
    return sub * porcentaje;
  }

  igv() {
    const sub = this.subtotal();
    const desc = this.descuentoEscalonado();
    const base = sub - desc;
    return base * 0.18;
  }

  total() {
    const sub = this.subtotal();
    const desc = this.descuentoEscalonado();
    const igv = this.igv();
    return sub - desc + igv;
  }
}
