import React, { useMemo } from 'react'
import { Check, Pencil, RefreshCw, Sparkles } from 'lucide-react'
import PrendaRecortada from '../PrendaRecortada'
import ManiquiBoutique from './ManiquiBoutique'
import { CATEGORIA_OUTFIT_LABEL } from '../../utils/outfit'

const PALETA = {
  ciruela: '#9f8aef',
  lila: '#c2e1f9',
  salvia: '#79d063',
  crema: '#fafbad'
}

const CATEGORIAS_PRENDA = {
  top: ['top', 'superior', 'camisa', 'camiseta', 'polera', 'blusa', 'sueter', 'chompa', 'sweater', 'shirt'],
  bottom: ['bottom', 'inferior', 'pantalon', 'pantalones', 'jeans', 'short', 'shorts', 'falda', 'jogger'],
  shoes: ['shoes', 'calzado', 'zapato', 'zapatos', 'zapatilla', 'zapatillas', 'sandalia', 'sandalias', 'bota', 'botas', 'tenis'],
  outerwear: ['outerwear', 'abrigo', 'abrigos', 'chaqueta', 'chaquetas', 'exterior', 'prendas exteriores', 'prenda exterior', 'prendas de exterior', 'gabardina', 'gabardinas', 'blazer', 'blazers', 'coat', 'jacket', 'chamarra', 'parka', 'cortavientos']
}

const POSICIONES = {
  top: { top: '23%', left: '50%', width: '70%', height: '35%', transform: 'translateX(-50%)', zIndex: 3 },
  bottom: { top: '55%', left: '50%', width: '62%', height: '36%', transform: 'translateX(-50%)', zIndex: 2 },
  outerwear: { top: '24%', left: '69%', width: '58%', height: '42%', transform: 'translateX(-50%) rotate(6deg)', zIndex: 4 },
  shoes: { top: '89%', left: '50%', width: '46%', height: '10%', transform: 'translateX(-50%)', zIndex: 5 }
}

const normalizar = (valor) =>
  String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .trim()

const coincideCategoria = (valor, alias) => {
  if (!valor) return false
  const tokens = valor.split(' ').filter(Boolean)
  return alias.some(
    (nombre) => valor === nombre || tokens.includes(nombre) || valor.includes(nombre)
  )
}

const categoriaDePrenda = (prenda) => {
  const tipo = normalizar(prenda?.tipo)
  const categoria = normalizar(prenda?.categoria)

  // La categoría es más específica que el tipo (p. ej. tipo "Superior" + categoría "Abrigo").
  for (const [clave, alias] of Object.entries(CATEGORIAS_PRENDA)) {
    if (coincideCategoria(categoria, alias)) return clave
  }
  for (const [clave, alias] of Object.entries(CATEGORIAS_PRENDA)) {
    if (coincideCategoria(tipo, alias)) return clave
  }
  return null
}

const Capa = ({ prenda, categoria, visible = true }) => {
  if (!visible) return null

  return (
    <div className="absolute pointer-events-none" style={POSICIONES[categoria]}>
      {prenda?.imagen_url ? (
        <PrendaRecortada
          src={prenda.imagen_url}
          alt={prenda.nombre || CATEGORIA_OUTFIT_LABEL[categoria]}
          className="w-full h-full object-contain"
        />
      ) : (
        <div
          className="w-full h-full rounded-2xl border border-dashed flex items-center justify-center"
          style={{ borderColor: `${PALETA.lila}77`, backgroundColor: `${PALETA.crema}66` }}
        >
          <span className="text-xs font-semibold uppercase tracking-wide text-gray-500">
            {CATEGORIA_OUTFIT_LABEL[categoria]}
          </span>
        </div>
      )}
    </div>
  )
}

