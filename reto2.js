
let numFactura = 0; // contador de facturas

function facturar() {
    const cliente = document.getElementById("cliente").value.trim();
    const articulo = document.getElementById("articulo").value.trim();
    const cantidad = parseFloat(document.getElementById("cantidad").value);
    const precio = parseFloat(document.getElementById("precio").value);

    if (!cliente || !articulo || isNaN(cantidad) || isNaN(precio)) {
        Swal.fire({
            title: "Campos incompletos",
            html: `
                <iframe 
                    src="https://lottie.host/embed/c8fbba86-3d24-44be-b99f-3617caf88e3e/SHnOBua8hA.json" 
                    width="250" 
                    height="200" 
                    frameborder="0">
                </iframe>
                <p>Por favor complete todos los campos antes de continuar.</p>
            `,
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Entendido"
        });
        return;
    }

    numFactura++; // aumentar número de factura
    const subtotal = cantidad * precio;
    const iva = subtotal * 0.13;
    const servicio = subtotal * 0.05;
    const total = subtotal + iva + servicio;

    document.getElementById("numFactura").textContent = numFactura;
    document.getElementById("rCliente").textContent = cliente;
    document.getElementById("rArticulo").textContent = articulo;
    document.getElementById("rCantidad").textContent = cantidad;
    document.getElementById("rPrecio").textContent = "₡" + precio.toLocaleString();
    document.getElementById("subtotal").textContent = subtotal.toLocaleString();
    document.getElementById("iva").textContent = iva.toLocaleString();
    document.getElementById("servicio").textContent = servicio.toLocaleString();
    document.getElementById("total").textContent = total.toLocaleString();

    const fechaActual = new Date();
    document.getElementById("fecha").textContent = "Fecha: " + fechaActual.toLocaleString();

    document.getElementById("resultado").classList.remove("oculto");
}

function borrar() {
    document.getElementById("cliente").value = "";
    document.getElementById("articulo").value = "";
    document.getElementById("cantidad").value = "";
    document.getElementById("precio").value = "";

    document.getElementById("numFactura").textContent = "";
    document.getElementById("fecha").textContent = "";
    document.getElementById("rCliente").textContent = "";
    document.getElementById("rArticulo").textContent = "";
    document.getElementById("rCantidad").textContent = "";
    document.getElementById("rPrecio").textContent = "";
    document.getElementById("subtotal").textContent = "";
    document.getElementById("iva").textContent = "";
    document.getElementById("servicio").textContent = "";
    document.getElementById("total").textContent = "";

    //ocultar el cuadro de resultados
    document.getElementById("resultado").classList.add("oculto");
}
