export const AVATAR_EVENT = 'avatarChange'

export const SILUETAS = [
  { id: 'femenina', label: 'Femenina' },
  { id: 'masculina', label: 'Masculina' },
]

export const ESTILOS_CABELLO = [
  { id: 'largo-ondulado', label: 'Largo ondulado' },
  { id: 'bob', label: 'Corte bob' },
  { id: 'recogido', label: 'Recogido' },
  { id: 'corto', label: 'Corto' },
]

export const COLORES_CABELLO = [
  { id: 'castaño', label: 'Castaño', hex: '#5b3a29' },
  { id: 'negro', label: 'Negro', hex: '#1f1a17' },
  { id: 'rubio', label: 'Rubio', hex: '#d8b56a' },
  { id: 'cobrizo', label: 'Cobrizo', hex: '#a34b2a' },
]

export const TONOS_PIEL = [
  { id: 'neutro', label: 'Neutro', hex: '#e8c7b0' },
  { id: 'clara', label: 'Clara', hex: '#f3d3bd' },
  { id: 'media', label: 'Media', hex: '#d9a273' },
  { id: 'trigueña', label: 'Trigueña', hex: '#b87b4f' },
  { id: 'oscura', label: 'Oscura', hex: '#7a4b2a' },
]

export const AVATAR_POR_DEFECTO = {
  silueta: 'femenina',
  cabello: 'largo-ondulado',
  colorCabello: 'castaño',
  tonoPiel: 'neutro',
}

const obtenerUsuarioId = () => {
  try {
    const usuario = JSON.parse(localStorage.getItem('usuario') || '{}')
    if (usuario?.id) return usuario.id
  } catch {
    // localStorage corrupto
  }

  try {
    const token = localStorage.getItem('token')
    if (token) {
      const payload = JSON.parse(atob(token.split('.')[1]))
      return payload.id ?? payload.sub ?? payload.user_id ?? null
    }
  } catch {
    // token inválido
  }

  return null
}

export const getAvatarStorageKey = () => {
  const id = obtenerUsuarioId()
  return `pinwand_avatar_${id || 'guest'}`
}

export const loadAvatar = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(getAvatarStorageKey()) || 'null')
    if (!guardado) return { ...AVATAR_POR_DEFECTO }
    return { ...AVATAR_POR_DEFECTO, ...guardado }
  } catch {
    return { ...AVATAR_POR_DEFECTO }
  }
}

export const saveAvatar = (config) => {
  const normalizado = { ...AVATAR_POR_DEFECTO, ...config }
  try {
    localStorage.setItem(getAvatarStorageKey(), JSON.stringify(normalizado))
  } catch {
    // Sin localStorage: el avatar se mantiene en el estado de la vista
  }
  window.dispatchEvent(new CustomEvent(AVATAR_EVENT, { detail: normalizado }))
  return normalizado
}

export const getHairHex = (id) =>
  COLORES_CABELLO.find((c) => c.id === id)?.hex || COLORES_CABELLO[0].hex

export const getSkinHex = (id) =>
  TONOS_PIEL.find((t) => t.id === id)?.hex || '#e8c7b0'
