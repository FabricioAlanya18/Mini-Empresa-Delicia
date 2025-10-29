import chalk from "chalk";

function pad(str, len) {
  str = String(str);
  if (str.length >= len) return str;
  return str + " ".repeat(len - str.length);
}

export class TicketService {
  static renderTicket(tienda, cliente, opciones={}) {
    const { carrito } = tienda;
    const line = "-".repeat(50);
    console.log(chalk.bold.cyan("\nRESUMEN DE COMPRA"));
    console.log(line);
    console.log(`${pad("Producto", 26)} ${pad("Cant.", 6)} ${pad("Precio", 8)} ${pad("Subtotal", 8)}`);

    for (const it of carrito.items()) {
      const nombre = pad(it.producto.nombre, 26);
      const cant = pad(it.cantidad, 6);
      const precio = pad(it.producto.precio.toFixed(2), 8);
      const sub = pad(it.subtotal().toFixed(2), 8);
      console.log(`${nombre} ${cant} ${precio} ${sub}`);
    }
    console.log(line);

    const subtotal = carrito.subtotal();
    const descuento = carrito.descuentoEscalonado();
    const igv = carrito.igv();
    const total = carrito.total();

    console.log(`Subtotal: ${chalk.yellow("S/ " + subtotal.toFixed(2))}`);
    console.log(`Descuento: ${chalk.green("S/ " + descuento.toFixed(2))}`);
    console.log(`IGV (18%): ${chalk.yellow("S/ " + igv.toFixed(2))}`);
    console.log(chalk.bold.blue(`TOTAL FINAL: S/ ${total.toFixed(2)}`));
    console.log("\n¡Gracias por su compra!\n");
  }
}
