import { Tienda } from "./Tienda.js";
import { ItemCarrito } from "../domain/ItemCarrito.js";

export class TiendaOnline extends Tienda {
  calcularEnvio(subtotal) {
    if (subtotal === 0) return 0;
    if (subtotal >= 100) return 0; // envío gratis
    if (subtotal >= 50) return 5.0;
    return 8.0;
  }

  finalizarCompra(cliente) {
    const sub = this.carrito.subtotal();
    const envio = this.calcularEnvio(sub);
    if (envio > 0) {
      // Agregar un ítem "Envío" como producto virtual de precio fijo para el ticket final
      const prodEnvio = { id: 9999, nombre: "Envío", precio: envio, categoria: "servicio" };
      this.carrito.agregar(prodEnvio, 1);
    }
    return super.finalizarCompra(cliente);
  }
}
