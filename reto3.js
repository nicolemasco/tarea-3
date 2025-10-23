const urlSelect = document.getElementById("urlSelect");
const irBtn = document.getElementById("irBtn");

const urlMap = {
    "Cartelera Nova Cinemas": "https://www.novacinemas.cr/cartelera/",
    "Wikipedia": "https://www.wikipedia.org/",
    "Google": "https://www.google.com/",
    "GitHub": "https://www.github.com/",
    "YouTube": "https://www.youtube.com/"
};

irBtn.addEventListener("click", () => {
    const selectedText = urlSelect.options[urlSelect.selectedIndex].text;
    const url = urlMap[selectedText];

    if (!url) {
        Swal.fire({
            title: "¡Atención!",
            html: `
                <iframe 
                    src="https://lottie.host/embed/c8fbba86-3d24-44be-b99f-3617caf88e3e/SHnOBua8hA.json" 
                    width="200" 
                    height="160" 
                    frameborder="0">
                </iframe>
                <p>Por favor seleccione un sitio antes de continuar.</p>
            `,
            confirmButtonColor: "#3085d6",
            confirmButtonText: "Entendido"
        });
    } else {
        window.location.href = url;
    }
});
