import React, { useEffect, useState } from 'react'
import { urlCors } from '../utils/urlCors'

const cache = new Map()
const MAX_LADO = 900
const TOLERANCIA = 32

const distanciaColor = (r, g, b, ref) => {
  const dr = r - ref.r
  const dg = g - ref.g
  const db = b - ref.b
  return Math.sqrt(dr * dr + dg * dg + db * db)
}

const promedio = (datos, ancho, alto, x, y) => {
  let r = 0
  let g = 0
  let b = 0
  let a = 0
  let total = 0

  for (let dy = -1; dy <= 1; dy += 1) {
    for (let dx = -1; dx <= 1; dx += 1) {
      const px = Math.min(Math.max(x + dx, 0), ancho - 1)
      const py = Math.min(Math.max(y + dy, 0), alto - 1)
      const i = (py * ancho + px) * 4
      r += datos[i]
      g += datos[i + 1]
      b += datos[i + 2]
      a += datos[i + 3]
      total += 1
    }
  }

  return { r: r / total, g: g / total, b: b / total, a: a / total }
}

const recortarFondo = (imagen) => {
  const escala = Math.min(1, MAX_LADO / Math.max(imagen.naturalWidth, imagen.naturalHeight))
  const ancho = Math.max(1, Math.round(imagen.naturalWidth * escala))
  const alto = Math.max(1, Math.round(imagen.naturalHeight * escala))

  const canvas = document.createElement('canvas')
  canvas.width = ancho
  canvas.height = alto
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  if (!ctx) return null

  ctx.drawImage(imagen, 0, 0, ancho, alto)
  const imagenData = ctx.getImageData(0, 0, ancho, alto)
  const datos = imagenData.data

  const esquinas = [
    promedio(datos, ancho, alto, 0, 0),
    promedio(datos, ancho, alto, ancho - 1, 0),
    promedio(datos, ancho, alto, 0, alto - 1),
    promedio(datos, ancho, alto, ancho - 1, alto - 1),
  ]

  if (esquinas.every((c) => c.a < 24)) return canvas.toDataURL('image/png')

  const visitados = new Uint8Array(ancho * alto)
  const pila = []

  const coincideFondo = (indice) => {
    const i = indice * 4
    const alpha = datos[i + 3]
    if (alpha < 20) return true

    for (const esquina of esquinas) {
      if (distanciaColor(datos[i], datos[i + 1], datos[i + 2], esquina) <= TOLERANCIA) {
        return true
      }
    }
    return false
  }

  const agregar = (x, y) => {
    if (x < 0 || y < 0 || x >= ancho || y >= alto) return
    const indice = y * ancho + x
    if (visitados[indice]) return
    if (!coincideFondo(indice)) return
    visitados[indice] = 1
    pila.push(indice)
  }

  for (let x = 0; x < ancho; x += 1) {
    agregar(x, 0)
    agregar(x, alto - 1)
  }
  for (let y = 0; y < alto; y += 1) {
    agregar(0, y)
    agregar(ancho - 1, y)
  }

  while (pila.length) {
    const indice = pila.pop()
    const x = indice % ancho
    const y = Math.floor(indice / ancho)
    datos[indice * 4 + 3] = 0

    agregar(x + 1, y)
    agregar(x - 1, y)
    agregar(x, y + 1)
    agregar(x, y - 1)
  }

  ctx.putImageData(imagenData, 0, 0)
  return canvas.toDataURL('image/png')
}

const procesar = (src) =>
  new Promise((resolve) => {
    const imagen = new Image()
    imagen.crossOrigin = 'anonymous'
    imagen.decoding = 'async'

    imagen.onload = () => {
      try {
        resolve(recortarFondo(imagen) || src)
      } catch {
        resolve(src)
      }
    }

    imagen.onerror = () => resolve(src)
    imagen.src = urlCors(src)
  })

const PrendaRecortada = ({ src, alt = '', className = '', style, ...props }) => {
  const [salida, setSalida] = useState(() => cache.get(src) || src)

  useEffect(() => {
    let vigente = true
    if (!src) return undefined

    if (cache.has(src)) {
      setSalida(cache.get(src))
      return undefined
    }

    setSalida(src)
    procesar(src).then((resultado) => {
      cache.set(src, resultado)
      if (vigente) setSalida(resultado)
    })

    return () => {
      vigente = false
    }
  }, [src])

  if (!src) return null

  return (
    <img
      src={salida}
      alt={alt}
      draggable={false}
      className={className}
      style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.08))', ...style }}
      {...props}
    />
  )
}

export default PrendaRecortada
