import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Bienvenido a Bripi</h2>
      <p className="mb-4">Selecciona un tema y nivel para empezar a practicar. Bripi gamifica el aprendizaje para hacerlo divertido.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 border rounded bg-white">
          <h3 className="font-bold">Primaria</h3>
          <p>Operaciones básicas y problemas sencillos.</p>
        </div>
        <div className="p-4 border rounded bg-white">
          <h3 className="font-bold">Secundaria</h3>
          <p>Álgebra, geometría elemental y más.</p>
        </div>
        <div className="p-4 border rounded bg-white">
          <h3 className="font-bold">Universitario</h3>
          <p>Problemas para carreras con matemáticas.</p>
        </div>
      </div>

      <div className="mt-6">
        <Link to="/practice" className="px-4 py-2 bg-indigo-600 text-white rounded">Comenzar práctica</Link>
      </div>
    </div>
  )
}
