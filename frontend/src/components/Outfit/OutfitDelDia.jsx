import React, { useMemo, useState } from 'react'
import { Check, Pencil, RefreshCw, Sparkles } from 'lucide-react'
import PrendaRecortada from '../PrendaRecortada'
import CabelloMinimalista from './CabelloMinimalista'
import { COLORES_CABELLO, ESTILOS_CABELLO, saveAvatar } from '../../utils/avatar'
import { CATEGORIA_OUTFIT_LABEL } from '../../utils/outfit'

const CATEGORIAS_PRENDA = {
  top: ['top', 'superior', 'camisa', 'camiseta', 'polera', 'blusa', 'sueter', 'chompa', 'sweater', 'shirt'],
  bottom: ['bottom', 'inferior', 'pantalon', 'pantalones', 'jeans', 'short', 'shorts', 'falda', 'jogger'],
  shoes: ['shoes', 'calzado', 'zapato', 'zapatos', 'zapatilla', 'zapatillas', 'sandalia', 'sandalias', 'bota', 'botas', 'tenis'],
  outerwear: ['outerwear', 'abrigo', 'chaqueta', 'chaquetas', 'exterior', 'coat', 'jacket', 'chamarra', 'parka', 'cortavientos']
}

const FILTROS = [
  { id: 'todas', label: 'Todas' },
  { id: 'top', label: 'Superior' },
  { id: 'bottom', label: 'Inferior' },
  { id: 'outerwear', label: 'Abrigo' },
  { id: 'shoes', label: 'Calzado' }
]

const POSICIONES = {
  hair: { top: '0%', left: '50%', width: '34%', height: '24%', transform: 'translateX(-50%)', zIndex: 1 },
  top: { top: '16%', left: '50%', width: '64%', height: '30%', transform: 'translateX(-50%)', zIndex: 3 },
  outerwear: { top: '22%', left: '74%', width: '52%', height: '42%', transform: 'translateX(-50%) rotate(5deg)', zIndex: 5 },
  bottom: { top: '43%', left: '50%', width: '58%', height: '38%', transform: 'translateX(-50%)', zIndex: 2 },
  shoes: { top: '78%', left: '50%', width: '46%', height: '17%', transform: 'translateX(-50%)', zIndex: 6 }
}

const normalizar = (valor) =>
  String(valor || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[_-]+/g, ' ')
    .trim()

const categoriaDePrenda = (prenda) => {
  const tipo = normalizar(prenda?.tipo)
  const categoria = normalizar(prenda?.categoria)

  // La categoría es más específica que el tipo (p. ej. tipo "Superior" + categoría "Abrigo").
  for (const [clave, alias] of Object.entries(CATEGORIAS_PRENDA)) {
    if (categoria && alias.includes(categoria)) return clave
  }
  for (const [clave, alias] of Object.entries(CATEGORIAS_PRENDA)) {
    if (tipo && alias.includes(tipo)) return clave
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
        <div className="w-full h-full rounded-2xl border border-dashed border-[#9f8aef]/30 bg-white/50 flex items-center justify-center">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#9f8aef]/70">
            {CATEGORIA_OUTFIT_LABEL[categoria]}
          </span>
        </div>
      )}
    </div>
  )
}

