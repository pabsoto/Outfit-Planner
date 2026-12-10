const winston = require('winston')
const fs = require('fs')
const path = require('path')

const esProduccion = process.env.NODE_ENV === 'production'

const formatoJson = winston.format.combine(
  winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
  winston.format.errors({ stack: true }),
  winston.format.json()
)

const LOG_DIR = path.join(__dirname, '../../logs')
const LOG_DIR_FALLBACK = '/tmp/logs'

const directorioEscribible = (dir) => {
  try {
    fs.mkdirSync(dir, { recursive: true })
    fs.accessSync(dir, fs.constants.W_OK)
    return true
  } catch (error) {
    return false
  }
}

// Si no se puede escribir en ./logs (por ejemplo, permisos en Docker),
// se intenta /tmp/logs y, si tampoco, se usan solo logs por consola.
const resolverDirectorioLogs = () => {
  if (directorioEscribible(LOG_DIR)) return LOG_DIR

  if (directorioEscribible(LOG_DIR_FALLBACK)) {
    console.warn(`[logger] Sin permisos en ${LOG_DIR}; usando ${LOG_DIR_FALLBACK}`)
    return LOG_DIR_FALLBACK
  }

  console.warn(`[logger] Sin permisos en ${LOG_DIR} ni ${LOG_DIR_FALLBACK}; usando solo consola`)
  return null
}

const crearTransporteArchivo = (directorio, nombreArchivo, opciones) => {
  const transporte = new winston.transports.File({
    filename: path.join(directorio, nombreArchivo),
    ...opciones,
  })

  transporte.on('error', (error) => {
    console.error(`[logger] No se pudo escribir ${nombreArchivo}:`, error.message)
  })

  return transporte
}

const construirTransports = () => {
  if (esProduccion) {
    return [new winston.transports.Console({ format: formatoJson })]
  }

  const directorio = resolverDirectorioLogs()
  const transports = []

  if (directorio) {
    transports.push(
      crearTransporteArchivo(directorio, 'error.log', {
        level: 'error',
        maxsize: 5242880, // 5MEGASSS
        maxFiles: 5,
      }),
      crearTransporteArchivo(directorio, 'combined.log', {
        maxsize: 5242880,
        maxFiles: 5,
      })
    )
  }

  transports.push(new winston.transports.Console({ format: winston.format.simple() }))

  return transports
}

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: formatoJson,
  defaultMeta: { service: 'outfit-planner-backend' },
  transports: construirTransports(),
  exitOnError: false,
})

module.exports = logger
