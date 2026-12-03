const pool = require('./src/config/database')

const EMAIL_OBJETIVO = 'esmeralda.medina.p@ucb.edu.bo'
const MARCA_SEED = 'Seed Test'

const prendas = [
  // â”€â”€ 4 partes superiores â”€â”€
  {
    nombre: 'Camiseta grÃ¡fica blanca',
    tipo: 'top',
    categoria: 'camiseta',
    color: 'blanco',
    temporada: 'verano',
    material: 'algodÃ³n',
    talla: 'S',
    imagen_url: '/uploads/seed/camiseta-grafica-blanca.svg',
  },
  {
    nombre: 'Camiseta beige estampada',
    tipo: 'top',
    categoria: 'camiseta',
    color: 'beige',
    temporada: 'primavera',
    material: 'algodÃ³n',
    talla: 'M',
    imagen_url: '/uploads/seed/camiseta-beige-estampada.svg',
  },
  {
    nombre: 'Sudadera roja oversize',
    tipo: 'top',
    categoria: 'sudadera',
    color: 'rojo',
    temporada: 'invierno',
    material: 'algodÃ³n',
    talla: 'M',
    imagen_url: '/uploads/seed/sudadera-roja-oversize.svg',
  },
  {
    nombre: 'Blusa blanca con lazo',
    tipo: 'top',
    categoria: 'blusa',
    color: 'blanco',
    temporada: 'otoÃ±o',
    material: 'seda',
    talla: 'S',
    imagen_url: '/uploads/seed/blusa-blanca-lazo.svg',
  },

  // â”€â”€ 3 partes inferiores â”€â”€
  {
    nombre: 'Jeans rectos',
    tipo: 'bottom',
    categoria: 'jeans',
    color: 'azul',
    temporada: 'todo el aÃ±o',
    material: 'denim',
    talla: '28',
    imagen_url: '/uploads/seed/jeans-rectos.svg',
  },
  {
    nombre: 'Falda midi negra',
    tipo: 'bottom',
    categoria: 'falda',
    color: 'negro',
    temporada: 'otoÃ±o',
    material: 'poliÃ©ster',
    talla: 'M',
    imagen_url: '/uploads/seed/falda-midi-negra.svg',
  },
  {
    nombre: 'PantalÃ³n jogger rosado',
    tipo: 'bottom',
    categoria: 'pantalon',
    color: 'rosado',
    temporada: 'primavera',
    material: 'algodÃ³n',
    talla: 'S',
    imagen_url: '/uploads/seed/pantalon-jogger-rosado.svg',
  },

  // â”€â”€ 3 abrigos / chaquetas â”€â”€
  {
    nombre: 'Poncho tejido crema',
    tipo: 'outerwear',
    categoria: 'poncho',
    color: 'crema',
    temporada: 'invierno',
    material: 'lana',
    talla: 'M',
    imagen_url: '/uploads/seed/poncho-tejido-crema.svg',
  },
  {
    nombre: 'Abrigo largo azul',
    tipo: 'outerwear',
    categoria: 'abrigo',
    color: 'azul',
    temporada: 'invierno',
    material: 'lana',
    talla: 'M',
    imagen_url: '/uploads/seed/abrigo-largo-azul.svg',
  },
  {
    nombre: 'Bomber marrÃ³n',
    tipo: 'outerwear',
    categoria: 'chaqueta',
    color: 'marrÃ³n',
    temporada: 'otoÃ±o',
    material: 'poliÃ©ster',
    talla: 'M',
    imagen_url: '/uploads/seed/bomber-marron.svg',
  },

  // â”€â”€ 4 pares de calzado â”€â”€
  {
    nombre: 'Botines marrones',
    tipo: 'shoes',
    categoria: 'botines',
    color: 'marrÃ³n',
    temporada: 'invierno',
    material: 'cuero',
    talla: '38',
    imagen_url: '/uploads/seed/botines-marrones.svg',
  },
  {
    nombre: 'Tacones florales azules',
    tipo: 'shoes',
    categoria: 'tacones',
    color: 'azul',
    temporada: 'primavera',
    material: 'satÃ­n',
    talla: '37',
    imagen_url: '/uploads/seed/tacones-florales-azules.svg',
  },
  {
    nombre: 'Zapatillas chunky multicolor',
    tipo: 'shoes',
    categoria: 'zapatillas',
    color: 'multicolor',
    temporada: 'verano',
    material: 'malla',
    talla: '38',
    imagen_url: '/uploads/seed/zapatillas-chunky-multicolor.svg',
  },
  {
    nombre: 'Zapatillas pastel',
    tipo: 'shoes',
    categoria: 'zapatillas',
    color: 'pastel',
    temporada: 'verano',
    material: 'cuero',
    talla: '39',
    imagen_url: '/uploads/seed/zapatillas-pastel.svg',
  },
]

const buscarUsuario = async (client) => {
  const porEmail = await client.query(
    'SELECT id, email, nombre FROM users WHERE lower(email) = lower($1) LIMIT 1',
    [EMAIL_OBJETIVO]
  )
  if (porEmail.rows[0]) return porEmail.rows[0]

  const ultimo = await client.query(
    'SELECT id, email, nombre FROM users ORDER BY created_at DESC LIMIT 1'
  )
  return ultimo.rows[0] || null
}

const main = async () => {
  const client = await pool.connect()

  try {
    const usuario = await buscarUsuario(client)
    if (!usuario) {
      throw new Error('No hay usuarios registrados para asignar las prendas.')
    }

    console.log(`Usuario destino: ${usuario.email} (${usuario.nombre}) - ${usuario.id}`)

    await client.query('BEGIN')

    // Solo borra las prendas creadas por este script (marca "Seed Test").
    // Las prendas subidas manualmente por la usuaria quedan intactas.
    const eliminadas = await client.query(
      'DELETE FROM prendas WHERE user_id = $1 AND marca = $2 RETURNING id',
      [usuario.id, MARCA_SEED]
    )

    const columnas = 11
    const valores = []
    const parametros = []

    prendas.forEach((prenda, indice) => {
      const base = indice * columnas
      valores.push(
        `($${base + 1}, $${base + 2}, $${base + 3}, $${base + 4}, $${base + 5}, ` +
        `$${base + 6}, $${base + 7}, $${base + 8}, $${base + 9}, $${base + 10}, $${base + 11})`
      )
      parametros.push(
        usuario.id,
        prenda.nombre,
        prenda.tipo,
        prenda.categoria,
        prenda.color,
        MARCA_SEED,
        prenda.temporada,
        prenda.material,
        prenda.talla,
        prenda.imagen_url,
        true
      )
    })

    const insertadas = await client.query(
      `INSERT INTO prendas
         (user_id, nombre, tipo, categoria, color, marca, temporada, material, talla, imagen_url, publico)
       VALUES ${valores.join(', ')}
       RETURNING id, nombre, tipo, categoria, color, temporada`,
      parametros
    )

    await client.query('COMMIT')

    console.log(`Prendas de seed eliminadas previamente: ${eliminadas.rowCount}`)
    console.log(`Prendas femeninas insertadas: ${insertadas.rowCount}`)
    console.table(insertadas.rows)
  } catch (error) {
    try {
      await client.query('ROLLBACK')
    } catch {
      // Sin transacciÃ³n activa
    }
    console.error('Error al sembrar prendas:', error.message)
    process.exitCode = 1
  } finally {
    client.release()
    await pool.end()
  }
}

main()
