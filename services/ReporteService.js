export class ReporteService {
  static topMasCaros(catalogo, n=3) {
    return catalogo.topMasCaros(n);
  }

  static masVendidos(ventas) {
    // ventas: ItemCarrito[] acumuladas en tienda
    const map = new Map(); // id -> { producto, cantidad }
    for (const it of ventas) {
      const acc = map.get(it.producto.id) ?? { producto: it.producto, cantidad: 0 };
      acc.cantidad += it.cantidad;
      map.set(it.producto.id, acc);
    }
    return Array.from(map.values()).sort((a, b) => b.cantidad - a.cantidad);
  }

  static resumenCarrito(carrito) {
    const items = carrito.items();
    const cantTotal = items.reduce((acc, it) => acc + it.cantidad, 0);
    const monto = items.reduce((acc, it) => acc + it.subtotal(), 0);
    return { cantidadItems: cantTotal, monto };
  }
}
