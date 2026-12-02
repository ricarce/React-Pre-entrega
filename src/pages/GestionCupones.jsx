
import { useEffect, useState } from 'react'

import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  onSnapshot
} from 'firebase/firestore'

import { db } from '../firebase/config'
import './GestionCupones.css'

function GestionCupones() {

  const [codigo, setCodigo] = useState('')
  const [porcentaje, setPorcentaje] = useState('')
  const [cupones, setCupones] = useState([])
  const [cargando, setCargando] = useState(true)
  const [mensaje, setMensaje] = useState('')

  // Leer cupones en tiempo real
  useEffect(() => {

    const referenciaCupones = collection(db, 'cupones')

    const cancelarSuscripcion = onSnapshot(
      referenciaCupones,
      (snapshot) => {
        const listaCupones = snapshot.docs.map((documento) => ({
          id: documento.id,
          ...documento.data()
        }))

        setCupones(listaCupones)
        setCargando(false)
      },
      (error) => {
        console.error('Error al cargar cupones:', error)
        setMensaje('No se pudieron cargar los cupones.')
        setCargando(false)
      }
    )

    return () => cancelarSuscripcion()

  }, [])

  // Crear un cupón
  async function crearCupon(e) {
    e.preventDefault()

    const codigoLimpio = codigo.trim().toUpperCase()
    const descuento = Number(porcentaje)

    if (!codigoLimpio || !porcentaje) {
      setMensaje('Completá todos los campos.')
      return
    }

    if (!Number.isInteger(descuento) || descuento < 1 || descuento > 100) {
      setMensaje('El descuento debe ser un número entero entre 1 y 100.')
      return
    }

    try {
      await addDoc(collection(db, 'cupones'), {
        codigo: codigoLimpio,
        porcentaje: descuento
      })

      setCodigo('')
      setPorcentaje('')
      setMensaje('Cupón creado correctamente.')

    } catch (error) {
      console.error('Error al crear el cupón:', error)
      setMensaje('No se pudo crear el cupón.')
    }
  }

  // Eliminar un cupón
  async function eliminarCupon(id) {

    const confirmar = window.confirm(
      '¿Estás seguro de que querés eliminar este cupón?'
    )

    if (!confirmar) return

    try {
      await deleteDoc(doc(db, 'cupones', id))
      setMensaje('Cupón eliminado correctamente.')

    } catch (error) {
      console.error('Error al eliminar el cupón:', error)
      setMensaje('No se pudo eliminar el cupón.')
    }
  }

  return (
    <section className="pagina-gestion-cupones">

      <h1>Gestión de cupones</h1>

      <p>
        Creá y administrá los cupones de descuento
        para los productos.
      </p>

      <form
        className="formulario-cupones"
        onSubmit={crearCupon}
      >

        <div>
          <label htmlFor="codigoCupon">
            Código del cupón
          </label>

          <input
            id="codigoCupon"
            type="text"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Ej: OFERTA10"
          />
        </div>

        <div>
          <label htmlFor="porcentajeCupon">
            Porcentaje de descuento
          </label>

          <input
            id="porcentajeCupon"
            type="number"
            min="1"
            max="100"
            step="1"
            value={porcentaje}
            onChange={(e) => setPorcentaje(e.target.value)}
            placeholder="Ej: 10"
          />
        </div>

        <button type="submit">
          Crear cupón
        </button>

      </form>

      {mensaje && (
        <p className="mensaje-cupones">
          {mensaje}
        </p>
      )}

      <div className="lista-cupones">

        <h2>Cupones registrados</h2>

        {cargando ? (
          <p>Cargando cupones...</p>
        ) : cupones.length === 0 ? (
          <p>Todavía no hay cupones registrados.</p>
        ) : (

          <div className="tabla-cupones">

            <table>
              <thead>
                <tr>
                  <th>Código</th>
                  <th>Descuento</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody>
                {cupones.map((cupon) => (
                  <tr key={cupon.id}>
                    <td>{cupon.codigo}</td>
                    <td>{cupon.porcentaje}%</td>
                    <td>
                      <button
                        type="button"
                        className="boton-eliminar-cupon"
                        onClick={() => eliminarCupon(cupon.id)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

          </div>
        )}

      </div>

    </section>
  )
}

export default GestionCupones
