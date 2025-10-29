export class Cliente {
  constructor(nombre) {
    this.nombre = nombre ?? "Consumidor Final";
    this.historial = []; // ItemCarrito[]
  }
  agregarCompra(itemCarrito) {
    this.historial.push({ producto: itemCarrito.producto, cantidad: itemCarrito.cantidad });
  }
  totalGastado() {
    return this.historial.reduce((acc, it) => acc + it.producto.precio * it.cantidad, 0);
  }
}
