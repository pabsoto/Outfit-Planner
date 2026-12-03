import React from 'react'
import { getHairHex, getSkinHex } from '../../utils/avatar'

const AvatarModel = ({ config = {}, className = '' }) => {
  const piel = getSkinHex(config.tonoPiel)
  const cabello = getHairHex(config.colorCabello)
  const femenina = config.silueta !== 'masculina'

  const torso = femenina
    ? 'M96 148 C103 139 117 135 130 135 C143 135 157 139 164 148 C167 171 165 194 161 214 C159 224 155 232 154 238 C161 247 164 260 162 278 C152 287 108 287 98 278 C96 260 99 247 106 238 C105 232 101 224 99 214 C95 194 93 171 96 148 Z'
    : 'M91 148 C99 137 116 133 130 133 C144 133 161 137 169 148 C172 172 170 196 166 216 C164 228 160 236 158 242 C164 252 165 264 162 278 C150 286 110 286 98 278 C95 264 96 252 102 242 C100 236 96 228 94 216 C90 196 88 172 91 148 Z'

  const piernaIzq = 'M104 270 C101 306 106 338 110 368 C113 398 111 428 112 452 C112 462 119 467 126 462 C131 455 129 426 132 396 C135 360 141 318 144 272 Z'
  const piernaDer = 'M156 270 C159 306 154 338 150 368 C147 398 149 428 148 452 C148 462 141 467 134 462 C129 455 131 426 128 396 C125 360 119 318 116 272 Z'

  const brazoIzq = 'M99 154 C89 182 83 214 80 250 C79 266 79 282 81 296'
  const brazoDer = 'M161 154 C171 182 177 214 180 250 C181 266 181 282 179 296'

  const renderCabelloTrasero = () => {
    switch (config.cabello) {
      case 'bob':
        return (
          <path
            d="M99 64 C95 34 112 18 130 18 C148 18 165 34 161 64 C165 86 163 106 158 122 C150 130 140 133 130 133 C120 133 110 130 102 122 C97 106 95 86 99 64 Z"
            fill={cabello}
          />
        )
      case 'recogido':
        return (
          <>
            <circle cx="130" cy="24" r="19" fill={cabello} />
            <path
              d="M101 68 C97 40 112 24 130 24 C148 24 163 40 159 68 C157 82 151 92 144 98 C140 87 136 82 130 82 C124 82 120 87 116 98 C109 92 103 82 101 68 Z"
              fill={cabello}
            />
          </>
        )
      case 'corto':
        return (
          <path
            d="M101 68 C98 40 112 24 130 24 C148 24 162 40 159 68 C159 80 156 89 151 95 C146 86 140 82 130 82 C120 82 114 86 109 95 C104 89 101 80 101 68 Z"
            fill={cabello}
          />
        )
      case 'largo-ondulado':
      default:
        return (
          <>
            <path
              d="M98 64 C91 32 111 15 130 15 C149 15 169 32 162 64 C171 100 172 142 166 180 C162 200 154 216 144 226 C142 208 138 192 130 184 C122 192 118 208 116 226 C106 216 98 200 94 180 C88 142 89 100 98 64 Z"
              fill={cabello}
            />
            <path
              d="M96 70 C91 105 93 145 101 176 C97 145 98 105 102 70 Z"
              fill="#000000"
              opacity="0.08"
            />
            <path
              d="M164 70 C169 105 167 145 159 176 C163 145 162 105 158 70 Z"
              fill="#000000"
              opacity="0.08"
            />
          </>
        )
    }
  }

  const renderCabelloDelantero = () => {
    if (config.cabello === 'recogido') {
      return (
        <>
          <path
            d="M103 78 C99 54 112 38 130 38 C148 38 161 54 157 78 C153 61 144 54 130 54 C116 54 107 61 103 78 Z"
            fill={cabello}
          />
          <path d="M104 66 C99 84 100 102 106 118 C103 100 105 82 110 69 Z" fill={cabello} />
          <path d="M156 66 C161 84 160 102 154 118 C157 100 155 82 150 69 Z" fill={cabello} />
        </>
      )
    }

    if (config.cabello === 'corto') {
      return (
        <>
          <path
            d="M104 72 C108 52 118 46 130 46 C142 46 152 52 156 72 C146 62 114 62 104 72 Z"
            fill={cabello}
          />
          <path d="M105 66 C101 80 102 92 106 102 C104 88 106 76 110 68 Z" fill={cabello} />
          <path d="M155 66 C159 80 158 92 154 102 C156 88 154 76 150 68 Z" fill={cabello} />
        </>
      )
    }

    return (
      <>
        <path
          d="M103 78 C99 54 112 38 130 38 C148 38 161 54 157 78 C153 61 144 54 130 54 C116 54 107 61 103 78 Z"
          fill={cabello}
        />
        <path d="M104 66 C99 84 100 102 106 118 C103 100 105 82 110 69 Z" fill={cabello} />
        <path d="M156 66 C161 84 160 102 154 118 C157 100 155 82 150 69 Z" fill={cabello} />
        <path
          d="M104 62 C109 54 118 49 128 48 C117 52 110 58 106 65 Z"
          fill="#000000"
          opacity="0.08"
        />
      </>
    )
  }

  return (
    <svg
      viewBox="0 0 260 520"
      role="img"
      aria-label="Maniquí de moda personalizado"
      className={className}
    >
      <ellipse cx="130" cy="494" rx="58" ry="9" fill="#e5e7eb" opacity="0.8" />

      {renderCabelloTrasero()}

      <path d={piernaIzq} fill={piel} />
      <path d={piernaDer} fill={piel} />
      <ellipse cx="112" cy="466" rx="16" ry="8" transform="rotate(-4 112 466)" fill={piel} />
      <ellipse cx="148" cy="466" rx="16" ry="8" transform="rotate(4 148 466)" fill={piel} />
      <path d="M102 468 Q112 471 122 468" stroke="#00000010" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M138 468 Q148 471 158 468" stroke="#00000010" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      <path d={brazoIzq} stroke={piel} strokeWidth="12.5" strokeLinecap="round" fill="none" />
      <path d={brazoDer} stroke={piel} strokeWidth="12.5" strokeLinecap="round" fill="none" />
      <ellipse cx="81" cy="301" rx="6.5" ry="8" fill={piel} />
      <ellipse cx="179" cy="301" rx="6.5" ry="8" fill={piel} />
      <path d="M87 176 C84 202 82 228 83 252" stroke="#00000008" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M173 176 C176 202 178 228 177 252" stroke="#00000008" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      <path d={torso} fill={piel} />
      <path d="M104 236 C116 244 144 244 156 236" stroke="#0000000d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M126 256 C128 264 132 264 134 256" stroke="#0000000a" strokeWidth="1.4" fill="none" strokeLinecap="round" />

      <path
        d="M120 106 C120 120 118 132 113 140 C122 146 138 146 147 140 C142 132 140 120 140 106 Z"
        fill={piel}
      />
      <path d="M116 138 C123 143 137 143 144 138" stroke="#00000010" strokeWidth="1.6" fill="none" strokeLinecap="round" />

      <ellipse cx="102" cy="84" rx="5.5" ry="7" fill={piel} />
      <ellipse cx="158" cy="84" rx="5.5" ry="7" fill={piel} />
      <path
        d="M104 82 C104 60 114 45 130 45 C146 45 156 60 156 82 C156 101 146 113 130 113 C114 113 104 101 104 82 Z"
        fill={piel}
      />
      <path
        d="M104 82 C104 100 112 110 125 113 C115 107 109 97 108 82 Z"
        fill="#000000"
        opacity="0.045"
      />
      <ellipse cx="130" cy="106" rx="9" ry="3" fill="#000000" opacity="0.04" />

      {renderCabelloDelantero()}
    </svg>
  )
}

export default AvatarModel
