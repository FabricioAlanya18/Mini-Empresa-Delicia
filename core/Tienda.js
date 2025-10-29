import { Carrito } from "../domain/Carrito.js";
import { ItemCarrito } from "../domain/ItemCarrito.js";

export class Tienda {
  constructor(nombre, catalogo) {
    this.nombre = nombre ?? "Delicia";
    this.catalogo = catalogo;
    this.carrito = new Carrito();
    this.ventas = []; // ItemCarrito[]
  }

  agregarProducto(prod) {
    this.catalogo.agregar(prod);
  }

  agregarAlCarritoPorId(id, cantidad=1) {
    const prod = this.catalogo.buscarPorId(id);
    if (!prod) throw new Error("Producto no encontrado");
    this.carrito.agregar(prod, cantidad);
  }

  agregarAlCarritoPorNombre(nombre, cantidad=1) {
    const resultados = this.catalogo.buscarPorNombre(nombre);
    if (resultados.length === 0) throw new Error("Producto no encontrado");
    const prod = resultados[0];
    this.carrito.agregar(prod, cantidad);
  }

  finalizarCompra(cliente) {
    // Pasa items del carrito a ventas y vacía el carrito
    for (const it of this.carrito.items()) {
      this.ventas.push(new ItemCarrito(it.producto, it.cantidad));
      cliente?.agregarCompra(it);
    }
    this.carrito.vaciar();
    return true;
  }
}