const PrendaShelf = ({
  titulo,
  prendas,
  activas,
  onSeleccionar,
  onVerDetalle,
  gridClass = 'grid-cols-2',
  permitirSeleccion = true
}) => (
  <section>
    <div className="flex items-center justify-between mb-1.5">
      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
        {titulo}
      </p>
      <span className="text-xs font-semibold text-gray-500">
        {prendas.length}
      </span>
    </div>

    <div className="h-0.5 rounded-full mb-2 bg-[#f6ccfa]" />

    {prendas.length === 0 ? (
      <p className="text-sm text-gray-500 py-2">Sin prendas en este estante.</p>
    ) : (
      <div className={`grid gap-2 ${gridClass}`}>
        {prendas.map((prenda) => {
          const categoria = categoriaDePrenda(prenda)
          const activa = categoria ? activas[categoria]?.id === prenda.id : false
          const puedeSeleccionar = permitirSeleccion && Boolean(categoria)

          return (
            <div
              key={prenda.id}
              className="group relative rounded-xl border p-1 transition-all hover:shadow-sm"
              style={{
                borderColor: activa ? '#9f8aef' : '#f6ccfa',
                backgroundColor: activa ? '#f6ccfa' : '#ffffff'
              }}
            >
              <button
                type="button"
                onClick={() => puedeSeleccionar && onSeleccionar(categoria, prenda)}
                disabled={!puedeSeleccionar}
                className={`w-full text-left ${puedeSeleccionar ? 'cursor-pointer' : 'cursor-default'}`}
                title={puedeSeleccionar ? 'Probar esta prenda en el maniquí' : 'Prenda sin categoría asignada'}
              >
                <div
                  className="relative h-14 w-full rounded-lg overflow-hidden flex items-center justify-center"
                  style={{ backgroundColor: '#f8f7ff' }}
                >
                  {prenda.imagen_url ? (
                    <PrendaRecortada
                      src={prenda.imagen_url}
                      alt={prenda.nombre}
                      className="w-full h-full object-contain p-0.5"
                    />
                  ) : (
                    <span className="text-lg">👕</span>
                  )}

                  {activa && (
                    <span
                      className="absolute top-1 right-1 w-4 h-4 rounded-full text-white flex items-center justify-center shadow"
                      style={{ backgroundColor: PALETA.ciruela }}
                    >
                      <Check className="w-2.5 h-2.5" />
                    </span>
                  )}
                </div>

                <p className="mt-1 px-0.5 text-xs font-semibold text-gray-900 truncate">
                  {prenda.nombre}
                </p>
              </button>

              <button
                type="button"
                onClick={() => onVerDetalle?.(prenda.id)}
                className="absolute top-1.5 left-1.5 z-10 w-5 h-5 rounded-full flex items-center justify-center shadow-sm transition-transform hover:scale-110"
                style={{
                  backgroundColor: '#ffffff',
                  color: PALETA.ciruela,
                  border: `1px solid ${PALETA.lila}66`
                }}
                title="Ver detalle / Editar prenda"
                aria-label={`Ver detalle o editar ${prenda.nombre}`}
              >
                <Pencil className="w-2.5 h-2.5" />
              </button>
            </div>
          )
        })}
      </div>
    )}
  </section>
)

