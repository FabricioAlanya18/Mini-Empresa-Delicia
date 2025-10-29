import { Producto } from "./Producto.js";

export class Catalogo {
  constructor() {
    this._map = new Map();
  }

  cargarDesdeArray(arr) {
    for (const p of arr) {
      this.agregar(new Producto(p.id, p.nombre, p.precio, p.categoria));
    }
  }

  agregar(producto) {
    if (!(producto instanceof Producto)) throw new Error("Solo instancias de Producto");
    this._map.set(producto.id, producto);
  }

  listar() {
    return Array.from(this._map.values());
  }

  buscarPorId(id) {
    return this._map.get(id);
  }

  buscarPorNombre(nombre) {
    if (!nombre) return [];
    const q = nombre.toString().trim().toLowerCase();
    return this.listar().filter(p => p.nombre.toLowerCase().includes(q));
  }

  topMasCaros(n=3) {
    return this.listar()
      .slice()
      .sort((a, b) => b.precio - a.precio)
      .slice(0, n);
  }
}
