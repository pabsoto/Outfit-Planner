import React from 'react'

const RELLENO = '#f6ccfa'
const SOMBRA = '#c2e1f9'
const CONTORNO = '#9f8aef'
const SALVIA = '#fafbad'

const ManiquiBoutique = ({ className = '' }) => {
  const torso =
    'M130 126 C143 126 156 133 164 147 C166 157 163 169 161 181 C159 193 155 204 152 215 C150 224 152 232 155 240 C158 250 160 260 158 270 C157 277 153 282 148 284 L112 284 C107 282 103 277 102 270 C100 260 102 250 105 240 C108 232 110 224 108 215 C105 204 101 193 99 181 C97 169 94 157 96 147 C104 133 117 126 130 126 Z'

  const piernaIzq =
    'M112 280 C106 302 108 326 111 348 C113 368 114 388 114 406 C114 426 113 444 113 456 C113 463 119 467 125 463 C128 457 127 440 129 422 C131 400 134 376 139 354 C143 332 145 306 147 282 Z'

  const piernaDer =
    'M148 280 C154 302 152 326 149 348 C147 368 146 388 146 406 C146 426 147 444 147 456 C147 463 141 467 135 463 C132 457 133 440 131 422 C129 400 126 376 121 354 C117 332 115 306 113 282 Z'

  const brazoIzq =
    'M100 148 C92 172 86 200 83 228 C81 250 81 272 83 288 C84 295 90 298 94 293 C96 288 95 277 96 265 C97 241 102 215 108 191 C111 177 112 161 110 150 Z'

  const brazoDer =
    'M160 148 C168 172 174 200 177 228 C179 250 179 272 177 288 C176 295 170 298 166 293 C164 288 165 277 164 265 C163 241 158 215 152 191 C149 177 148 161 150 150 Z'

  return (
    <svg
      viewBox="0 0 260 500"
      role="img"
      aria-label="Maniquí de boutique sin rostro"
      className={className}
    >
      {/* Sombra suave en la base */}
      <ellipse cx="130" cy="487" rx="72" ry="14" fill={CONTORNO} opacity="0.12" />
      <ellipse cx="130" cy="484" rx="62" ry="12" fill={SALVIA} opacity="0.4" />
      <ellipse cx="130" cy="479" rx="46" ry="9" fill={SALVIA} opacity="0.6" />
      <ellipse cx="130" cy="476" rx="28" ry="5" fill="#ffffff" opacity="0.4" />

      {/* Cuerpo del maniquí con contorno definido */}
      <g
        stroke={CONTORNO}
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d={piernaIzq} fill={RELLENO} />
        <path d={piernaDer} fill={RELLENO} />
        <ellipse cx="119" cy="466" rx="13" ry="6" transform="rotate(-3 119 466)" fill={RELLENO} />
        <ellipse cx="141" cy="466" rx="13" ry="6" transform="rotate(3 141 466)" fill={RELLENO} />

        <path d={brazoIzq} fill={RELLENO} />
        <path d={brazoDer} fill={RELLENO} />
        <ellipse cx="88" cy="294" rx="6" ry="9" fill={RELLENO} />
        <ellipse cx="172" cy="294" rx="6" ry="9" fill={RELLENO} />

        <path d={torso} fill={RELLENO} />

        <path
          d="M120 96 C120 108 119 118 116 127 C124 133 136 133 144 127 C141 118 140 108 140 96 Z"
          fill={RELLENO}
        />

        <path
          d="M106 74 C106 52 116 40 130 40 C144 40 154 52 154 74 C154 92 146 104 130 107 C114 104 106 92 106 74 Z"
          fill={RELLENO}
        />
      </g>

      {/* Sombras y brillos internos, sin contorno */}
      <path
        d="M148 280 C154 302 152 326 149 348 C147 368 146 388 146 406 C146 426 147 444 147 456 C147 463 141 467 135 463 C138 452 139 430 140 408 C141 384 143 352 145 322 C146 306 146 292 146 282 Z"
        fill={SOMBRA}
        opacity="0.6"
      />
      <path
        d="M112 130 C104 150 102 180 108 214 C111 232 108 252 112 282 L112 284 C107 282 103 277 102 270 C100 260 102 250 105 240 C108 232 110 224 108 215 C105 204 101 193 99 181 C97 169 94 157 96 147 C100 137 105 131 112 130 Z"
        fill={SOMBRA}
        opacity="0.55"
      />
      <ellipse cx="130" cy="168" rx="18" ry="30" fill="#ffffff" opacity="0.22" />
      <path
        d="M106 74 C106 88 110 98 118 104 C111 97 108 86 109 72 Z"
        fill={SOMBRA}
        opacity="0.55"
      />
      <ellipse cx="124" cy="60" rx="9" ry="14" fill="#ffffff" opacity="0.28" />

      {/* Costuras sutiles */}
      <path
        d="M130 148 C132 188 132 232 130 278"
        stroke={CONTORNO}
        strokeOpacity="0.28"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
      <path
        d="M118 128 C125 132 135 132 142 128"
        stroke={CONTORNO}
        strokeOpacity="0.32"
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

export default ManiquiBoutique
