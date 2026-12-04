import api from './api'

const UBICACION_KEY = 'pinwand_ubicacion'
const UBICACION_POR_DEFECTO = { lat: -16.5, lon: -68.15 }

let ubicacionEnCurso = null

const leerUbicacionGuardada = () => {
  try {
    const guardada = sessionStorage.getItem(UBICACION_KEY)
    if (!guardada) return null
    const { lat, lon } = JSON.parse(guardada)
    if (Number.isFinite(lat) && Number.isFinite(lon)) return { lat, lon }
  } catch {
    // sessionStorage no disponible o dato corrupto
  }
  return null
}

const guardarUbicacion = ({ lat, lon }) => {
  try {
    sessionStorage.setItem(UBICACION_KEY, JSON.stringify({ lat, lon }))
  } catch {
    // Si no hay sessionStorage, se sigue usando el valor en memoria
  }
}

const climaService = {
  async obtenerClima(ciudad) {
    const res = await api.get(`/clima/${ciudad}`)
    return res.data
  },

  async outfitPorClima(ciudad) {
    const res = await api.get(`/clima/${ciudad}/outfit`)
    return res.data
  },

  async outfitPorCoordenadas(lat, lon) {
    const res = await api.get(`/clima/coordenadas/outfit?lat=${lat}&lon=${lon}`)
    return res.data
  },

  obtenerUbicacion() {
    const guardada = leerUbicacionGuardada()
    if (guardada) return Promise.resolve(guardada)

    // Comparte la misma promesa entre llamadas simultáneas para pedir
    // la ubicación una sola vez por sesión.
    if (ubicacionEnCurso) return ubicacionEnCurso

    if (!navigator.geolocation) {
      guardarUbicacion(UBICACION_POR_DEFECTO)
      return Promise.resolve(UBICACION_POR_DEFECTO)
    }

    ubicacionEnCurso = new Promise((resolve) => {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude }
          guardarUbicacion(coords)
          resolve(coords)
        },
        () => {
          // Si rechaza o no responde a tiempo, se usa La Paz y se cachea
          // para no volver a preguntar durante la sesión.
          guardarUbicacion(UBICACION_POR_DEFECTO)
          resolve(UBICACION_POR_DEFECTO)
        },
        { enableHighAccuracy: false, timeout: 10000, maximumAge: 600000 }
      )
    })

    return ubicacionEnCurso.then((coords) => {
      ubicacionEnCurso = null
      return coords
    })
  },

  async outfitInteligente(lat, lon, excluirIds = [], incluirAbrigo) {
    const params = new URLSearchParams()
    if (lat != null) params.set('lat', lat)
    if (lon != null) params.set('lon', lon)
    if (excluirIds.length > 0) params.set('excluir', excluirIds.join(','))
    if (typeof incluirAbrigo === 'boolean') params.set('incluirAbrigo', String(incluirAbrigo))

    const res = await api.get(`/clima/outfit-inteligente?${params.toString()}`)
    return res.data
  }
}

export default climaService