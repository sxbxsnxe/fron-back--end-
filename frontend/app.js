    const API_URL = "http://127.0.0.1:8000/api/ninos/";

    // Obtener todos los niños
    function getNinos() {
    fetch(API_URL)
        .then(res => res.json())
        .then(data => {
        const lista = document.getElementById("lista-ninos");
        lista.innerHTML = "";
        data.forEach(nino => {
            const li = document.createElement("li");
            li.textContent = `${nino.id} - ${nino.nombre} (Edad: ${nino.edad})`;
            lista.appendChild(li);
        });
        })
        .catch(err => console.error("Error al cargar niños:", err));
    }

    // Registrar un nuevo niño
    document.getElementById("form-nino").addEventListener("submit", function(e) {
    e.preventDefault();
    const nombre = document.getElementById("nombre").value;
    const edad = document.getElementById("edad").value;

    fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nombre, edad })
    })
    .then(res => res.json())
    .then(data => {
        alert("Niño creado: " + data.nombre);
        getNinos(); // refrescar lista
    })
    .catch(err => console.error("Error al crear niño:", err));
    });

    // Buscar niño por ID
    function getNinoById() {
    const id = document.getElementById("buscar-id").value;
    if (!id) return alert("Ingresa un ID válido");

    fetch(API_URL + id + "/")
        .then(res => res.json())
        .then(data => {
        const detalle = document.getElementById("detalle-nino");
        detalle.innerHTML = `Nombre: ${data.nombre}, Edad: ${data.edad}, Fecha Registro: ${data.fecha_registro}`;
        })
        .catch(err => console.error("Error al buscar niño:", err));
    }
