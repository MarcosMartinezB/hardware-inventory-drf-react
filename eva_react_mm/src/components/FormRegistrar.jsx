import React, { useState } from 'react'
import { registrarComputacion } from './DAO_API'

export const FormRegistrar = () => {
  const [codigo, setCodigo] = useState('')
  const [repuesto, setRepuesto] = useState('')
  const [marca, setMarca] = useState('')
  const [fabricante, setFabricante] = useState('')
  const [precio, setPrecio] = useState('')
  const [tipoComponente, setTipoComponente] = useState('')
  const [compatibilidad, setCompatibilidad] = useState('')
  const [stock, setStock] = useState('')

  const botonGuardar = async (e) => {
    e.preventDefault()

    // Validaciones preventivas de negocio (Manejo de Errores)
    if (Number(precio) <= 0) {
      alert("El precio debe ser un número positivo mayor a 0.")
      return
    }

    if (Number(stock) < 0) {
      alert("El stock no puede ser un número negativo.")
      return
    }

    const nuevaComputacion = {
      codigo,
      repuesto,
      marca,
      fabricante,
      precio: Number(precio),
      tipo_componente: tipoComponente,
      compatibilidad,
      stock: Number(stock)
    }

    try {
      const respuesta = await registrarComputacion(nuevaComputacion)
      const divMensajes = document.getElementById('mensajes')

      if (respuesta && (respuesta.ok || respuesta.id)) {
        divMensajes.innerHTML = `
          <div class="alert alert-success alert-dismissible fade show" role="alert">
            <strong>¡Registro Exitoso!</strong> El elemento de computación fue ingresado correctamente.
            <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
          </div>
        `
        document.getElementById('miFormulario').reset()
      } else {
        throw new Error("Respuesta inválida del servidor")
      }
    } catch (error) {
      document.getElementById('mensajes').innerHTML = `
        <div class="alert alert-danger alert-dismissible fade show" role="alert">
          <strong>¡Error al Registrar!</strong> Verifique que los campos estén correctamente llenados y que el servidor Django esté corriendo.
          <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
        </div>
      `
    }
  }

  return (
    <div className="container mt-3 pt-4 pb-4" style={{ backgroundColor: '#d3d3d3' }}>
      <div id="mensajes" className="pt-2 pb-2"></div>

      <h1 className="text-center mb-4">Formulario De Registro De Computación</h1>

      <div className="row justify-content-center">
        <form id="miFormulario" onSubmit={botonGuardar} className="col-10">
          
          {/* Fila 1: Código y Marca */}
          <div className="row mb-3">
            <div className="col-md-6">
              <input
                type="text"
                onChange={(e) => setCodigo(e.target.value)}
                id="txtcod"
                className="form-control text-center"
                placeholder="Código del Componente"
                required
              />
            </div>
            <div className="col-md-6 mt-3 mt-md-0">
              <input
                type="text"
                onChange={(e) => setMarca(e.target.value)}
                id="txtmar"
                className="form-control text-center"
                placeholder="Marca"
                required
              />
            </div>
          </div>

          {/* Fila 2: Select Repuesto */}
          <div className="mb-3">
            <select
              onChange={(e) => setRepuesto(e.target.value)}
              id="cborepuesto"
              className="form-select text-center"
              required
            >
              <option value="">Seleccione Un Repuesto / Componente</option>
              <option value="Tarjeta Madre">Tarjeta Madre</option>
              <option value="Procesador">Procesador</option>
              <option value="Memoria RAM">Memoria RAM</option>
              <option value="Fuente de Poder">Fuente de Poder</option>
              <option value="Disco SSD">Disco SSD</option>
            </select>
          </div>

          {/* Fila 3: Fabricante y Precio con min="1" */}
          <div className="row mb-3">
            <div className="col-md-6">
              <input
                type="text"
                onChange={(e) => setFabricante(e.target.value)}
                id="txtfab"
                className="form-control text-center"
                placeholder="Fabricante"
                required
              />
            </div>
            <div className="col-md-6 mt-3 mt-md-0">
              <input
                type="number"
                min="1"
                onChange={(e) => setPrecio(e.target.value)}
                id="txtpre"
                className="form-control text-center"
                placeholder="Precio (Ej: 15000)"
                required
              />
            </div>
          </div>

          {/* Fila 4: Select Tipo Componente */}
          <div className="mb-3">
            <select
              onChange={(e) => setTipoComponente(e.target.value)}
              id="cbotipo"
              className="form-select text-center"
              required
            >
              <option value="">Seleccione Categoría del Componente</option>
              <option value="Interno">Interno</option>
              <option value="Externo">Externo</option>
              <option value="Periférico">Periférico</option>
              <option value="Almacenamiento">Almacenamiento</option>
              <option value="Conectividad">Conectividad</option>
            </select>
          </div>

          {/* Fila 5: Compatibilidad y Stock con min="0" */}
          <div className="row mb-3">
            <div className="col-md-6">
              <input
                type="text"
                onChange={(e) => setCompatibilidad(e.target.value)}
                id="txtcom"
                className="form-control text-center"
                placeholder="Compatibilidad (Ej: ATX, PCIe 4.0)"
                required
              />
            </div>
            <div className="col-md-6 mt-3 mt-md-0">
              <input
                type="number"
                min="0"
                onChange={(e) => setStock(e.target.value)}
                id="txtstock"
                className="form-control text-center"
                placeholder="Stock Disponible"
                required
              />
            </div>
          </div>

          {/* Botón de Registro */}
          <div className="text-center mt-4">
            <button type="submit" className="btn btn-dark btn-lg px-5">Registrar Computación</button>
          </div>

        </form>
      </div>
    </div>
  )
}