const formCita = document.getElementById("form-cita")
const listaCitas = document.getElementById("lista-citas")
const textoInicial = document.getElementById("texto-inicial")
const camposCita = ["nombre", "telefono", "barbero", "servicio", "fecha", "hora"]

let citas = []

function obtenerValoresFormulario() {
    const datos = {}
    camposCita.forEach((id) => {
        datos[id] = document.getElementById(id).value
    })
    return datos
}

function renderizarCitas() {
    if (!listaCitas || !textoInicial) return
    listaCitas.innerHTML = ""
    textoInicial.style.display = citas.length === 0 ? "block" : "none"

    citas.forEach((cita, i) => {
        const tarjeta = document.createElement("div");
        tarjeta.className = "cita-item"
        tarjeta.innerHTML = `
            <p><strong>Nombre:</strong> ${cita.nombre}</p>
            <p><strong>Teléfono:</strong> ${cita.telefono}</p>
            <p><strong>Barbero:</strong> ${cita.barbero}</p>
            <p><strong>Servicio:</strong> ${cita.servicio}</p>
            <p><strong>Fecha:</strong> ${cita.fecha} | <strong>Hora:</strong> ${cita.hora}</p>
            <button type="button" class="btn-borrar" onclick="borrarCita(${i})">Borrar</button>
        `
        listaCitas.appendChild(tarjeta)
    })
}

function borrarCita(indice) {
    citas.splice(indice, 1)
    renderizarCitas()
}

if (formCita) {
    formCita.addEventListener("submit", function (evento) {
        evento.preventDefault()
        citas.push(obtenerValoresFormulario())
        renderizarCitas()
        formCita.reset()
    });
}

const corte = [
    "barberia1.png",
    "barberia2.png",
    "barberia3.png",
    "barberia4.png",
    "barberia5.png"
];
let indice = 0;

const siguiente = document.getElementById("siguiente")
const anterior = document.getElementById("anterior")
const foto = document.getElementById("foto")

function mostrar() {
    if (foto) {
        foto.src = "img/" + corte[indice]
    }
}

if (siguiente && foto) {
    siguiente.addEventListener("click", function () {
        indice++
        if (indice === corte.length) {
            indice = 0
        }
        mostrar()
    })
}

if (anterior && foto) {
    anterior.addEventListener("click", function () {
        indice--;
        if (indice < 0) {
            indice = corte.length - 1
        }
        mostrar()
    })
}
