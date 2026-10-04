// Obtener todos los registros de Computación
export const obtenerComputacion = async () => {
    const res = await fetch('http://127.0.0.1:8000/computacion/');
    if (!res.ok) throw new Error("Error al listar la entidad computacion");
    return await res.json();
}

// Eliminar un registro por ID
export const eliminarComputacion = async (idEliminar) => {
    const url = `http://127.0.0.1:8000/computacion/${idEliminar}/`;

    const response = await fetch(url, {
        method: 'DELETE',
        headers: {
            'Content-Type': 'application/json'
        }
    });

    if (response.ok) {
        const msg = `
            <div class="alert alert-success alert-dismissible fade show" role="alert">
                <h4>¡Registro de Computación (${idEliminar}) Eliminado Correctamente!</h4>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        return msg;
    } else {
        const msg = `
            <div class="alert alert-danger alert-dismissible fade show" role="alert">
                <h4>¡Error al Eliminar Registro : (${response.status}) : ${response.statusText}!</h4>
                <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
            </div>
        `;
        return msg;
    }
}

// Registrar una nueva entrada de Computación (sin ID manual)
export const registrarComputacion = async (computacion) => {
    const url = "http://127.0.0.1:8000/computacion/";

    const response = await fetch(url, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            "codigo": String(computacion.codigo).trim(),
            "repuesto": String(computacion.repuesto).trim(),
            "marca": String(computacion.marca).trim(),
            "fabricante": String(computacion.fabricante).trim(),
            "precio": parseInt(computacion.precio),
            "compatibilidad": String(computacion.compatibilidad).trim(),
            "stock": parseInt(computacion.stock),
            "tipo_componente": String(computacion.tipo_componente).trim()
        })
    });

    return response;
}