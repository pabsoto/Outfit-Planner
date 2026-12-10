const { getClima } = require('../services/weatherService')
const { generarOutfitDelDia } = require('../services/outfitAlgorithmService')
const logger = require('../config/logger')

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

const parsearIds = (valor) => {
  if (typeof valor !== 'string' || !valor.trim()) return []
  return valor
    .split(',')
    .map((id) => id.trim())
    .filter((id) => UUID_RE.test(id))
}

const parsearBooleano = (valor) => {
  if (valor === 'true' || valor === '1') return true
  if (valor === 'false' || valor === '0') return false
  return undefined
}

const SUGERENCIAS_GENERICAS = {
  muy_frio: ['abrigo grueso', 'bufanda', 'gorro', 'guantes', 'botas', 'suéter de lana'],
  frio: ['chaqueta', 'suéter', 'jeans', 'zapatillas cerradas', 'bufanda ligera'],
  templado: ['camisa ligera', 'jeans o pantalón', 'zapatillas', 'chaqueta ligera'],
  calido: ['camiseta', 'shorts o falda', 'zapatillas', 'gafas de sol'],
  caliente: ['ropa muy ligera', 'shorts', 'sandalias', 'gafas de sol', 'sombrero']
}

const construirRespuesta = (resultado) => {
  const { clima, outfit_del_dia, mensaje, tiene_prendas, consejo, faltantes } = resultado
  const prendasDelOutfit = Object.values(outfit_del_dia)
    .map((prenda) => prenda?.nombre)
    .filter(Boolean)

  return {
    clima,
    sugerencia: {
      mensaje,
      prendas: prendasDelOutfit.length > 0
        ? prendasDelOutfit
        : (SUGERENCIAS_GENERICAS[clima.clasificacion] || [])
    },
    outfit_del_dia,
    tiene_prendas,
    consejo,
    faltantes
  }
}

const climaController = {
  async obtenerClima(req, res) {
    try {
      const { ciudad } = req.params
      logger.info('Consultando clima', { ciudad })
      const clima = await getClima(ciudad)
      logger.info('Clima obtenido exitosamente', { ciudad, temperatura: clima.temperatura })
      res.json(clima)
    } catch (error) {
      logger.error('Error al obtener clima', { ciudad: req.params.ciudad, error: error.message })
      res.status(500).json({ message: error.message })
    }
  },

  async outfitPorClima(req, res) {
    try {
      const { ciudad } = req.params
      const user_id = req.usuario?.id
      logger.info('Generando outfit por clima', { ciudad, user_id })

      const resultado = await generarOutfitDelDia({ user_id, ciudad })

      logger.info('Outfit por clima generado exitosamente', {
        ciudad,
        clasificacion: resultado.clima.clasificacion
      })
      res.json(construirRespuesta(resultado))
    } catch (error) {
      logger.error('Error al generar outfit por clima', { ciudad: req.params.ciudad, error: error.message })
      res.status(500).json({ message: error.message })
    }
  },

  async outfitPorCoordenadas(req, res) {
    try {
      const { lat, lon } = req.query
      const user_id = req.usuario?.id
      logger.info('Generando outfit por coordenadas', { lat, lon, user_id })

      const resultado = await generarOutfitDelDia({ user_id, lat, lon })

      logger.info('Outfit por coordenadas generado exitosamente', {
        lat,
        lon,
        ciudad: resultado.clima.ciudad
      })
      res.json(construirRespuesta(resultado))
    } catch (error) {
      logger.error('Error al generar outfit por coordenadas', {
        lat: req.query.lat,
        lon: req.query.lon,
        error: error.message
      })
      res.status(500).json({ message: error.message })
    }
  },

  async outfitInteligente(req, res) {
    try {
      const { lat, lon, ciudad, excluir, incluirAbrigo } = req.query
      const user_id = req.usuario?.id || req.user?.id
      const excluirIds = parsearIds(excluir)
      const incluirAbrigoBool = parsearBooleano(incluirAbrigo)

      if (!user_id) {
        logger.warn('Intento de outfit inteligente sin autenticación')
        return res.status(401).json({ message: 'Falta token de sesión.' })
      }

      logger.info('Generando outfit inteligente', { user_id, lat, lon, ciudad, excluirIds, incluirAbrigoBool })

      const resultado = await generarOutfitDelDia({
        user_id,
        ciudad,
        lat,
        lon,
        excluirIds,
        incluirAbrigo: incluirAbrigoBool
      })

      logger.info('Outfit inteligente generado exitosamente', {
        user_id,
        clasificacion: resultado.clima.clasificacion,
        tiene_prendas: resultado.tiene_prendas
      })

      res.json(resultado)
    } catch (error) {
      logger.error('Error al generar outfit inteligente', {
        user_id: req.usuario?.id || req.user?.id,
        error: error.message,
        stack: error.stack
      })
      res.status(500).json({ message: error.message })
    }
  }
}

module.exports = climaController
