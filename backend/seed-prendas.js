const pool = require('./src/config/database')

const EMAIL_OBJETIVO = 'esmeralda.medina.p@ucb.edu.bo'
const MARCA_SEED_LEGACY = 'seed test'

const prendas = [
  // ── 3 partes superiores ──
  {
    nombre: 'Camiseta blanca básica',
    tipo: 'top',
    categoria: 'camiseta',
    color: 'blanco',
    temporada: 'todo el año',
    material: 'algodón',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Camiseta negra',
    tipo: 'top',
    categoria: 'camiseta',
    color: 'negro',
    temporada: 'verano',
    material: 'algodón',
    talla: 'S',
    imagen_url: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Camisa celeste de lino',
    tipo: 'top',
    categoria: 'camisa',
    color: 'celeste',
    temporada: 'primavera',
    material: 'lino',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=600&q=80',
  },

  // ── 3 partes inferiores ──
  {
    nombre: 'Jeans azul clásico',
    tipo: 'bottom',
    categoria: 'jeans',
    color: 'azul',
    temporada: 'todo el año',
    material: 'denim',
    talla: '32',
    imagen_url: 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Pantalón negro de vestir',
    tipo: 'bottom',
    categoria: 'pantalon',
    color: 'negro',
    temporada: 'otoño',
    material: 'poliéster',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Shorts denim',
    tipo: 'bottom',
    categoria: 'short',
    color: 'azul',
    temporada: 'verano',
    material: 'denim',
    talla: 'S',
    imagen_url: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=600&q=80',
  },

  // ── 3 abrigos / chaquetas ──
  {
    nombre: 'Chaqueta de cuero marrón',
    tipo: 'prendas exteriores',
    categoria: 'chaqueta',
    color: 'marrón',
    temporada: 'otoño',
    material: 'cuero',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Chaqueta denim',
    tipo: 'prendas exteriores',
    categoria: 'chaqueta',
    color: 'azul',
    temporada: 'primavera',
    material: 'denim',
    talla: 'M',
    imagen_url: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Abrigo beige largo',
    tipo: 'prendas exteriores',
    categoria: 'abrigo',
    color: 'beige',
    temporada: 'invierno',
    material: 'lana',
    talla: 'L',
    imagen_url: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=600&q=80',
  },

  // ── 3 pares de zapatos ──
  {
    nombre: 'Zapatillas rojas deportivas',
    tipo: 'shoes',
    categoria: 'zapatillas',
    color: 'rojo',
    temporada: 'todo el año',
    material: 'malla',
    talla: '42',
    imagen_url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Zapatillas blancas urbanas',
    tipo: 'shoes',
    categoria: 'zapatillas',
    color: 'blanco',
    temporada: 'verano',
    material: 'cuero',
    talla: '41',
    imagen_url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80',
  },
  {
    nombre: 'Botas marrones',
    tipo: 'shoes',
    categoria: 'botas',
    color: 'marrón',
    temporada: 'invierno',
    material: 'cuero',
    talla: '42',
    imagen_url: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80',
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

    const imagenesSeed = prendas.map((prenda) => prenda.imagen_url)
    const eliminadas = await client.query(
      `DELETE FROM prendas
       WHERE user_id = $1
         AND (lower(coalesce(marca, '')) = $2 OR imagen_url = ANY($3::text[]))
       RETURNING id`,
      [usuario.id, MARCA_SEED_LEGACY, imagenesSeed]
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
        null,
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
    console.log(`Prendas insertadas: ${insertadas.rowCount}`)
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
