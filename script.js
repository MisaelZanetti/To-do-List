let form = document.getElementById('form');
let sect_tareas = document.getElementById('tareas');

function guardarCompletada(nombre, descripcion, importancia) {
    let completadas = JSON.parse(localStorage.getItem('tareasCompletadas') || '[]');
    completadas.push({ nombre, descripcion, importancia });
    localStorage.setItem('tareasCompletadas', JSON.stringify(completadas));
}

const crear = (e) => {
    e.preventDefault();

    let nombre = document.getElementById('nombre').value.trim();
    let descripcion = document.getElementById('descripcion').value.trim();
    let importancia = document.getElementById('importancia').value;

    if (!nombre) return;

    let div = document.createElement('div');
    div.classList.add('bloque');

    let h3 = document.createElement('h3');
    h3.classList.add('titulo');
    h3.textContent = nombre;

    let p = document.createElement('p');
    p.classList.add('descript');
    p.textContent = descripcion;

    let p_imp = document.createElement('p');
    p_imp.classList.add('bloque_imp');
    p_imp.textContent = importancia;

    let boton_eliminar = document.createElement('button');
    boton_eliminar.textContent = 'Eliminar';
    boton_eliminar.classList.add('boton_eliminar');
    boton_eliminar.addEventListener('click', () => div.remove());

    let boton_completado = document.createElement('button');
    boton_completado.textContent = 'Completar ✓';
    boton_completado.classList.add('boton_completar');
    boton_completado.addEventListener('click', () => {
        guardarCompletada(nombre, descripcion, importancia);
        div.remove();
        window.location.href = 'completadas.html';
    });

    sect_tareas.appendChild(div);
    div.appendChild(h3);
    div.appendChild(p);
    div.appendChild(p_imp);
    div.appendChild(boton_eliminar);
    div.appendChild(boton_completado);

    // Reset form
    form.reset();
};

form.addEventListener('submit', crear);