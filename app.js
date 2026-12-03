
const USUARIO_CAJA = "mateo";
const CLAVE_CAJA = "mateo520fr";
const MAX_INTENTOS = 3;

const PRECIO_CAFE = 3500;
const PRECIO_CAPUCHINO = 5000;
const PRECIO_PAN = 2500;

let totalVentasDia = 0;

const calcularSubtotalPedido = (precioUnitario, cantidad) => {
  return precioUnitario * cantidad;
};

const calcularCambioCliente = (pago, total) => {
  return pago - total;
};

function ValidarAccesoCaja (){

    let intentos = 0;
    let accesoConcedido = false;

    while ( intentos < MAX_INTENTOS && !accesoConcedido){
        const Usuario_Ingresado = prompt("ingrese su usuario")
        const contrasena_Ingresada = prompt("ingrese su contraseña")

        if( Usuario_Ingresado=== USUARIO_CAJA && contrasena_Ingresada === CLAVE_CAJA){
            accesoConcedido = true
            console.log(" bienvenido mateo");
        } else {
            intentos++;
            const intentos_restantes= MAX_INTENTOS - intentos;
            if (intentos_restantes > 0){
                console.log("usuario o clave incorrecta te quedan " + intentos_restantes);
            }
        }
    }


  if (!accesoConcedido) {
    console.log("Caja bloqueada: agotaste los 3 intentos.");
  }

  return accesoConcedido;

}

function procesarVentaCaja(nombreProducto, precioUnitario) {
  const cantidad = Number(prompt("¿Cuántos " + nombreProducto + " desea comprar"));

  if (Number.isNaN(cantidad) || cantidad <= 0) {
    console.log("ingrese una cantidad valida.");
    return;
  }

  const subtotal = calcularSubtotalPedido(precioUnitario, cantidad);
  const pago = Number(prompt("Subtotal: $" + subtotal + ". ¿Con cuánto paga el cliente?"));

  if (Number.isNaN(pago) || pago < subtotal) {
    console.log("Pago insuficiente o no válido. Venta cancelada.");
    return;
  }

  const cambio = calcularCambioCliente(pago, subtotal);
  totalVentasDia += subtotal;

  console.log("Venta: " + cantidad + " x " + nombreProducto + " = $" + subtotal);
  console.log("Cambio para el cliente: $" + cambio);
  console.log("Ventas acumuladas del día: $" + totalVentasDia);
}

function abrirCajaCafeteria() {
  let opcion;

  do {
    opcion = Number(prompt(
      "1. Vender café (" + PRECIO_CAFE + ")\n" +
      "2. Vender capuchino (" + PRECIO_CAPUCHINO + ")\n" +
      "3. Vender pan (" + PRECIO_PAN + ")\n" +
      "4. Ver ventas del día\n" +
      "5. Cerrar caja"
    ));

    switch (opcion) {
      case 1:
        procesarVentaCaja("cafés", PRECIO_CAFE);
        break;
      case 2:
        procesarVentaCaja("capuchinos", PRECIO_CAPUCHINO);
        break;
      case 3:
        procesarVentaCaja("panes", PRECIO_PAN);
        break;
      case 4:
        console.log("Total vendido hoy: " + totalVentasDia);
        break;
      case 5:
        console.log("Caja cerrada. Total del día: " + totalVentasDia);
        break;
      default:
        console.log("Opción no válida. Elige un número del 1 al 5.");
    }
  } while (opcion !== 5);
}


if (ValidarAccesoCaja()) {
  abrirCajaCafeteria();
}
