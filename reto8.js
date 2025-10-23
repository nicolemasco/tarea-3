let estudiantes = [];

function mostrarAlerta(titulo, mensaje, animacion) {
    Swal.fire({
        title: titulo,
        html: `
            <iframe 
                src="${animacion}" 
                width="250" 
                height="200" 
                frameborder="0">
            </iframe>
            <p>${mensaje}</p>
        `,
        confirmButtonColor: "#b87333",
        confirmButtonText: "Entendido"
    });
}

function agregarEstudiante() {
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const nota1 = parseFloat(document.getElementById("nota1").value);
    const nota2 = parseFloat(document.getElementById("nota2").value);
    const nota3 = parseFloat(document.getElementById("nota3").value);

    if (!nombre || !apellido || isNaN(nota1) || isNaN(nota2) || isNaN(nota3)) {
        mostrarAlerta("Campos incompletos",
            "Por favor complete todos los campos antes de continuar.",
            "https://lottie.host/embed/c8fbba86-3d24-44be-b99f-3617caf88e3e/SHnOBua8hA.json"
        );
        return;
    }

    const estudiante = { nombre, apellido, nota1, nota2, nota3 };
    estudiantes.push(estudiante);

    const select = document.getElementById("selectEstudiantes");
    const option = document.createElement("option");
    option.value = estudiantes.length - 1;
    option.textContent = `${nombre} ${apellido}`;
    select.appendChild(option);

    document.querySelectorAll("input").forEach(input => input.value = "");

    mostrarAlerta("Registro exitoso",
        "El estudiante fue agregado correctamente.",
        "https://lottie.host/embed/f0f2ad66-9aad-456d-86d7-4ad854b28a90/cBevWscPdZ.json"
    );
}

function calcularPromedio() {
    const select = document.getElementById("selectEstudiantes");
    const index = select.value;

    if (index === "") {
        mostrarAlerta("Sin selección",
            "Debe seleccionar un estudiante para calcular su promedio.",
            "https://lottie.host/embed/c8fbba86-3d24-44be-b99f-3617caf88e3e/SHnOBua8hA.json"
        );
        return;
    }

    const estudiante = estudiantes[index];
    const promedio = ((estudiante.nota1 + estudiante.nota2 + estudiante.nota3) / 3).toFixed(2);

    mostrarAlerta(
        "Promedio calculado",
        `<b>${estudiante.nombre} ${estudiante.apellido}</b> tiene un promedio de <b>${promedio}</b>.`,
        "https://lottie.host/embed/6a50fdbb-742f-4ba8-923e-8936331a9ce6/iqt4LQ8WfJ.json"
    );
}
