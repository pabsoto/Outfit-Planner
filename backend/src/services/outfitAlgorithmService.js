const pool = require('../config/database')
const logger = require('../config/logger')
const { getClima, getClimaPorCoordenadas } = require('./weatherService')

const PUBLIC_UPLOADS_URL = (
  process.env.PUBLIC_UPLOADS_URL ||
  `http://localhost:${process.env.PORT || 3000}/uploads`
).replace(/\/$/, '')

const CLIMA_FALLBACK = {
  ciudad: 'tu ubicación',
  temperatura: 20,
  descripcion: 'clima templado',
  clasificacion: 'templado',
  fuente: 'fallback'
}

const CONFIG_POR_CLASIFICACION = {
  muy_frio: {
    temporadas: ['invierno', 'todo el año'],
    categorias: ['outerwear', 'top', 'bottom', 'shoes'],
    consejo: 'Prioriza capas gruesas y una prenda exterior que corte el frío.'
  },
  frio: {
    temporadas: ['invierno', 'otoño', 'todo el año'],
    categorias: ['outerwear', 'top', 'bottom', 'shoes'],
    consejo: 'Combina capas y un abrigo ligero para mantener el calor.'
  },
  templado: {
    temporadas: ['primavera', 'otoño', 'todo el año'],
    categorias: ['top', 'bottom', 'shoes', 'outerwear'],
    consejo: 'Una capa ligera es suficiente para este clima.'
  },
  calido: {
    temporadas: ['verano', 'primavera', 'todo el año'],
    categorias: ['top', 'bottom', 'shoes'],
    consejo: 'Elige telas frescas y transpirables para el calor.'
  },
  caliente: {
    temporadas: ['verano', 'todo el año'],
    categorias: ['top', 'bottom', 'shoes'],
    consejo: 'Usa ropa muy ligera y evita abrigos pesados.'
  }
}

const CATEGORIAS = {
  top: [
    'top', 'superior', 'camisa', 'camiseta', 'polera', 'blusa',
    'sueter', 'chompa', 'sweater', 'shirt'
  ],
  bottom: [
    'bottom', 'inferior', 'pantalon', 'pantalones', 'jeans',
    'short', 'shorts', 'falda', 'jogger'
  ],
  shoes: [
    'shoes', 'calzado', 'zapato', 'zapatos', 'zapatilla', 'zapatillas',
    'sandalia', 'sandalias', 'bota', 'botas', 'tenis'
  ],
  outerwear: [
    'outerwear', 'abrigo', 'abrigos', 'chaqueta', 'chaquetas', 'exterior',
    'prendas exteriores', 'prenda exterior', 'prendas de exterior',
    'gabardina', 'gabardinas', 'blazer', 'blazers',
    'coat', 'jacket', 'chamarra', 'parka', 'cortavientos'
  ]
}

const normalizarTexto = (valor) =>
  String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

const normalizarLista = (valores = []) =>
  [...new Set(valores.map(normalizarTexto).filter(Boolean))]

const clasificarTemperatura = (temperatura) => {
  const temp = Number(temperatura)
  if (!Number.isFinite(temp)) return 'templado'
  if (temp <= 10) return 'muy_frio'
  if (temp <= 16) return 'frio'
  if (temp <= 22) return 'templado'
  if (temp <= 28) return 'calido'
  return 'caliente'
}

