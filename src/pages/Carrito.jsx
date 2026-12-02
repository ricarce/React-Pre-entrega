
import { useContext, useState } from 'react'
import { CarritoContext } from '../context/CarritoContext'
import {
  collection,
  getDocs,
  query,
  where
} from 'firebase/firestore'

import { db } from '../firebase/config'
import './Carrito.css'

function Carrito() {

  const {
    carrito,
    agregarAlCarrito,
    eliminarDelCarrito,
    vaciarCarrito,
    cantidadTotal,
    precioTotal
  } = useContext(CarritoContext)

  const [codigoCupon, setCodigoCupon] = useState('')
  const [cuponAplicado, setCuponAplicado] = useState(null)
  const [mensajeCupon, setMensajeCupon] = useState('')
  const [validandoCupon, setValidandoCupon] = useState(false)

  const manejarVaciar = () => {
    const confirmar = window.confirm(
      '¿Estás seguro de que querés vaciar el carrito?'
    )

    if (confirmar) {
      vaciarCarrito()
      setCuponAplicado(null)
      setCodigoCupon('')
      setMensajeCupon('')
    }
  }

  async function aplicarCupon(e) {
    e.preventDefault()

    const codigo = codigoCupon.trim().toUpperCase()

    if (!codigo) {
      setMensajeCupon('Ingresá un código de cupón.')
      return
    }

    setValidandoCupon(true)
    setMensajeCupon('')

    try {
      const referenciaCupones = collection(db, 'cupones')

      const consulta = query(
        referenciaCupones,
        where('codigo', '==', codigo)
      )

      const resultado = await getDocs(consulta)

      if (resultado.empty) {
        setCuponAplicado(null)
        setMensajeCupon('El código ingresado no es válido.')
        return
      }

      const documentoCupon = resultado.docs[0]
      const datosCupon = documentoCupon.data()

      const porcentaje = Number(datosCupon.porcentaje)

      if (
        !Number.isInteger(porcentaje) ||
        porcentaje < 1 ||
        porcentaje > 100
      ) {
        setCuponAplicado(null)
        setMensajeCupon('El cupón tiene un descuento inválido.')
        return
      }

      setCuponAplicado({
        codigo: datosCupon.codigo,
        porcentaje
      })

      setMensajeCupon('¡Cupón aplicado correctamente!')

    } catch (error) {
      console.error('Error al validar el cupón:', error)
      setMensajeCupon('No se pudo validar el cupón. Intentá nuevamente.')
    } finally {
      setValidandoCupon(false)
    }
  }

  function quitarCupon() {
    setCuponAplicado(null)
    setCodigoCupon('')
    setMensajeCupon('Cupón eliminado.')
  }

  const descuento = cuponAplicado
    ? precioTotal * cuponAplicado.porcentaje / 100
    : 0

  const totalFinal = precioTotal - descuento

  if (carrito.length === 0) {
    return (
      <section className="carrito-container">
        <h2>Mi carrito</h2>
        <p>Tu carrito está vacío.</p>
        <p>¡Agregá productos para comenzar!</p>
      </section>
    )
  }

  return (
    <section className="carrito-container">

      <h2>Mi carrito</h2>

      <div className="carrito-lista">

        {carrito.map((producto) => (
          <article className="carrito-item" key={producto.id}>

            {producto.imagen && (
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="carrito-imagen"
              />
            )}

            <div className="carrito-info">

              <h3>{producto.nombre}</h3>

              <p>Precio unitario: ${producto.precio}</p>

              <p>Cantidad: {producto.cantidad}</p>

              <p>
                Subtotal: $
                {(Number(producto.precio) * producto.cantidad).toLocaleString('es-AR')}
              </p>

              <button
                type="button"
                onClick={() => agregarAlCarrito(producto)}
              >
                Agregar otra unidad
              </button>

              <button
                type="button"
                onClick={() => eliminarDelCarrito(producto.id)}
              >
                Eliminar producto
              </button>

            </div>

          </article>
        ))}

      </div>

      <div className="carrito-resumen">

        <h3>Resumen de compra</h3>

        <p>Productos: {cantidadTotal}</p>

        <p>
          Total original: ${precioTotal.toLocaleString('es-AR')}
        </p>

        {/* APLICACIÓN DEL CUPÓN */}
        <div className="carrito-cupon">

          <h3>¿Tenés un cupón de descuento?</h3>

          {!cuponAplicado ? (

            <form onSubmit={aplicarCupon}>

              <input
                type="text"
                value={codigoCupon}
                onChange={(e) => setCodigoCupon(e.target.value)}
                placeholder="Ingresá tu código"
                aria-label="Código de descuento"
              />

              <button
                type="submit"
                disabled={validandoCupon}
              >
                {validandoCupon ? 'Validando...' : 'Aplicar cupón'}
              </button>

            </form>

          ) : (

            <div className="cupon-aplicado">

              <p>
                Cupón aplicado: <strong>{cuponAplicado.codigo}</strong>
              </p>

              <p>
                Descuento: {cuponAplicado.porcentaje}%
              </p>

              <button
                type="button"
                onClick={quitarCupon}
              >
                Quitar cupón
              </button>

            </div>

          )}

          {mensajeCupon && (
            <p className="mensaje-cupon-carrito">
              {mensajeCupon}
            </p>
          )}

        </div>

        {cuponAplicado && (
          <>
            <p>
              Descuento aplicado: -$
              {descuento.toLocaleString('es-AR', {
                maximumFractionDigits: 2
              })}
            </p>
          </>
        )}

        <h3>
          Total final: ${totalFinal.toLocaleString('es-AR', {
            maximumFractionDigits: 2
          })}
        </h3>

        <button
          type="button"
          onClick={manejarVaciar}
        >
          Vaciar carrito
        </button>

      </div>

    </section>
  )
}

export default Carrito
