import React from 'react'
import { getHairHex } from '../../utils/avatar'

const CabelloMinimalista = ({ config = {}, className = '' }) => {
  const cabello = getHairHex(config.colorCabello)

  const renderEstilo = () => {
    switch (config.cabello) {
      case 'bob':
        return (
          <path
            d="M22 74 C22 38 46 16 80 16 C114 16 138 38 138 74 C138 94 136 112 132 128 C124 138 112 140 104 132 C96 140 84 142 78 132 C66 140 54 138 46 130 C36 116 30 96 22 74 Z"
            fill={cabello}
          />
        )
      case 'recogido':
        return (
          <>
            <circle cx="80" cy="16" r="18" fill={cabello} />
            <path
              d="M24 78 C24 42 48 22 80 22 C112 22 136 42 136 78 C136 92 132 104 126 112 C118 100 112 88 110 74 C100 82 90 84 80 84 C70 84 60 82 50 74 C48 88 42 100 34 112 C28 104 24 92 24 78 Z"
              fill={cabello}
            />
          </>
        )
      case 'corto':
        return (
          <path
            d="M24 76 C24 42 48 22 80 22 C112 22 136 42 136 76 C136 88 132 98 126 106 C118 96 112 88 108 78 C100 84 90 86 80 86 C70 86 60 84 52 78 C48 88 42 96 34 106 C28 98 24 88 24 76 Z"
            fill={cabello}
          />
        )
      case 'largo-ondulado':
      default:
        return (
          <>
            <path
              d="M24 78 C18 42 44 20 80 20 C116 20 142 42 136 78 C144 104 146 134 142 162 C140 180 134 194 126 204 C122 184 118 166 114 150 C110 168 108 186 106 202 C100 186 98 168 96 150 C94 168 92 186 90 202 C84 186 82 168 80 150 C78 168 76 186 74 202 C68 186 66 168 64 150 C60 168 58 186 54 202 C46 186 40 168 34 150 C30 166 26 184 22 204 C14 194 8 180 6 162 C2 134 16 104 24 78 Z"
              fill={cabello}
            />
            <path
              d="M20 80 C16 112 18 146 26 172 C22 142 22 110 26 82 Z"
              fill="#000000"
              opacity="0.08"
            />
            <path
              d="M140 80 C144 112 142 146 134 172 C138 142 138 110 134 82 Z"
              fill="#000000"
              opacity="0.08"
            />
          </>
        )
    }
  }

  return (
    <svg
      viewBox="0 0 160 220"
      role="img"
      aria-label="Peinado minimalista"
      className={className}
    >
      {renderEstilo()}
      <path
        d="M30 64 C40 44 56 34 80 34 C104 34 120 44 130 64 C120 52 102 46 80 46 C58 46 40 52 30 64 Z"
        fill="#ffffff"
        opacity="0.14"
      />
    </svg>
  )
}

export default CabelloMinimalista
