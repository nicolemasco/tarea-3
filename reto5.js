let tipoSeleccionado = "";
let tamanoSeleccionado = "";

window.onload = function(){
    document.getElementById("tipo").onchange = function(e) {
        tipoSeleccionado = e.target.value;

        //cambiar imagen según tipo de bebida
        let imagenes = {
            "Café": "imagenes/cafe.jpg",
            "Té": "imagenes/te.jpg",
            "Chocolate": "imagenes/chocolate.jpg",
            "Capuchino": "imagenes/capuchino.jpg"
        };

        document.getElementById("imagen").src = imagenes[tipoSeleccionado];
    }

    document.getElementById("tamano").onchange = function(e) {
        tamanoSeleccionado = e.target.value;
    }
}

function calcularBebida() {
    if (!tipoSeleccionado || !tamanoSeleccionado) {
        Swal.fire({
            icon: "info",
            title: "Atención",
            text: "Por favor selecciona un tipo de bebida y un tamaño."
        });
        return;
    }

    //precios base según tamaño
    let precioBase = 0;
    switch(tamanoSeleccionado){
        case "Pequeño": precioBase = 2; break;
        case "Mediano": precioBase = 3; break;
        case "Grande": precioBase = 4; break;
    }

    Swal.fire({
        title: tipoSeleccionado + " " + tamanoSeleccionado,
        html: `<p>Disfruta de tu deliciosa bebida.</p>
               <p><strong>Precio aproximado:</strong> $${precioBase.toFixed(2)}</p>`,
        imageUrl: document.getElementById("imagen").src,
        imageWidth: 300,
        imageHeight: 300,
        imageAlt: tipoSeleccionado
    });
}
