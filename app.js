const SubtotalVenta = (precioProducto, cantidad) => {
    return precioProducto * cantidad;
};

const DevueltaCliente = (pagoCliente, totalVenta) => {
    return pagoCliente - totalVenta;
};

function CajeroCafeteria() {
    const CajeroAutorizado = "mateo";
    const Clave_autorizada = "mate520fr";
    const IntentosMaximos = 3;

    let intentos = 0;


    while (intentos < IntentosMaximos) {
        let usuarioIngresado = prompt("  Ingrese su usuario: ");
        let claveIngresada = prompt(" Ingrese su contraseña: ");
    }


    if (
        usuarioIngresado !== null &&
        claveIngresada !== null &&
        usuarioIngresado === CajeroAutorizado &&
        claveIngresada === Clave_autorizada
    ) {
        console.log("✅ Acceso concedido. Bienvenido, " + CAJERO_AUTORIZADO);
        return true;
    } else {
        intentos++;
        let intentosRestantes = MAX_INTENTOS - intentos;

        if (intentosRestantes > 0) {
            console.log(" Datos incorrectos. Te quedan " + intentosRestantes + " intento(s).");
        } else {
            console.log(" Caja bloqueada. Agotaste los 3 intentos.");
        }
    }
}

return false;


