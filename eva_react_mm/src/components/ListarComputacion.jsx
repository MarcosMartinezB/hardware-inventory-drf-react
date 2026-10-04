import React, { useEffect, useState } from 'react';
import * as d from './DAO_API';

export const ListarComputacion = () => {

  const [computaciones, setComputaciones] = useState([]);

  const listarComputacion = async () => {
    try {
      const res = await d.obtenerComputacion();
      setComputaciones(res);
    } catch (error) {
      console.error("Error al cargar listado:", error);
    }
  }

  useEffect(() => {
    listarComputacion();
  }, []);

  const botonEliminar = async (idEliminar) => {
    if (window.confirm("¿Está Seguro(a) De Querer Eliminar El Registro (" + idEliminar + ")?")) {
      const msg = await d.eliminarComputacion(idEliminar);
      document.getElementById("mensajes").innerHTML = msg;
      listarComputacion();
    }
    console.clear();
  }

  return (
    <div className="container mt-3 pb-3" style={{ backgroundColor: "lightgray" }}>

      <div id="mensajes" className="pt-2 pb-2"></div>

      <h1 className="text-center mb-4">Listado de Componentes de Computación</h1>
      
      <div className="table-responsive">
        <table className="table table-striped table-hover align-middle">
          <thead className="table-dark">
            <tr className="text-center">
              <th>ID</th>
              <th>CÓDIGO</th>
              <th>REPUESTO</th>
              <th>MARCA</th>
              <th>FABRICANTE</th>
              <th>PRECIO</th>
              <th>COMPATIBILIDAD</th>
              <th>STOCK</th>
              <th>TIPO COMPONENTE</th>
              <th>ELIMINAR</th>
            </tr>
          </thead>
          <tbody>
            { computaciones.map((x) => (
              <tr className="text-center" key={ x.id }>
                <td>{ x.id }</td>
                <td>{ x.codigo }</td>
                <td>{ x.repuesto }</td>
                <td>{ x.marca }</td>
                <td>{ x.fabricante }</td>
                <td>${ x.precio }</td>
                <td>{ x.compatibilidad }</td>
                <td>{ x.stock }</td>
                <td>{ x.tipo_componente }</td>
                <td>
                  <button className="btn btn-outline-dark" onClick={ () => botonEliminar(x.id) }>
                    <i className="bi bi-trash3-fill"></i>
                  </button>
                </td>
              </tr>
            )) }
          </tbody>
        </table>
      </div>

    </div>
  )
}