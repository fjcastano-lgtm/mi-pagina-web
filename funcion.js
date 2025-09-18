document.addEventListener('DOMContentLoaded', () => {

    // ---------------- Carrito ----------------
    const btnCarrito = document.getElementById('btn-carrito');
    const carritoMenu = document.getElementById('carrito-menu');
    const carritoLista = document.getElementById('carrito-lista');
    const carritoContador = document.getElementById('carrito-contador');
    const carritoCerrar = document.getElementById('carrito-cerrar');
    let productosCarrito = [];

    btnCarrito.addEventListener('click', () => {
        carritoMenu.style.display = carritoMenu.style.display === 'none' ? 'block' : 'none';
    });

    carritoCerrar.addEventListener('click', () => {
        carritoMenu.style.display = 'none';
    });

    function actualizarCarrito() {
        carritoLista.innerHTML = '';
        productosCarrito.forEach((producto, idx) => {
            const li = document.createElement('li');
            li.className = 'list-group-item d-flex justify-content-between align-items-center';
            li.innerHTML = `
                <span>
                    <strong>${producto.nombre}</strong>
                    <span class="text-muted ms-2">$${Number(producto.precio).toLocaleString('es-MX')} MXN</span>
                </span>
                <button class="btn btn-sm btn-danger btn-eliminar-item" data-idx="${idx}">✖</button>
            `;
            carritoLista.appendChild(li);
        });
        carritoContador.textContent = productosCarrito.length;
    }

    // ---------------- Fetch de productos desde la API ----------------
    const galeria = document.getElementById("galeria-imagenes");

    fetch("/api/productos/")
        .then(response => response.json())
        .then(productos => {
            productos.forEach(producto => {
                const col = document.createElement("div");
                col.className = "col-md-4 mb-4";

                col.innerHTML = `
                    <div class="card custom-card producto-card" data-nombre="${producto.nombre}" data-precio="${producto.precio}">
                        <img src="/static/${producto.imagen}" class="card-img-top" alt="${producto.nombre}">
                        <div class="card-body">
                            <h5 class="card-title">${producto.nombre}</h5>
                            <p class="card-text">Precio: $${Number(producto.precio).toLocaleString('es-MX')} MXN</p>
                            <button class="btn btn-primary me-2 btn-seleccionar">Seleccionar</button>
                            <button class="btn btn-danger btn-retirar">Retirar</button>
                        </div>
                    </div>
                `;
                galeria.appendChild(col);
            });
        })
        .catch(error => console.error("Error al cargar los productos:", error));

    // ---------------- Delegación de eventos para botones ----------------
    document.addEventListener('click', (event) => {

        // Seleccionar producto
        if (event.target.classList.contains('btn-seleccionar')) {
            const card = event.target.closest('.producto-card');
            const nombre = card.dataset.nombre;
            const precio = card.dataset.precio;

            if (!productosCarrito.some(p => p.nombre === nombre)) {
                productosCarrito.push({ nombre, precio });
                actualizarCarrito();
                console.log(`"${nombre}" agregado al carrito.`);
            } else {
                console.log(`"${nombre}" ya está en el carrito.`);
            }
        }

        // Retirar producto
        if (event.target.classList.contains('btn-retirar')) {
            const card = event.target.closest('.producto-card');
            const nombre = card.dataset.nombre;
            const index = productosCarrito.findIndex(p => p.nombre === nombre);
            if (index !== -1) {
                productosCarrito.splice(index, 1);
                actualizarCarrito();
                console.log(`"${nombre}" retirado del carrito.`);
            }
        }

        // Eliminar producto desde carrito
        if (event.target.classList.contains('btn-eliminar-item')) {
            const idx = event.target.getAttribute('data-idx');
            productosCarrito.splice(idx, 1);
            actualizarCarrito();
        }
    });

    // ---------------- Galería de imágenes personalizada ----------------
    const inputUrl = document.getElementById('input-url-imagen');
    const btnAgregar = document.getElementById('btn-agregar-imagen');

    btnAgregar.addEventListener('click', () => {
        const url = inputUrl.value.trim();
        if (url) {
            const col = document.createElement('div');
            col.className = 'col';
            const img = document.createElement('img');
            img.src = url;
            img.alt = 'Imagen agregada';
            img.className = 'galeria-img';
            col.appendChild(img);
            galeria.appendChild(col);
            inputUrl.value = '';
        }
    });

    // ---------------- Fondo degradado ----------------
    document.body.addEventListener('mousemove', function(e) {
        if (window.matchMedia('(pointer: fine)').matches) {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;

            const hue1 = 210; 
            const sat1 = Math.round(20 + x * 30);
            const light1 = Math.round(20 + y * 30); 

            const hue2 = 0;
            const sat2 = Math.round(15 + y * 25); 
            const light2 = Math.round(25 + x * 30);

            document.body.style.background = 
                `linear-gradient(135deg, hsl(${hue1}, ${sat1}%, ${light1}%), hsl(${hue2}, ${sat2}%, ${light2}%))`;
        }
    });

    // ---------------- Lista de tareas ----------------
    const btnEliminarTarea = document.getElementById('btn-eliminar-tarea');
    const listaTareas = document.getElementById('lista-tareas');
    const inputNuevaTarea = document.getElementById('input-nueva-tarea');
    const btnAgregarTarea = document.getElementById('btn-agregar-tarea');

    btnEliminarTarea.addEventListener('click', () => {
        const primerTarea = listaTareas.querySelector('li');
        if (primerTarea) primerTarea.remove();
    });

    btnAgregarTarea.addEventListener('click', () => {
        const texto = inputNuevaTarea.value.trim();
        if (texto) {
            const nuevaTarea = document.createElement('li');
            nuevaTarea.className = 'list-group-item';
            nuevaTarea.textContent = texto;
            nuevaTarea.id = 'tarea-' + (listaTareas.children.length + 1);
            listaTareas.appendChild(nuevaTarea);
            inputNuevaTarea.value = '';
        }
    });
});
