import React, { useEffect, useState } from 'react'
import { Check, X, UserRound, Palette } from 'lucide-react'
import AvatarModel from './AvatarModel'
import {
  AVATAR_POR_DEFECTO,
  COLORES_CABELLO,
  ESTILOS_CABELLO,
  SILUETAS,
  TONOS_PIEL,
  loadAvatar,
  saveAvatar,
} from '../../utils/avatar'

const AvatarEditor = ({ open, onClose }) => {
  const [config, setConfig] = useState(AVATAR_POR_DEFECTO)

  useEffect(() => {
    if (open) setConfig(loadAvatar())
  }, [open])

  if (!open) return null

  const actualizar = (campo, valor) => setConfig((prev) => ({ ...prev, [campo]: valor }))

  const guardar = () => {
    saveAvatar(config)
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-[130] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-[#f6ccfa]">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <div>
            <p className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <UserRound className="w-5 h-5 text-[#9f8aef]" /> Editar mi Avatar
            </p>
            <p className="text-xs text-gray-400">
              Personaliza tu maniquí para ver el Outfit del Día sobre tu cuerpo.
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            aria-label="Cerrar editor de avatar"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="grid md:grid-cols-[280px_1fr] gap-6 p-6">
          <div className="rounded-3xl bg-gradient-to-b from-[#fafafa] to-[#f3f0ff] border border-gray-100 flex items-center justify-center p-4 min-h-[420px]">
            <AvatarModel config={config} className="h-[400px] w-auto drop-shadow-sm" />
          </div>

          <div className="space-y-6">
            <section>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                1. Silueta
              </p>
              <div className="grid grid-cols-2 gap-3">
                {SILUETAS.map((opcion) => (
                  <button
                    key={opcion.id}
                    type="button"
                    onClick={() => actualizar('silueta', opcion.id)}
                    className={`rounded-2xl border px-4 py-3 text-sm font-bold transition-all ${
                      config.silueta === opcion.id
                        ? 'border-[#9f8aef] bg-[#9f8aef]/10 text-[#7c66d6]'
                        : 'border-gray-200 text-gray-500 hover:border-[#9f8aef]/50'
                    }`}
                  >
                    {opcion.label}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                2. Estilo de cabello
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ESTILOS_CABELLO.map((opcion) => (
                  <button
                    key={opcion.id}
                    type="button"
                    onClick={() => actualizar('cabello', opcion.id)}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold text-left transition-all ${
                      config.cabello === opcion.id
                        ? 'border-[#9f8aef] bg-[#9f8aef]/10 text-[#7c66d6]'
                        : 'border-gray-200 text-gray-500 hover:border-[#9f8aef]/50'
                    }`}
                  >
                    {opcion.label}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                3. Color de cabello
              </p>
              <div className="flex flex-wrap gap-3">
                {COLORES_CABELLO.map((opcion) => (
                  <button
                    key={opcion.id}
                    type="button"
                    onClick={() => actualizar('colorCabello', opcion.id)}
                    title={opcion.label}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                      config.colorCabello === opcion.id
                        ? 'border-[#9f8aef] bg-[#9f8aef]/10 text-gray-800'
                        : 'border-gray-200 text-gray-500 hover:border-[#9f8aef]/50'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/10"
                      style={{ backgroundColor: opcion.hex }}
                    />
                    {opcion.label}
                  </button>
                ))}
              </div>
            </section>

            <section>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <Palette className="w-3.5 h-3.5" /> 4. Tono de piel
              </p>
              <div className="flex flex-wrap gap-3">
                {TONOS_PIEL.map((opcion) => (
                  <button
                    key={opcion.id}
                    type="button"
                    onClick={() => actualizar('tonoPiel', opcion.id)}
                    title={opcion.label}
                    className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                      config.tonoPiel === opcion.id
                        ? 'border-[#9f8aef] bg-[#9f8aef]/10 text-gray-800'
                        : 'border-gray-200 text-gray-500 hover:border-[#9f8aef]/50'
                    }`}
                  >
                    <span
                      className="w-4 h-4 rounded-full border border-black/10"
                      style={{ backgroundColor: opcion.hex }}
                    />
                    {opcion.label}
                  </button>
                ))}
              </div>
            </section>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold text-sm hover:bg-gray-200 transition-colors"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={guardar}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9f8aef] text-white font-bold text-sm hover:bg-[#8a74e0] transition-colors shadow-sm"
              >
                <Check className="w-4 h-4" /> Guardar avatar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AvatarEditor
