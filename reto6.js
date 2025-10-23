window.onload = function() {
    const carro = document.getElementById("carro");
    const botones = document.querySelectorAll(".color-circle");

    botones.forEach(boton => {
        boton.addEventListener("click", function() {
            const color = this.getAttribute("data-color");
            let imagen = "imagenes/carro_default.png";

            switch(color) {
                case "Rojo":
                    imagen = "imagenes/carro_rojo.png";
                    break;
                case "Azul":
                    imagen = "imagenes/carro_azul.png";
                    break;
                case "Cafe":
                    imagen = "imagenes/carro_cafe.png";
                    break;
                case "Blanco":
                    imagen = "imagenes/carro_blanco.png";
                    break;
                case "Gris":
                    imagen = "imagenes/carro_gris.png";
                    break;
            }

            carro.src = imagen;
        });
    });
}