const normalizarImagenUrl = (url) => {
  if (!url) return null

  const valor = String(url).trim()
  if (!valor) return null

  if (/^https?:\/\//i.test(valor)) return valor
  if (valor.startsWith('//')) return `https:${valor}`

  if (valor.startsWith('/uploads/')) {
    const origen = PUBLIC_UPLOADS_URL.replace(/\/uploads$/, '')
    return `${origen}${valor}`
  }

  if (valor.startsWith('/')) return `${PUBLIC_UPLOADS_URL}${valor}`

  return `${PUBLIC_UPLOADS_URL}/${valor.replace(/^\/+/, '')}`
}

const normalizarPrenda = (prenda) => {
  if (!prenda) return null

  return {
    ...prenda,
    imagen_url: normalizarImagenUrl(prenda.imagen_url)
  }
}

const obtenerClimaSeguro = async ({ ciudad, lat, lon } = {}) => {
  const latNum = Number(lat)
  const lonNum = Number(lon)
  const tieneCoordenadas =
    lat !== undefined && lat !== null && lon !== undefined && lon !== null &&
    Number.isFinite(latNum) && Number.isFinite(lonNum)

  if (!process.env.OPENWEATHER_API_KEY) {
    logger.warn('OPENWEATHER_API_KEY no configurada, usando clima templado de respaldo')
    return { ...CLIMA_FALLBACK, ciudad: ciudad || CLIMA_FALLBACK.ciudad }
  }

  try {
    if (tieneCoordenadas) {
      return await getClimaPorCoordenadas(latNum, lonNum)
    }

    if (ciudad) {
      return await getClima(ciudad)
    }
  } catch (error) {
    logger.warn('No se pudo consultar OpenWeather, usando clima de respaldo', {
      ciudad,
      lat,
      lon,
      error: error.message
    })
  }

  return { ...CLIMA_FALLBACK, ciudad: ciudad || CLIMA_FALLBACK.ciudad }
}

const NORMALIZAR_COLUMNA = (columna) =>
  `trim(translate(replace(replace(lower(coalesce(${columna}, '')), '_', ' '), '-', ' '), 'áéíóúüñ', 'aeiouun'))`

const buscarPrenda = async ({
  user_id,
  categoria,
  temporadas,
  excluirIds = [],
  filtrarTemporada = true
}) => {
  const categorias = normalizarLista(CATEGORIAS[categoria])
  if (categorias.length === 0) return null

  const params = [user_id, categorias, excluirIds]
  let filtroTemporada = ''

  if (filtrarTemporada) {
    const temporadasNormalizadas = normalizarLista(temporadas)
    if (temporadasNormalizadas.length > 0) {
      params.push(temporadasNormalizadas)
      filtroTemporada = `AND (p.temporada IS NULL OR ${NORMALIZAR_COLUMNA('p.temporada')} = ANY($4::text[]))`
    }
  }

  const result = await pool.query(
    `SELECT p.*
     FROM prendas p
     WHERE p.user_id = $1
       AND (
         ${NORMALIZAR_COLUMNA('p.tipo')} = ANY($2::text[])
         OR ${NORMALIZAR_COLUMNA('p.categoria')} = ANY($2::text[])
       )
       AND NOT (p.id = ANY($3::uuid[]))
       ${filtroTemporada}
     ORDER BY RANDOM()
     LIMIT 1`,
    params
  )

  return result.rows[0] || null
}

const seleccionarPrendaPorCategoria = async ({
  user_id,
  categoria,
  temporadas,
  excluirIds
}) => {
  let prenda = await buscarPrenda({
    user_id,
    categoria,
    temporadas,
    excluirIds,
    filtrarTemporada: true
  })

  if (!prenda) {
    logger.info('Sin prendas para la temporada exacta, aplicando fallback por categoría', {
      user_id,
      categoria,
      temporadas
    })

    prenda = await buscarPrenda({
      user_id,
      categoria,
      temporadas,
      excluirIds,
      filtrarTemporada: false
    })
  }

  return normalizarPrenda(prenda)
}

const construirMensaje = (clima) => {
  const { temperatura, ciudad, clasificacion } = clima

  switch (clasificacion) {
    case 'muy_frio':
      return `¡Hace ${temperatura}°C en ${ciudad}! Abrígate mucho.`
    case 'frio':
      return `Hace ${temperatura}°C en ${ciudad}, lleva algo de abrigo.`
    case 'templado':
      return `Clima perfecto en ${ciudad}, ${temperatura}°C.`
    case 'calido':
      return `Hace ${temperatura}°C en ${ciudad}, vístete ligero.`
    case 'caliente':
      return `¡Mucho calor en ${ciudad}! ${temperatura}°C.`
    default:
      return `Clima actual en ${ciudad}: ${temperatura}°C.`
  }
}

const generarOutfitDelDia = async ({ user_id, ciudad, lat, lon, excluirIds = [], incluirAbrigo } = {}) => {
  const climaBase = await obtenerClimaSeguro({ ciudad, lat, lon })
  const clasificacion = clasificarTemperatura(climaBase.temperatura)
  const config = CONFIG_POR_CLASIFICACION[clasificacion] || CONFIG_POR_CLASIFICACION.templado

  const clima = {
    ...climaBase,
    clasificacion,
    temporadas: config.temporadas
  }

  // El usuario puede forzar un look de 3 prendas (sin capa) o de 4 (con capa),
  // independientemente de lo que sugiera la clasificación del clima.
  let categorias = [...config.categorias]
  if (incluirAbrigo === false) {
    categorias = categorias.filter((categoria) => categoria !== 'outerwear')
  } else if (incluirAbrigo === true && !categorias.includes('outerwear')) {
    categorias.unshift('outerwear')
  }

  const mensaje = construirMensaje(clima)
  const outfit = {}
  const faltantes = []

  if (!user_id) {
    return {
      clima,
      outfit_del_dia: outfit,
      mensaje,
      tiene_prendas: false,
      consejo: 'Inicia sesión y añade prendas a tu clóset para recibir un outfit personalizado.',
      faltantes: categorias
    }
  }

  const idsSeleccionados = []

  for (const categoria of categorias) {
    try {
      const prenda = await seleccionarPrendaPorCategoria({
        user_id,
        categoria,
        temporadas: config.temporadas,
        excluirIds: [...excluirIds, ...idsSeleccionados]
      })

      if (prenda) {
        outfit[categoria] = prenda
        idsSeleccionados.push(prenda.id)
      } else {
        faltantes.push(categoria)
      }
    } catch (error) {
      logger.error('Error seleccionando prenda para outfit', {
        user_id,
        categoria,
        error: error.message
      })
      faltantes.push(categoria)
    }
  }

  const tienePrendas = Object.keys(outfit).length > 0

  logger.info('Outfit del día generado', {
    user_id,
    clasificacion,
    temperatura: clima.temperatura,
    categorias: Object.keys(outfit),
    faltantes
  })

  return {
    clima,
    outfit_del_dia: outfit,
    mensaje,
    tiene_prendas: tienePrendas,
    consejo: tienePrendas
      ? config.consejo
      : 'No tienes prendas disponibles para este clima. Añade algunas a tu clóset.',
    faltantes
  }
}

module.exports = {
  generarOutfitDelDia,
  obtenerClimaSeguro,
  clasificarTemperatura,
  normalizarImagenUrl,
  CATEGORIAS,
  CONFIG_POR_CLASIFICACION
}
