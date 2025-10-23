// arreglo para almacenar los votos
let votos = [];

function mostrarAlerta(mensaje, tipo = "info") {
    // tipo: "info" = rojo, "success" = verde
    let lottieUrl = tipo === "success" 
        ? "https://lottie.host/embed/f0f2ad66-9aad-456d-86d7-4ad854b28a90/cBevWscPdZ.json"
        : "https://lottie.host/embed/c8fbba86-3d24-44be-b99f-3617caf88e3e/SHnOBua8hA.json";

    Swal.fire({
        title: tipo === "success" ? "¡Éxito!" : "Campos incompletos",
        html: `
            <iframe 
                src="${lottieUrl}" 
                width="250" 
                height="200" 
                frameborder="0">
            </iframe>
            <p>${mensaje}</p>
        `,
        confirmButtonColor: "#3085d6",
        confirmButtonText: "Entendido"
    });
}

function votar() {
    const nombre = document.getElementById("nombre").value.trim();
    const cedula = document.getElementById("cedula").value.trim();
    const correo = document.getElementById("correo").value.trim();
    const anio = document.getElementById("anio").value;

    if (!nombre || !cedula || !correo || !anio) {
        mostrarAlerta("Por favor complete todos los campos antes de continuar.", "info");
        return;
    }

    votos.push({
        nombre: nombre,
        cedula: cedula,
        correo: correo,
        anio: anio
    });

    document.getElementById("nombre").value = "";
    document.getElementById("cedula").value = "";
    document.getElementById("correo").value = "";
    document.getElementById("anio").value = "";

    mostrarAlerta("¡Voto registrado con éxito!", "success");
}

function mostrarReporte() {
    if (votos.length === 0) {
        mostrarAlerta("No hay votos registrados aún.", "info");
        return;
    }

    let lista = votos.map((voto, index) => 
        `${index + 1}. ${voto.nombre} - ${voto.cedula} - ${voto.correo} - ${voto.anio}`
    ).join("<br>");

    mostrarAlerta(`Reporte de votos:<br>${lista}`, "success");
}
