const pool = require('./src/config/database')

const EMAIL_OBJETIVO = 'esmeralda.medina.p@ucb.edu.bo'
const MARCA_SEED = 'Seed Test'

const prendas = [
  // ── 4 partes superiores ──
  {
    nombre: 'Camiseta gráfica blanca',
    tipo: 'top',
    categoria: 'camiseta',
    color: 'blanco',
    temporada: 'verano',
    material: 'algodón',
    talla: 'S',
    imagen_url: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Camiseta beige estampada',
    tipo: 'top',
    categoria: 'camiseta',
    color: 'beige',
    temporada: 'primavera',
    material: 'algodón',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Sudadera roja oversize',
    tipo: 'top',
    categoria: 'sudadera',
    color: 'rojo',
    temporada: 'invierno',
    material: 'algodón',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Blusa blanca con lazo',
    tipo: 'top',
    categoria: 'blusa',
    color: 'blanco',
    temporada: 'otoño',
    material: 'seda',
    talla: 'S',
    imagen_url: 'https://images.unsplash.com/photo-1608234807905-4466023792f5?auto=format&fit=crop&w=600&q=80',
  },

  // ── 3 partes inferiores ──
  {
    nombre: 'Jeans rectos',
    tipo: 'bottom',
    categoria: 'jeans',
    color: 'azul',
    temporada: 'todo el año',
    material: 'denim',
    talla: '28',
    imagen_url: 'https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Falda midi negra',
    tipo: 'bottom',
    categoria: 'falda',
    color: 'negro',
    temporada: 'otoño',
    material: 'poliéster',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Pantalón jogger rosado',
    tipo: 'bottom',
    categoria: 'pantalon',
    color: 'rosado',
    temporada: 'primavera',
    material: 'algodón',
    talla: 'S',
    imagen_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80',
  },

  // ── 3 abrigos / chaquetas ──
  {
    nombre: 'Poncho tejido crema',
    tipo: 'outerwear',
    categoria: 'poncho',
    color: 'crema',
    temporada: 'invierno',
    material: 'lana',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Abrigo largo azul',
    tipo: 'outerwear',
    categoria: 'abrigo',
    color: 'azul',
    temporada: 'invierno',
    material: 'lana',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Bomber marrón',
    tipo: 'outerwear',
    categoria: 'chaqueta',
    color: 'marrón',
    temporada: 'otoño',
    material: 'poliéster',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=600&q=80',
  },

  // ── 4 pares de calzado ──
  {
    nombre: 'Botines marrones',
    tipo: 'shoes',
    categoria: 'botines',
    color: 'marrón',
    temporada: 'invierno',
    material: 'cuero',
    talla: '38',
    imagen_url: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Tacones florales azules',
    tipo: 'shoes',
    categoria: 'tacones',
    color: 'azul',
    temporada: 'primavera',
    material: 'satín',
    talla: '37',
    imagen_url: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Zapatillas chunky multicolor',
    tipo: 'shoes',
    categoria: 'zapatillas',
    color: 'multicolor',
    temporada: 'verano',
    material: 'malla',
    talla: '38',
    imagen_url: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Zapatillas pastel',
    tipo: 'shoes',
    categoria: 'zapatillas',
    color: 'pastel',
    temporada: 'verano',
    material: 'cuero',
    talla: '39',
    imagen_url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80',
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
      // Sin transacción activa
    }
    console.error('Error al sembrar prendas:', error.message)
    process.exitCode = 1
  } finally {
    client.release()
    await pool.end()
  }
}

main()
