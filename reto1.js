//calculo #1 dolares a colones
document.getElementById("btnConvertirD").addEventListener("click", convertirDolares);
document.getElementById("btnLimpiarD").addEventListener("click", limpiarDolares);

function convertirDolares() {
    const monto = parseFloat(document.getElementById("montoDolares").value);
    const tipoCambio = parseFloat(document.getElementById("tipoCambioD").value);

    if (!isNaN(monto) && !isNaN(tipoCambio)) {
        const resultado = monto * tipoCambio;
        document.getElementById("resultadoD").innerHTML = `₡ ${resultado.toFixed(2)} colones`;
    } else {
        mostrarAlerta();
    }
}

function limpiarDolares() {
    document.getElementById("montoDolares").value = "";
    document.getElementById("tipoCambioD").value = "";
    document.getElementById("resultadoD").innerHTML = "";
}

//calculo #2 colones a dolares
document.getElementById("btnConvertirC").addEventListener("click", convertirColones);
document.getElementById("btnLimpiarC").addEventListener("click", limpiarColones);

function convertirColones() {
    const monto = parseFloat(document.getElementById("montoColones").value);
    const tipoCambio = parseFloat(document.getElementById("tipoCambioC").value);

    if (!isNaN(monto) && !isNaN(tipoCambio)) {
        const resultado = monto / tipoCambio;
        document.getElementById("resultadoC").innerHTML = `$ ${resultado.toFixed(2)} dólares`;
    } else {
        mostrarAlerta();
    }
}

function limpiarColones() {
    document.getElementById("montoColones").value = "";
    document.getElementById("tipoCambioC").value = "";
    document.getElementById("resultadoC").innerHTML = "";
}

function mostrarAlerta() {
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
}