const OutfitDelDia = ({
  outfit,
  prendas = [],
  loading = false,
  error = null,
  rotandoCategoria = null,
  modo = 'completo',
  abrigoActivo = true,
  onModoChange,
  onAbrigoToggle,
  onGenerarOtra,
  onRotarPrenda,
  onSeleccionarPrenda,
  onVerDetalle
}) => {
  const outfitPrendas = outfit?.outfit_del_dia || {}
  const mostrarAbrigo = modo === 'completo' && abrigoActivo
  const cantidadPrendas = mostrarAbrigo ? 4 : 3

  const agrupadas = useMemo(() => {
    const grupos = { top: [], bottom: [], outerwear: [], shoes: [], sinCategoria: [] }

    prendas.forEach((prenda) => {
      const categoria = categoriaDePrenda(prenda)
      if (categoria && grupos[categoria]) {
        grupos[categoria].push(prenda)
      } else {
        // Ninguna prenda queda oculta: las que no encajan se muestran aparte.
        grupos.sinCategoria.push(prenda)
      }
    })

    return grupos
  }, [prendas])

  const resumenCategorias = ['outerwear', 'top', 'bottom', 'shoes'].filter(
    (categoria) => categoria !== 'outerwear' || mostrarAbrigo
  )

  if (!outfit) return null

  const seleccionar = (categoria, prenda) => {
    onSeleccionarPrenda?.(categoria, prenda)
  }

  return (
    <div className="w-full rounded-xl border border-[#f6ccfa] bg-white shadow-sm overflow-hidden">
      <div className="px-4 py-3 border-b border-[#f6ccfa]">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9f8aef]">
              Outfit del día
            </p>
            <h2 className="text-lg font-bold text-gray-900">
              Vestidor interactivo
            </h2>
          </div>
          <span className="text-sm text-gray-600">
            Elige en los estantes · pruébate en el centro
          </span>
        </div>
      </div>

      {/* ── Layout de 3 columnas ── */}
      <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.15fr)_minmax(0,0.8fr)] gap-2 p-2.5">
        {/* ── Columna izquierda: superiores y abrigos ── */}
        <aside className="order-2 lg:order-1 p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#9f8aef]" />
            <p className="text-sm font-semibold text-gray-900">
              Perchero · arriba
            </p>
          </div>

          <div className="space-y-3">
            <PrendaShelf
              titulo="Superior"
              prendas={agrupadas.top}
              activas={outfitPrendas}
              onSeleccionar={seleccionar}
              onVerDetalle={onVerDetalle}
            />
            <PrendaShelf
              titulo="Abrigo"
              prendas={agrupadas.outerwear}
              activas={outfitPrendas}
              onSeleccionar={seleccionar}
              onVerDetalle={onVerDetalle}
            />
          </div>
        </aside>

        {/* ── Columna central: probador con maniquí ── */}
        <section className="order-1 lg:order-2 overflow-hidden border-y lg:border-y-0 lg:border-x border-[#f6ccfa]">
          <div className="p-3 border-b border-[#f6ccfa]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold text-gray-800 bg-[#f6ccfa]"
              >
                <Sparkles className="w-3 h-3" />
                {outfit.clima?.temperatura}°C · {outfit.clima?.ciudad}
              </span>

              <div className="flex items-center gap-1 rounded-full p-0.5 bg-[#f6ccfa]">
                <button
                  type="button"
                  onClick={() => onModoChange?.('ligero')}
                  className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                  style={
                    modo === 'ligero'
                      ? { backgroundColor: '#ffffff', color: '#9f8aef', boxShadow: '0 1px 2px rgba(159,138,239,0.28)' }
                      : { color: '#4b5563' }
                  }
                >
                  3 prendas
                </button>
                <button
                  type="button"
                  onClick={() => onModoChange?.('completo')}
                  className="rounded-full px-3 py-1 text-xs font-semibold transition-colors"
                  style={
                    modo === 'completo'
                      ? { backgroundColor: '#ffffff', color: '#9f8aef', boxShadow: '0 1px 2px rgba(159,138,239,0.28)' }
                      : { color: '#4b5563' }
                  }
                >
                  4 prendas
                </button>
              </div>
            </div>

            <p className="mt-2 text-sm font-semibold text-gray-900">
              {outfit.mensaje}
            </p>
            <p className="mt-0.5 text-sm leading-snug text-gray-600">
              {outfit.consejo}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onAbrigoToggle}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm font-semibold transition-colors"
                style={{
                  borderColor: mostrarAbrigo ? PALETA.ciruela : `${PALETA.lila}66`,
                  backgroundColor: mostrarAbrigo ? `${PALETA.lila}30` : 'transparent',
                  color: mostrarAbrigo ? PALETA.ciruela : `${PALETA.ciruela}88`
                }}
              >
                <span
                  className="relative h-3.5 w-6 rounded-full transition-colors"
                  style={{ backgroundColor: mostrarAbrigo ? PALETA.ciruela : `${PALETA.lila}66` }}
                >
                  <span
                    className={`absolute top-0.5 h-2.5 w-2.5 rounded-full bg-white transition-all ${
                      mostrarAbrigo ? 'left-3' : 'left-0.5'
                    }`}
                  />
                </span>
                Abrigo
              </button>

              <button
                type="button"
                onClick={onGenerarOtra}
                disabled={loading}
                className="inline-flex flex-1 min-w-[150px] items-center justify-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-60"
                style={{ backgroundColor: PALETA.ciruela }}
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                {loading ? 'Generando...' : 'Generar otra combinación'}
              </button>
            </div>
          </div>

          {/* Probador */}
          <div
            className="relative flex items-center justify-center px-3 py-3 min-h-[300px]"
            style={{ backgroundColor: '#ffffff' }}
          >
            <div
              className="absolute top-5 left-1/2 -translate-x-1/2 w-[74%] h-[86%] rounded-t-[999px] border"
              style={{ borderColor: `${PALETA.lila}44`, backgroundColor: `${PALETA.lila}14` }}
            />
            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 h-5 w-[62%] rounded-[50%] blur-md"
              style={{ backgroundColor: `${PALETA.ciruela}22` }}
            />

            <span
              className="absolute top-3 left-3 rounded-full px-2.5 py-1 text-xs font-semibold"
              style={{ backgroundColor: '#ffffffcc', color: PALETA.ciruela }}
            >
              {cantidadPrendas} prendas
            </span>

            <div className="relative w-full max-w-[168px] aspect-[13/25]">
              <ManiquiBoutique className="absolute inset-0 w-full h-full" />

              <Capa categoria="top" prenda={outfitPrendas.top} />
              <Capa categoria="bottom" prenda={outfitPrendas.bottom} />
              <Capa categoria="outerwear" prenda={outfitPrendas.outerwear} visible={mostrarAbrigo} />
              <Capa categoria="shoes" prenda={outfitPrendas.shoes} />

              {loading && (
                <div className="absolute inset-0 rounded-3xl bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
                  <RefreshCw className="w-7 h-7 animate-spin" style={{ color: PALETA.ciruela }} />
                </div>
              )}
            </div>
          </div>

          {/* Resumen del look actual */}
          <div className="p-3 border-t border-[#f6ccfa]">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-semibold text-gray-900">
                Look actual
              </p>
              <span className="text-sm text-gray-600">
                {cantidadPrendas} prendas
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {resumenCategorias.map((categoria) => {
                const prenda = outfitPrendas[categoria]

                return (
                  <div
                    key={categoria}
                    className="flex items-center gap-2 rounded-xl border px-2 py-1.5"
                    style={{ borderColor: `${PALETA.ciruela}18`, backgroundColor: '#ffffff' }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center"
                      style={{ backgroundColor: '#f6ccfa' }}
                    >
                      {prenda?.imagen_url ? (
                        <PrendaRecortada
                          src={prenda.imagen_url}
                          alt={prenda.nombre}
                          className="w-full h-full object-contain p-0.5"
                        />
                      ) : (
                        <span className="text-xs font-semibold text-gray-400">
                          —
                        </span>
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                        {CATEGORIA_OUTFIT_LABEL[categoria]}
                      </p>
                      <p className="text-sm font-semibold truncate text-gray-900">
                        {prenda?.nombre || 'Sin prenda'}
                      </p>
                    </div>

                    {prenda && (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => onRotarPrenda?.(categoria)}
                          disabled={Boolean(rotandoCategoria) || loading}
                          className="w-6 h-6 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
                          style={{ backgroundColor: '#f6ccfa', color: '#9f8aef' }}
                          title={`Cambiar ${CATEGORIA_OUTFIT_LABEL[categoria]}`}
                        >
                          <RefreshCw className={`w-3 h-3 ${rotandoCategoria === categoria ? 'animate-spin' : ''}`} />
                        </button>
                        <button
                          type="button"
                          onClick={() => onVerDetalle?.(prenda.id)}
                          className="w-6 h-6 rounded-full flex items-center justify-center transition-colors"
                          style={{ backgroundColor: '#f6ccfa', color: '#9f8aef' }}
                          title="Ver detalle / Editar prenda"
                          aria-label={`Ver detalle o editar ${prenda.nombre}`}
                        >
                          <Pencil className="w-3 h-3" />
                        </button>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>

            {error && <p className="mt-2 text-sm font-medium text-red-500">{error}</p>}
          </div>
        </section>

        {/* ── Columna derecha: inferiores y calzado ── */}
        <aside className="order-3 p-3">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-[#79d063]" />
            <p className="text-sm font-semibold text-gray-900">
              Repisa · abajo
            </p>
          </div>

          <div className="space-y-3">
            <PrendaShelf
              titulo="Inferior"
              prendas={agrupadas.bottom}
              activas={outfitPrendas}
              onSeleccionar={seleccionar}
              onVerDetalle={onVerDetalle}
            />
            <PrendaShelf
              titulo="Calzado"
              prendas={agrupadas.shoes}
              activas={outfitPrendas}
              onSeleccionar={seleccionar}
              onVerDetalle={onVerDetalle}
            />
          </div>
        </aside>
      </div>

      {/* ── Prendas sin categoría reconocida ── */}
      {agrupadas.sinCategoria.length > 0 && (
        <div className="px-3 pb-4 lg:px-4">
          <div className="rounded-xl border border-[#f6ccfa] bg-white p-3">
            <p className="mb-2 text-sm text-gray-600">
              Estas prendas no tienen una categoría reconocida. Abre su detalle para asignarla.
            </p>
            <PrendaShelf
              titulo="Sin categorizar"
              prendas={agrupadas.sinCategoria}
              activas={outfitPrendas}
              onSeleccionar={seleccionar}
              onVerDetalle={onVerDetalle}
              gridClass="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5"
              permitirSeleccion={false}
            />
          </div>
        </div>
      )}
    </div>
  )
}

export default OutfitDelDia
