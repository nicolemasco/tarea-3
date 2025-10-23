const demoSelect = document.getElementById("demoSelect");
const displayArea = document.getElementById("displayArea");

const demoMap = {
    "Montaña": {
        img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=800&q=80",
        text: "Disfruta de la majestuosa vista de las montañas al amanecer, donde los primeros rayos del sol iluminan los picos y los valles creando un paisaje de ensueño que inspira tranquilidad y conexión con la naturaleza."
    },
    "Playa": {
        img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
        text: "Sumérgete en la serenidad de una playa paradisíaca, con arena dorada y aguas cristalinas que invitan a relajarte, caminar por la orilla y escuchar el suave murmullo de las olas bajo un cielo azul brillante."
    },
    "Ciudad": {
        img: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=800&q=80",
        text: "Explora la vibrante vida de la ciudad moderna de noche, donde los rascacielos iluminados, calles llenas de movimiento y luces de neón crean un escenario urbano impresionante, lleno de cultura, historia y oportunidades."
    },
    "Espacio": {
        img: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=800&q=80",
        text: "Admira las maravillas del espacio exterior, con galaxias, estrellas y planetas que despiertan la imaginación, recordándonos lo vasto e infinito del universo y la belleza de los misterios cósmicos que aún nos quedan por descubrir."
    },
    "Animal": {
        img: "https://images.unsplash.com/photo-1518717758536-85ae29035b6d?auto=format&fit=crop&w=800&q=80",
        text: "Conoce la ternura de un animal salvaje en su hábitat natural, contemplando su comportamiento y expresiones únicas que nos conectan con la fauna del planeta y nos enseñan a respetar y proteger la vida silvestre."
    }
};

demoSelect.addEventListener("change", () => {
    const selected = demoSelect.value;
    const info = demoMap[selected];

    if (info) {
        displayArea.innerHTML = `
            <img src="${info.img}" alt="${selected}">
            <p>${info.text}</p>
        `;
    } else {
        displayArea.innerHTML = "";
    }
});
