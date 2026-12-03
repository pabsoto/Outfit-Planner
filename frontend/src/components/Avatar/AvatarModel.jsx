import React from 'react'
import { getHairHex, getSkinHex } from '../../utils/avatar'

const AvatarModel = ({ config = {}, className = '' }) => {
  const piel = getSkinHex(config.tonoPiel)
  const cabello = getHairHex(config.colorCabello)
  const femenina = config.silueta !== 'masculina'

  const torso = femenina
    ? 'M100 140 C110 128 150 128 160 140 L158 190 C157 215 152 235 150 250 L110 250 C108 235 103 215 102 190 Z'
    : 'M92 140 C102 126 158 126 168 140 L164 190 C163 218 158 238 156 252 L104 252 C102 238 97 218 96 190 Z'

  const cadera = femenina
    ? 'M108 248 C118 242 142 242 152 248 L156 292 C150 302 110 302 104 292 Z'
    : 'M106 250 L154 250 L156 286 C146 294 114 294 104 286 Z'

  const brazoIzq = femenina
    ? 'M102 144 C92 178 86 210 82 242'
    : 'M94 144 C86 180 80 214 76 246'
  const brazoDer = femenina
    ? 'M158 144 C168 178 174 210 178 242'
    : 'M166 144 C174 180 180 214 184 246'

  const piernaIzq = femenina ? 'M116 286 L112 452' : 'M116 286 L114 452'
  const piernaDer = femenina ? 'M144 286 L148 452' : 'M144 286 L146 452'

  const grosorBrazo = femenina ? 13 : 17
  const grosorPierna = femenina ? 18 : 21

  const renderCabelloTrasero = () => {
    switch (config.cabello) {
      case 'bob':
        return (
          <path
            d="M97 58 C92 28 112 14 130 14 C148 14 168 28 163 58 L166 110 C156 124 104 124 94 110 Z"
            fill={cabello}
          />
        )
      case 'recogido':
        return (
          <>
            <circle cx="130" cy="25" r="20" fill={cabello} />
            <path
              d="M100 58 C98 30 112 16 130 16 C148 16 162 30 160 58 C150 50 110 50 100 58 Z"
              fill={cabello}
            />
          </>
        )
      case 'corto':
        return (
          <path
            d="M98 58 C94 30 112 14 130 14 C148 14 166 30 162 58 L160 86 C148 72 112 72 100 86 Z"
            fill={cabello}
          />
        )
      case 'largo-ondulado':
      default:
        return (
          <>
            <path
              d="M97 58 C90 25 110 12 130 12 C150 12 170 25 163 58 L168 150 C162 178 150 196 142 204 L139 172 L121 172 L118 204 C110 196 98 178 92 150 Z"
              fill={cabello}
            />
            <path
              d="M99 52 C96 78 99 106 108 124 C104 96 104 70 108 52 Z"
              fill={cabello}
              opacity="0.85"
            />
            <path
              d="M161 52 C164 78 161 106 152 124 C156 96 156 70 152 52 Z"
              fill={cabello}
              opacity="0.85"
            />
          </>
        )
    }
  }

  return (
    <svg
      viewBox="0 0 260 520"
      role="img"
      aria-label="Avatar de moda personalizado"
      className={className}
    >
      <ellipse cx="130" cy="492" rx="64" ry="10" fill="#e5e7eb" />

      {/* Piernas */}
      <path d={piernaIzq} stroke={piel} strokeWidth={grosorPierna} strokeLinecap="round" fill="none" />
      <path d={piernaDer} stroke={piel} strokeWidth={grosorPierna} strokeLinecap="round" fill="none" />
      <ellipse cx="110" cy="462" rx="17" ry="9" fill={piel} />
      <ellipse cx="150" cy="462" rx="17" ry="9" fill={piel} />

      {/* Brazos */}
      <path d={brazoIzq} stroke={piel} strokeWidth={grosorBrazo} strokeLinecap="round" fill="none" />
      <path d={brazoDer} stroke={piel} strokeWidth={grosorBrazo} strokeLinecap="round" fill="none" />
      <circle cx="82" cy="244" r={grosorBrazo / 2 + 1} fill={piel} />
      <circle cx="178" cy="244" r={grosorBrazo / 2 + 1} fill={piel} />

      {/* Torso y cadera */}
      <path d={torso} fill={piel} />
      <path d={cadera} fill={piel} />

      {/* Detalles sutiles del cuerpo */}
      <path d="M112 144 Q130 152 148 144" stroke="#00000018" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M130 210 L130 226" stroke="#00000012" strokeWidth="2" strokeLinecap="round" />

      {/* Cuello y cabeza */}
      <rect x="119" y="102" width="22" height="26" rx="10" fill={piel} />
      <circle cx="100" cy="82" r="6" fill={piel} />
      <circle cx="160" cy="82" r="6" fill={piel} />
      <ellipse cx="130" cy="78" rx="27" ry="32" fill={piel} />

      {/* Cabello */}
      {renderCabelloTrasero()}

      {/* Flequillo / mechones delanteros */}
      {config.cabello !== 'recogido' && (
        <path
          d={config.cabello === 'bob'
            ? 'M103 52 C110 36 124 30 130 30 C142 30 152 38 157 54 C146 46 114 46 103 52 Z'
            : 'M102 54 C110 34 124 28 130 28 C142 28 154 38 158 56 C148 44 112 44 102 54 Z'}
          fill={cabello}
        />
      )}

      {/* Rostro limpio y minimalista */}
      <ellipse cx="119" cy="80" rx="2.3" ry="3.1" fill="#3f3a36" />
      <ellipse cx="141" cy="80" rx="2.3" ry="3.1" fill="#3f3a36" />
      <path d="M114 72 Q119 69 124 72" stroke="#5b4a3e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M136 72 Q141 69 146 72" stroke="#5b4a3e" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M130 83 Q127 90 132 90" stroke="#00000022" strokeWidth="1.8" fill="none" strokeLinecap="round" />
      <path d="M123 99 Q130 104 137 99" stroke="#b26a5c" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      <ellipse cx="110" cy="91" rx="5" ry="3" fill="#d98b7a" opacity="0.22" />
      <ellipse cx="150" cy="91" rx="5" ry="3" fill="#d98b7a" opacity="0.22" />
    </svg>
  )
}

export default AvatarModel
