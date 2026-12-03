import React from 'react'
import { getHairHex, getSkinHex } from '../../utils/avatar'

const AvatarModel = ({ config = {}, className = '' }) => {
  const piel = getSkinHex(config.tonoPiel)
  const cabello = getHairHex(config.colorCabello)
  const femenina = config.silueta !== 'masculina'

  const torso = femenina
    ? 'M130 126 C143 126 156 133 164 147 C166 157 163 169 161 181 C159 193 155 204 152 215 C150 224 152 232 155 240 C158 250 160 260 158 270 C157 277 153 282 148 284 L112 284 C107 282 103 277 102 270 C100 260 102 250 105 240 C108 232 110 224 108 215 C105 204 101 193 99 181 C97 169 94 157 96 147 C104 133 117 126 130 126 Z'
    : 'M130 126 C147 126 162 134 170 149 C170 162 167 176 165 190 C163 204 158 216 157 229 C156 242 159 256 160 270 C160 277 156 282 150 284 L110 284 C104 282 100 277 100 270 C101 256 104 242 103 229 C102 216 97 204 95 190 C93 176 90 162 90 149 C98 134 113 126 130 126 Z'

  const piernaIzq = femenina
    ? 'M112 280 C106 302 108 326 111 348 C113 368 114 388 114 406 C114 426 113 444 113 456 C113 463 119 467 125 463 C128 457 127 440 129 422 C131 400 134 376 139 354 C143 332 145 306 147 282 Z'
    : 'M113 280 C107 304 109 328 112 350 C114 372 115 394 115 414 C115 434 114 450 114 460 C114 466 120 469 126 465 C129 458 128 442 130 424 C132 400 135 376 140 354 C144 332 146 306 149 282 Z'

  const piernaDer = femenina
    ? 'M148 280 C154 302 152 326 149 348 C147 368 146 388 146 406 C146 426 147 444 147 456 C147 463 141 467 135 463 C132 457 133 440 131 422 C129 400 126 376 121 354 C117 332 115 306 113 282 Z'
    : 'M147 280 C153 304 151 328 148 350 C146 372 145 394 145 414 C145 434 146 450 146 460 C146 466 140 469 134 465 C131 458 132 442 130 424 C128 400 125 376 120 354 C116 332 114 306 111 282 Z'

  const brazoIzq = femenina
    ? 'M100 148 C92 172 86 200 83 228 C81 250 81 272 83 288 C84 295 90 298 94 293 C96 288 95 277 96 265 C97 241 102 215 108 191 C111 177 112 161 110 150 Z'
    : 'M99 148 C90 174 84 204 81 232 C79 254 79 274 81 290 C82 297 89 300 93 295 C96 290 95 278 96 265 C97 241 103 214 109 191 C112 177 113 162 111 150 Z'

  const brazoDer = femenina
    ? 'M160 148 C168 172 174 200 177 228 C179 250 179 272 177 288 C176 295 170 298 166 293 C164 288 165 277 164 265 C163 241 158 215 152 191 C149 177 148 161 150 150 Z'
    : 'M161 148 C170 174 176 204 179 232 C181 254 181 274 179 290 C178 297 171 300 167 295 C164 290 165 278 164 265 C163 241 157 214 151 191 C148 177 147 162 149 150 Z'

  const renderCabelloTrasero = () => {
    switch (config.cabello) {
      case 'bob':
        return (
          <path
            d="M104 70 C100 40 114 28 130 28 C146 28 160 40 156 70 C159 96 158 116 152 132 C144 138 136 138 130 130 C124 138 116 138 108 132 C102 116 101 96 104 70 Z"
            fill={cabello}
          />
        )
      case 'recogido':
        return (
          <>
            <circle cx="130" cy="24" r="18" fill={cabello} />
            <path
              d="M105 74 C102 46 114 32 130 32 C146 32 158 46 155 74 C152 88 146 98 140 102 C136 90 132 84 130 84 C128 84 124 90 120 102 C114 98 108 88 105 74 Z"
              fill={cabello}
            />
          </>
        )
      case 'corto':
        return (
          <path
            d="M104 72 C102 46 114 34 130 34 C146 34 158 46 156 72 C154 84 150 92 145 97 C141 88 136 84 130 84 C124 84 119 88 115 97 C110 92 106 84 104 72 Z"
            fill={cabello}
          />
        )
      case 'largo-ondulado':
      default:
        return (
          <>
            <path
              d="M104 72 C98 42 112 26 130 26 C148 26 162 42 156 72 C162 98 164 128 162 156 C161 178 156 198 147 212 C144 194 141 176 137 160 C135 176 133 194 131 210 C129 194 127 176 123 160 C119 176 116 194 113 212 C104 198 99 178 98 156 C96 128 98 98 104 72 Z"
              fill={cabello}
            />
            <path
              d="M101 74 C98 106 100 140 107 168 C103 138 104 104 108 76 Z"
              fill="#000000"
              opacity="0.08"
            />
            <path
              d="M159 74 C162 106 160 140 153 168 C157 138 156 104 152 76 Z"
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
            d="M105 72 C108 50 118 40 130 40 C142 40 152 50 155 72 C149 57 141 51 130 51 C119 51 111 57 105 72 Z"
            fill={cabello}
          />
          <path d="M106 68 C102 88 103 108 109 124 C106 106 108 86 112 70 Z" fill={cabello} />
          <path d="M154 68 C158 88 157 108 151 124 C154 106 152 86 148 70 Z" fill={cabello} />
        </>
      )
    }

    return (
      <>
        <path
          d="M106 72 C108 48 118 38 130 38 C142 38 152 48 154 72 C149 54 141 47 130 47 C119 47 111 54 106 72 Z"
          fill={cabello}
        />
        <path d="M107 68 C103 90 104 112 110 130 C106 110 108 88 112 70 Z" fill={cabello} />
        <path d="M153 68 C157 90 156 112 150 130 C154 110 152 88 148 70 Z" fill={cabello} />
        <path
          d="M108 58 C114 50 121 46 130 46 C120 48 113 53 109 60 Z"
          fill="#ffffff"
          opacity="0.12"
        />
      </>
    )
  }

  return (
    <svg
      viewBox="0 0 260 520"
      role="img"
      aria-label="Maniquí de estilismo profesional"
      className={className}
    >
      <ellipse cx="130" cy="494" rx="58" ry="9" fill="#e5e7eb" opacity="0.75" />

      {renderCabelloTrasero()}

      <path d={piernaIzq} fill={piel} />
      <path d={piernaDer} fill={piel} />
      <ellipse cx="119" cy="466" rx="13" ry="6" transform="rotate(-3 119 466)" fill={piel} />
      <ellipse cx="141" cy="466" rx="13" ry="6" transform="rotate(3 141 466)" fill={piel} />

      <path d={brazoIzq} fill={piel} />
      <path d={brazoDer} fill={piel} />
      <ellipse cx="88" cy="294" rx="6" ry="9" fill={piel} />
      <ellipse cx="172" cy="294" rx="6" ry="9" fill={piel} />

      <path d={torso} fill={piel} />
      <path
        d={femenina
          ? 'M110 214 C118 222 142 222 150 214'
          : 'M112 214 C120 220 140 220 148 214'}
        stroke="#000000"
        strokeOpacity="0.06"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />

      <path
        d="M120 96 C120 108 119 118 116 127 C124 133 136 133 144 127 C141 118 140 108 140 96 Z"
        fill={piel}
      />
      <path
        d="M118 128 C125 132 135 132 142 128"
        stroke="#000000"
        strokeOpacity="0.08"
        strokeWidth="1.6"
        fill="none"
        strokeLinecap="round"
      />

      <path
        d="M106 74 C106 52 116 40 130 40 C144 40 154 52 154 74 C154 92 146 104 130 107 C114 104 106 92 106 74 Z"
        fill={piel}
      />
      <path
        d="M106 74 C106 88 110 98 118 104 C111 97 108 86 109 72 Z"
        fill="#000000"
        opacity="0.04"
      />

      {renderCabelloDelantero()}
    </svg>
  )
}

export default AvatarModel
