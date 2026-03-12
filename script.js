// ── Estado ──────────────────────────────────────────────
let tareas = cargarTareas();
let filtroActivo = 'Todas';

// ── Persistencia ────────────────────────────────────────
function cargarTareas() {
    try {
        return JSON.parse(localStorage.getItem('tareas')) || [];
    } catch {
        return [];
    }
}

function guardarTareas() {
    localStorage.setItem('tareas', JSON.stringify(tareas));
}

// ── Render ───────────────────────────────────────────────
function renderizar() {
    const sect_tareas = document.getElementById('tareas');
    sect_tareas.innerHTML = '';

    const filtradas = filtroActivo === 'Todas'
        ? tareas
        : tareas.filter(t => t.importancia === filtroActivo);

    if (filtradas.length === 0) {
        sect_tareas.innerHTML = `
            <div class="empty-state">
                <div class="icon">✓</div>
                <p>${filtroActivo === 'Todas' ? 'No hay tareas todavía.' : 'No hay tareas con este filtro.'}</p>
            </div>`;
        return;
    }

    filtradas.forEach(tarea => {
        const div = document.createElement('div');
        div.classList.add('bloque');
        if (tarea.completada) div.classList.add('completada');

        const h3 = document.createElement('h3');
        h3.classList.add('titulo');
        h3.textContent = tarea.nombre;

        const p = document.createElement('p');
        p.classList.add('descript');
        p.textContent = tarea.descripcion;

        const p_imp = document.createElement('p');
        p_imp.classList.add('bloque_imp');
        p_imp.textContent = tarea.importancia;

        const boton_completado = document.createElement('button');
        boton_completado.textContent = tarea.completada ? 'Descompletar' : 'Completar';
        boton_completado.classList.add('boton_completar');
        boton_completado.addEventListener('click', () => {
            tarea.completada = !tarea.completada;
            guardarTareas();
            renderizar();
        });

        const boton_eliminar = document.createElement('button');
        boton_eliminar.textContent = 'Eliminar';
        boton_eliminar.classList.add('boton_eliminar');
        boton_eliminar.addEventListener('click', () => {
            tareas = tareas.filter(t => t.id !== tarea.id);
            guardarTareas();
            renderizar();
        });

        div.appendChild(h3);
        div.appendChild(p);
        div.appendChild(p_imp);
        div.appendChild(boton_completado);
        div.appendChild(boton_eliminar);

        sect_tareas.appendChild(div);
    });
}

// ── Filtros ──────────────────────────────────────────────
function crearFiltros() {
    const opciones = ['Todas', 'Urgente', 'Importante', 'Medio', 'Bajo'];
    const contenedor = document.getElementById('filtros');
    if (!contenedor) return;

    opciones.forEach(op => {
        const btn = document.createElement('button');
        btn.textContent = op;
        btn.classList.add('boton_filtro');
        if (op === filtroActivo) btn.classList.add('filtro_activo');

        btn.addEventListener('click', () => {
            filtroActivo = op;
            document.querySelectorAll('.boton_filtro').forEach(b => b.classList.remove('filtro_activo'));
            btn.classList.add('filtro_activo');
            renderizar();
        });

        contenedor.appendChild(btn);
    });
}

// ── Crear tarea ──────────────────────────────────────────
const form = document.getElementById('form');

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    if (!nombre) return;

    const tarea = {
        id: Date.now(),
        nombre,
        descripcion: document.getElementById('descripcion').value.trim(),
        importancia: document.getElementById('importancia').value,
        completada: false,
    };

    tareas.unshift(tarea);
    guardarTareas();
    renderizar();
    form.reset();
});

// ── Init ─────────────────────────────────────────────────
crearFiltros();
renderizar();