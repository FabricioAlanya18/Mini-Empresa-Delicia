// Punto de entrada: MenuController (versión con entrada directa por ID o nombre)
import promptsync from "prompt-sync";
import chalk from "chalk";

import { Catalogo } from "./domain/Catalogo.js";
import { Cliente } from "./domain/Cliente.js";
import { TicketService } from "./services/TicketService.js";
import { ReporteService } from "./services/ReporteService.js";
import { TiendaOnline } from "./core/TiendaOnline.js";
import { productosSeed } from "./data/productos.js";

const prompt = promptsync({ sigint: true });

function pressEnter() {
  prompt(chalk.gray("\nPresiona ENTER para continuar..."));
}

function mostrarProductos(catalogo) {
  console.log(chalk.bold("\nCATÁLOGO"));
  for (const p of catalogo.listar()) {
    console.log(`${p.id}. ${p.nombre} — ${p.categoria} — S/ ${p.precio.toFixed(2)}`);
  }
}

function mostrarCarrito(carrito) {
  const items = carrito.items();
  if (items.length === 0) { console.log(chalk.yellow("Carrito vacío.")); return; }
  const line = "-".repeat(50);
  console.log(line);
  console.log("Producto".padEnd(26), "Cant.".padEnd(6), "Precio".padEnd(8), "Subtotal".padEnd(8));
  for (const it of items) {
    console.log(
      it.producto.nombre.padEnd(26),
      String(it.cantidad).padEnd(6),
      it.producto.precio.toFixed(2).padEnd(8),
      it.subtotal().toFixed(2).padEnd(8)
    );
  }
  console.log(line);
}

function calcularTotales(carrito) {
  const sub = carrito.subtotal();
  const desc = carrito.descuentoEscalonado();
  const igv = carrito.igv();
  const tot = carrito.total();
  console.log(`Subtotal: ${chalk.yellow("S/ " + sub.toFixed(2))}`);
  console.log(`Descuento: ${chalk.green("S/ " + desc.toFixed(2))}`);
  console.log(`IGV (18%): ${chalk.yellow("S/ " + igv.toFixed(2))}`);
  console.log(chalk.bold.blue(`TOTAL: S/ ${tot.toFixed(2)}`));
}

function menu() {
  console.clear();
  console.log(chalk.bold.cyan("Mini-ERP Delicia — Menú principal"));
  console.log("1) Registrar venta");
  console.log("2) Listar productos");
  console.log("3) Buscar producto");
  console.log("4) Ver carrito");
  console.log("5) Calcular total");
  console.log("6) Generar ticket");
  console.log("7) Reportes");
  console.log("8) Salir");
  const op = prompt("Elige una opción: ");
  return op?.trim();
}

function main() {
  // Preparar catálogo y tienda
  const catalogo = new Catalogo();
  catalogo.cargarDesdeArray(productosSeed);
  const tienda = new TiendaOnline("Delicia", catalogo);
  const cliente = new Cliente("Consumidor Final");

  let running = true;
  while (running) {
    const op = menu();
    try {
      switch (op) {
        case "1": {
          mostrarProductos(catalogo);

          // Permite escribir directamente el ID (número) o el nombre (texto)
          const entrada = prompt("Agrega por ID o por nombre: ").trim();
          if (!entrada) {
            console.log(chalk.red("Entrada vacía."));
            pressEnter();
            break;
          }

          const cant = Number(prompt("Cantidad: "));
          if (!Number.isFinite(cant) || cant <= 0) {
            console.log(chalk.red("Cantidad inválida."));
            pressEnter();
            break;
          }

          try {
            if (/^\d+$/.test(entrada)) {
              // Si es solo dígitos, se trata como ID
              const id = Number(entrada);
              const prod = catalogo.buscarPorId(id);
              if (!prod) throw new Error("Producto no encontrado.");
              tienda.agregarAlCarritoPorId(id, cant);
              console.log(chalk.green(`Agregado: ${prod.nombre} — S/ ${prod.precio.toFixed(2)}`));
            } else {
              // Si es texto, buscar por nombre
              const resultados = catalogo.buscarPorNombre(entrada);
              if (resultados.length === 0) throw new Error("Producto no encontrado.");
              const prod = resultados[0];
              tienda.agregarAlCarritoPorNombre(entrada, cant);
              console.log(chalk.green(`Agregado: ${prod.nombre} — S/ ${prod.precio.toFixed(2)}`));
            }
          } catch (err) {
            console.log(chalk.red("Error:"), err.message);
          }

          pressEnter();
          break;
        }
        case "2": {
          mostrarProductos(catalogo);
          pressEnter();
          break;
        }
        case "3": {
          const nombre = prompt("Nombre a buscar: ");
          if (!nombre) {
            console.log(chalk.red("Ingrese un nombre."));
          } else {
            const encontrados = catalogo.buscarPorNombre(nombre);
            if (encontrados.length === 0) console.log(chalk.red("Producto no encontrado."));
            else {
              for (const p of encontrados) {
                console.log(`${p.nombre} — ${p.categoria} — ${p.precio.toFixed(2)}`);
              }
            }
          }
          pressEnter();
          break;
        }
        case "4": {
          mostrarCarrito(tienda.carrito);
          pressEnter();
          break;
        }
        case "5": {
          calcularTotales(tienda.carrito);
          pressEnter();
          break;
        }
        case "6": {
          if (tienda.carrito.items().length === 0) {
            console.log(chalk.red("No hay items en el carrito."));
          } else {
            TicketService.renderTicket(tienda, cliente);
            tienda.finalizarCompra(cliente);
            console.log(chalk.green("Compra finalizada."));
          }
          pressEnter();
          break;
        }
        case "7": {
          console.log(chalk.bold("\nREPORTES"));
          const top = ReporteService.topMasCaros(catalogo, 3);
          console.log(chalk.cyan("\nTop 3 más caros del catálogo:"));
          for (const p of top) console.log(`- ${p.nombre} (S/ ${p.precio.toFixed(2)})`);

          const masVend = ReporteService.masVendidos(tienda.ventas);
          console.log(chalk.cyan("\nMás vendidos en la sesión:"));
          if (masVend.length === 0) console.log("No hay ventas registradas.");
          else for (const r of masVend) console.log(`- ${r.producto.nombre}: ${r.cantidad}`);

          const resumen = ReporteService.resumenCarrito(tienda.carrito);
          console.log(chalk.cyan("\nResumen del carrito actual:"));
          console.log(`Items: ${resumen.cantidadItems} — Monto: S/ ${resumen.monto.toFixed(2)}`);
          pressEnter();
          break;
        }
        case "8": {
          running = false;
          console.log(chalk.green("¡Hasta luego!"));
          break;
        }
        default:
          console.log(chalk.red("Opción no válida, por favor intente nuevamente."));
          pressEnter();
      }
    } catch (err) {
      console.log(chalk.red("Error:"), err.message);
      pressEnter();
    }
  }
}

main();