const OutfitDelDia = ({
  outfit,
  prendas = [],
  loading = false,
  error = null,
  rotandoCategoria = null,
  modo = 'completo',
  abrigoActivo = true,
  avatarConfig = {},
  onModoChange,
  onAbrigoToggle,
  onGenerarOtra,
  onRotarPrenda,
  onSeleccionarPrenda,
  onEditarAvatar,
  onAvatarChange
}) => {
  const [filtroActivo, setFiltroActivo] = useState('todas')
  const [mostrarCabello, setMostrarCabello] = useState(true)
  const [hairMenuOpen, setHairMenuOpen] = useState(false)

  const outfitPrendas = outfit?.outfit_del_dia || {}
  const mostrarAbrigo = modo === 'completo' && abrigoActivo

  const prendasFiltradas = useMemo(() => {
    return prendas.filter((prenda) => {
      const categoria = categoriaDePrenda(prenda)
      if (!categoria) return false
      return filtroActivo === 'todas' || categoria === filtroActivo
    })
  }, [prendas, filtroActivo])

  if (!outfit) return null

  const actualizarCabello = (campo, valor) => {
    const nuevo = saveAvatar({ ...avatarConfig, [campo]: valor })
    onAvatarChange?.(nuevo)
  }

  const cantidadPrendas = mostrarAbrigo ? 4 : 3

  return (
    <div className="w-full bg-white rounded-3xl shadow-sm border border-[#f6ccfa] overflow-hidden">
      {/* ── Encabezado: estructura del outfit ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pt-5 pb-4 border-b border-gray-100">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Outfit del día</p>
          <p className="text-lg font-bold text-gray-900">Collage de estilismo</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 rounded-full bg-[#f3f0ff] p-1">
            <button
              type="button"
              onClick={() => onModoChange?.('ligero')}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                modo === 'ligero'
                  ? 'bg-white text-[#7c66d6] shadow-sm'
                  : 'text-gray-500 hover:text-[#7c66d6]'
              }`}
            >
              Look ligero · 3
            </button>
            <button
              type="button"
              onClick={() => onModoChange?.('completo')}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition-colors ${
                modo === 'completo'
                  ? 'bg-white text-[#7c66d6] shadow-sm'
                  : 'text-gray-500 hover:text-[#7c66d6]'
              }`}
            >
              Look completo · 4
            </button>
          </div>

          <button
            type="button"
            onClick={onAbrigoToggle}
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
              mostrarAbrigo
                ? 'border-[#9f8aef] bg-[#9f8aef]/10 text-[#7c66d6]'
                : 'border-gray-200 text-gray-500 hover:border-[#9f8aef]/50'
            }`}
          >
            <span className={`relative h-4 w-7 rounded-full transition-colors ${mostrarAbrigo ? 'bg-[#9f8aef]' : 'bg-gray-300'}`}>
              <span className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${mostrarAbrigo ? 'left-3.5' : 'left-0.5'}`} />
            </span>
            Abrigo
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]">
        {/* ── Collage flat-lay centrado ── */}
        <div className="relative bg-gradient-to-b from-[#fafafa] via-white to-[#f3f0ff] p-5 min-h-[520px] flex items-center justify-center border-b lg:border-b-0 lg:border-r border-[#f6ccfa]/60">
          <div className="absolute top-4 left-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 border border-[#f6ccfa] px-3 py-1 text-[11px] font-bold text-[#7c66d6]">
              <Sparkles className="w-3.5 h-3.5" /> {cantidadPrendas} prendas
            </span>
          </div>

          <div className="absolute top-4 right-4 z-20">
            <button
              type="button"
              onClick={() => setHairMenuOpen((prev) => !prev)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#9f8aef]/40 bg-white/90 px-3 py-1.5 text-[11px] font-bold text-[#7c66d6] shadow-sm hover:bg-[#9f8aef]/10 transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" /> Cabello
            </button>

            {hairMenuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setHairMenuOpen(false)} />
                <div className="absolute right-0 top-10 z-20 w-60 rounded-2xl border border-gray-100 bg-white p-3 shadow-xl">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">Peinado</p>
                    <button
                      type="button"
                      onClick={() => setMostrarCabello((prev) => !prev)}
                      className="text-[11px] font-bold text-[#7c66d6] hover:underline"
                    >
                      {mostrarCabello ? 'Ocultar' : 'Mostrar'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-1.5 mb-3">
                    {ESTILOS_CABELLO.map((opcion) => (
                      <button
                        key={opcion.id}
                        type="button"
                        onClick={() => actualizarCabello('cabello', opcion.id)}
                        className={`rounded-xl border px-2 py-1.5 text-[11px] font-semibold text-left transition-colors ${
                          avatarConfig.cabello === opcion.id
                            ? 'border-[#9f8aef] bg-[#9f8aef]/10 text-[#7c66d6]'
                            : 'border-gray-200 text-gray-500 hover:border-[#9f8aef]/50'
                        }`}
                      >
                        {opcion.label}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    {COLORES_CABELLO.map((opcion) => (
                      <button
                        key={opcion.id}
                        type="button"
                        title={opcion.label}
                        onClick={() => actualizarCabello('colorCabello', opcion.id)}
                        className={`h-6 w-6 rounded-full border-2 transition-transform hover:scale-110 ${
                          avatarConfig.colorCabello === opcion.id ? 'border-[#9f8aef]' : 'border-white'
                        }`}
                        style={{ backgroundColor: opcion.hex }}
                      />
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => { setHairMenuOpen(false); onEditarAvatar?.() }}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#f3f0ff] px-3 py-2 text-[11px] font-bold text-[#7c66d6] hover:bg-[#e9e3ff] transition-colors"
                  >
                    <Pencil className="w-3.5 h-3.5" /> Editar avatar completo
                  </button>
                </div>
              </>
            )}
          </div>

          <div className="relative w-full max-w-[340px] aspect-[3/4]">
            {mostrarCabello && (
              <div className="absolute pointer-events-none" style={POSICIONES.hair}>
                <CabelloMinimalista config={avatarConfig} className="w-full h-full object-contain" />
              </div>
            )}

            <Capa categoria="top" prenda={outfitPrendas.top} />
            <Capa categoria="bottom" prenda={outfitPrendas.bottom} />
            <Capa categoria="outerwear" prenda={outfitPrendas.outerwear} visible={mostrarAbrigo} />
            <Capa categoria="shoes" prenda={outfitPrendas.shoes} />

            {loading && (
              <div className="absolute inset-0 rounded-3xl bg-white/60 backdrop-blur-[1px] flex items-center justify-center">
                <RefreshCw className="w-7 h-7 text-[#9f8aef] animate-spin" />
              </div>
            )}
          </div>
        </div>

        {/* ── Detalle y acciones ── */}
        <div className="p-6 flex flex-col gap-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f6ccfa]/50 px-3 py-1 text-xs font-bold text-[#7c66d6]">
                {outfit.clima?.temperatura}°C · {outfit.clima?.ciudad}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#f3f0ff] px-3 py-1 text-xs font-bold text-[#7c66d6]">
                {cantidadPrendas} prendas
              </span>
            </div>
            <p className="mt-2 text-sm font-medium text-gray-700">{outfit.mensaje}</p>
          </div>

          <div className="rounded-2xl bg-[#fafafa] border border-gray-100 p-4">
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-2">Consejo térmico</p>
            <p className="text-sm text-gray-600">{outfit.consejo}</p>
            <p className="mt-1 text-xs text-gray-400 capitalize">
              {outfit.clima?.descripcion} · {String(outfit.clima?.clasificacion || '').replace('_', ' ')}
            </p>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400 mb-3">Prendas sugeridas</p>
            <div className="space-y-2.5">
              {Object.entries(outfitPrendas)
                .filter(([categoria]) => categoria !== 'outerwear' || mostrarAbrigo)
                .map(([categoria, prenda]) => (
                  <div key={categoria} className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white p-2.5">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0 flex items-center justify-center">
                      {prenda.imagen_url
                        ? <PrendaRecortada src={prenda.imagen_url} alt={prenda.nombre} className="w-full h-full object-contain p-1" />
                        : <div className="w-7 h-7 bg-[#9f8aef]/20 rounded-lg" />
                      }
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-gray-800 truncate">{prenda.nombre}</p>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                        {CATEGORIA_OUTFIT_LABEL[categoria] || categoria}
                        {prenda.temporada ? ` · ${prenda.temporada}` : ''}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRotarPrenda?.(categoria)}
                      disabled={Boolean(rotandoCategoria) || loading}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-[#9f8aef]/40 px-3 py-2 text-[11px] font-bold text-[#7c66d6] hover:bg-[#9f8aef]/10 transition-colors disabled:opacity-50"
                      title={`Cambiar ${CATEGORIA_OUTFIT_LABEL[categoria] || categoria}`}
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${rotandoCategoria === categoria ? 'animate-spin' : ''}`} />
                      Cambiar
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {error && <p className="text-xs font-medium text-red-500">{error}</p>}

          <button
            type="button"
            onClick={onGenerarOtra}
            disabled={loading}
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#9f8aef] px-5 py-3 text-sm font-bold text-white hover:bg-[#8a74e0] transition-colors disabled:opacity-60"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Generando combinación...' : 'Generar otra combinación'}
          </button>
        </div>
      </div>

      {/* ── Carrusel horizontal de prendas ── */}
      <div className="border-t border-gray-100 px-5 py-4">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <p className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
            Ajusta tu look · tu clóset
          </p>
          <div className="flex flex-wrap gap-1.5">
            {FILTROS.map((filtro) => (
              <button
                key={filtro.id}
                type="button"
                onClick={() => setFiltroActivo(filtro.id)}
                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors ${
                  filtroActivo === filtro.id
                    ? 'bg-[#9f8aef] text-white'
                    : 'bg-gray-100 text-gray-500 hover:bg-[#f6ccfa]/60'
                }`}
              >
                {filtro.label}
              </button>
            ))}
          </div>
        </div>

        {prendasFiltradas.length === 0 ? (
          <p className="text-xs text-gray-400 py-4 text-center">
            No tienes prendas en esta categoría. Sube algunas a tu clóset para personalizar tu look.
          </p>
        ) : (
          <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory">
            {prendasFiltradas.map((prenda) => {
              const categoria = categoriaDePrenda(prenda)
              const activa = outfitPrendas[categoria]?.id === prenda.id

              return (
                <button
                  key={prenda.id}
                  type="button"
                  onClick={() => onSeleccionarPrenda?.(categoria, prenda)}
                  className={`snap-start flex-shrink-0 w-[92px] rounded-2xl border p-1.5 text-left transition-all ${
                    activa
                      ? 'border-[#9f8aef] bg-[#f3f0ff] shadow-sm'
                      : 'border-gray-100 bg-white hover:border-[#9f8aef]/50 hover:shadow-sm'
                  }`}
                >
                  <div className="relative h-24 w-full rounded-xl bg-gray-50 overflow-hidden flex items-center justify-center">
                    {prenda.imagen_url
                      ? <PrendaRecortada src={prenda.imagen_url} alt={prenda.nombre} className="w-full h-full object-contain p-1" />
                      : <span className="text-2xl">👕</span>
                    }
                    {activa && (
                      <span className="absolute top-1 right-1 w-5 h-5 rounded-full bg-[#9f8aef] text-white flex items-center justify-center shadow">
                        <Check className="w-3 h-3" />
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 px-0.5 text-[11px] font-bold text-gray-800 truncate">{prenda.nombre}</p>
                  <p className="px-0.5 text-[9px] font-bold uppercase tracking-wider text-gray-400">
                    {CATEGORIA_OUTFIT_LABEL[categoria]}
                  </p>
                </button>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}

export default OutfitDelDia
