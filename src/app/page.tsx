'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Progress } from '@/components/ui/progress'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { CheckCircle, XCircle, GraduationCap, Users, BookOpen, Award, AlertCircle, Camera, Mail } from 'lucide-react'

interface Pregunta {
  id: number
  enunciado: string
  opciones: {
    A: string
    B: string
    C: string
    D: string
  }
}

interface Estudiante {
  id: string
  nombre: string
  cedula: string
}

interface Resultado {
  id: string
  calificacion: number
  respuestasCorrectas: number
  totalPreguntas: number
  fecha: string
}

type EstadoExamen = 'registro' | 'instrucciones' | 'examen' | 'resultado'

export default function ExamenArteInvestigar() {
  // Estados
  const [estado, setEstado] = useState<EstadoExamen>('registro')
  const [nombre, setNombre] = useState('')
  const [cedula, setCedula] = useState('')
  const [estudiante, setEstudiante] = useState<Estudiante | null>(null)
  const [intentosPrevios, setIntentosPrevios] = useState(0)
  const [mejorCalificacion, setMejorCalificacion] = useState(0)
  const [preguntas, setPreguntas] = useState<Pregunta[]>([])
  const [respuestas, setRespuestas] = useState<Record<number, string>>({})
  const [preguntaActual, setPreguntaActual] = useState(0)
  const [cargando, setCargando] = useState(false)
  const [resultado, setResultado] = useState<{
    calificacion: number
    respuestasCorrectas: number
    totalPreguntas: number
    detalleRespuestas: Array<{
      preguntaId: number
      correcta: boolean
      respuestaEstudiante: string
      respuestaCorrecta: string
    }>
  } | null>(null)

  // Registrar estudiante
  const handleRegistro = async () => {
    if (!nombre.trim() || !cedula.trim()) {
      alert('Por favor, ingrese su nombre completo y número de cédula')
      return
    }

    setCargando(true)
    try {
      const response = await fetch('/api/estudiantes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: nombre.trim(), cedula: cedula.trim() })
      })

      const data = await response.json()
      if (response.ok) {
        setEstudiante(data.estudiante)
        setIntentosPrevios(data.intentosPrevios)
        setMejorCalificacion(data.mejorCalificacion)
        setEstado('instrucciones')
      } else {
        alert(data.error || 'Error al registrar')
      }
    } catch {
      alert('Error de conexión')
    }
    setCargando(false)
  }

  // Iniciar examen
  const iniciarExamen = async () => {
    setCargando(true)
    try {
      const response = await fetch('/api/preguntas')
      const data = await response.json()
      if (response.ok) {
        setPreguntas(data.preguntas)
        setRespuestas({})
        setPreguntaActual(0)
        setEstado('examen')
      } else {
        alert('Error al cargar preguntas')
      }
    } catch {
      alert('Error de conexión')
    }
    setCargando(false)
  }

  // Enviar examen
  const enviarExamen = async () => {
    if (Object.keys(respuestas).length < preguntas.length) {
      const confirmar = confirm(`Solo ha respondido ${Object.keys(respuestas).length} de ${preguntas.length} preguntas. ¿Desea enviar el examen de todas formas?`)
      if (!confirmar) return
    }

    setCargando(true)
    try {
      const response = await fetch('/api/resultados', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          estudianteId: estudiante?.id,
          respuestas
        })
      })

      const data = await response.json()
      if (response.ok) {
        setResultado({
          calificacion: data.resultado.calificacion,
          respuestasCorrectas: data.resultado.respuestasCorrectas,
          totalPreguntas: data.resultado.totalPreguntas,
          detalleRespuestas: data.detalleRespuestas
        })
        setEstado('resultado')
      } else {
        alert(data.error || 'Error al enviar examen')
      }
    } catch {
      alert('Error de conexión')
    }
    setCargando(false)
  }

  // Calcular progreso
  const progreso = preguntas.length > 0 
    ? (Object.keys(respuestas).length / preguntas.length) * 100 
    : 0

  // Pantalla de registro
  if (estado === 'registro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-xl border-2 border-green-100">
          <CardHeader className="text-center bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
            <div className="flex justify-center mb-4">
              <GraduationCap className="w-16 h-16" />
            </div>
            <CardTitle className="text-2xl font-bold">Examen Virtual</CardTitle>
            <CardDescription className="text-green-100">
              El Arte de Investigar
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="text-center text-sm text-gray-600 mb-4">
              <p><strong>Programa:</strong> Trabajo Social</p>
              <p><strong>Municipio:</strong> San Juan de Urabá, Antioquia</p>
            </div>
            <Separator />
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nombre" className="text-base font-medium">
                  Nombre Completo
                </Label>
                <Input
                  id="nombre"
                  type="text"
                  placeholder="Ej: María José Pérez Gómez"
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                  className="h-12 text-base"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cedula" className="text-base font-medium">
                  Número de Cédula
                </Label>
                <Input
                  id="cedula"
                  type="text"
                  placeholder="Ej: 12345678"
                  value={cedula}
                  onChange={(e) => setCedula(e.target.value.replace(/\D/g, ''))}
                  className="h-12 text-base"
                />
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleRegistro}
              disabled={cargando}
              className="w-full h-12 text-lg bg-green-600 hover:bg-green-700"
            >
              {cargando ? 'Registrando...' : 'Ingresar al Examen'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  // Pantalla de instrucciones
  if (estado === 'instrucciones') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-xl border-2 border-green-100">
          <CardHeader className="text-center bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
            <CardTitle className="text-2xl font-bold">Instrucciones del Examen</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                <Users className="w-5 h-5" />
                Bienvenido/a: {estudiante?.nombre}
              </h3>
              <p className="text-blue-700">Cédula: {estudiante?.cedula}</p>
              {intentosPrevios > 0 && (
                <div className="mt-2 text-blue-700">
                  <Badge variant="outline" className="bg-white">
                    Intentos anteriores: {intentosPrevios}
                  </Badge>
                  <Badge variant="outline" className="bg-white ml-2">
                    Mejor calificación: {mejorCalificacion.toFixed(1)}/5.0
                  </Badge>
                </div>
              )}
            </div>

            <Separator />

            <div className="space-y-3">
              <h3 className="font-bold text-gray-800 text-lg">Información del Examen:</h3>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <BookOpen className="w-5 h-5 text-green-600 mt-0.5" />
                  <span>El examen tiene <strong>15 preguntas</strong> de selección múltiple.</span>
                </li>
                <li className="flex items-start gap-2">
                  <Award className="w-5 h-5 text-green-600 mt-0.5" />
                  <span>La calificación es de <strong>0 a 5</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <span>Puede realizar <strong>múltiples intentos</strong>.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 text-green-600 mt-0.5 text-center">📝</span>
                  <span>Las preguntas se presentan en <strong>orden aleatorio</strong>.</span>
                </li>
              </ul>
            </div>

            <div className="bg-amber-50 p-4 rounded-lg border border-amber-200">
              <h4 className="font-bold text-amber-800 mb-2">Temas del Examen:</h4>
              <ul className="text-amber-700 space-y-1 text-sm">
                <li>• Tipos de conocimiento (empírico, científico, filosófico, teológico)</li>
                <li>• Conocimiento conceptual y procedimental</li>
                <li>• Conocimiento explícito y tácito</li>
                <li>• Enfoques, métodos y técnicas de investigación</li>
              </ul>
            </div>
          </CardContent>
          <CardFooter className="flex gap-3">
            <Button
              variant="outline"
              onClick={() => setEstado('registro')}
              className="flex-1"
            >
              Volver
            </Button>
            <Button
              onClick={iniciarExamen}
              disabled={cargando}
              className="flex-1 bg-green-600 hover:bg-green-700"
            >
              {cargando ? 'Cargando...' : 'Iniciar Examen'}
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  // Pantalla del examen
  if (estado === 'examen' && preguntas.length > 0) {
    const pregunta = preguntas[preguntaActual]
    const preguntaNumero = preguntaActual + 1

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 p-4">
        <div className="max-w-3xl mx-auto">
          {/* Header fijo */}
          <div className="sticky top-0 bg-white/95 backdrop-blur shadow-md rounded-lg p-4 mb-4 z-10">
            <div className="flex justify-between items-center mb-2">
              <div className="text-sm text-gray-600">
                <strong>{estudiante?.nombre}</strong> - C.C. {estudiante?.cedula}
              </div>
              <Badge variant="secondary" className="text-base">
                Pregunta {preguntaNumero} de {preguntas.length}
              </Badge>
            </div>
            <Progress value={progreso} className="h-2" />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Respondidas: {Object.keys(respuestas).length}</span>
              <span>{Math.round(progreso)}% completado</span>
            </div>
          </div>

          {/* Pregunta actual */}
          <Card className="shadow-lg border-2 border-green-100 mb-4">
            <CardHeader className="bg-gradient-to-r from-green-50 to-amber-50">
              <CardTitle className="text-lg">
                Pregunta {preguntaNumero}
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-lg leading-relaxed mb-6">
                {pregunta.enunciado}
              </p>
              <RadioGroup
                value={respuestas[pregunta.id] || ''}
                onValueChange={(value) => {
                  setRespuestas(prev => ({
                    ...prev,
                    [pregunta.id]: value
                  }))
                }}
                className="space-y-3"
              >
                {Object.entries(pregunta.opciones).map(([letra, texto]) => (
                  <div
                    key={letra}
                    className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      respuestas[pregunta.id] === letra
                        ? 'border-green-500 bg-green-50'
                        : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                    }`}
                    onClick={() => {
                      setRespuestas(prev => ({
                        ...prev,
                        [pregunta.id]: letra
                      }))
                    }}
                  >
                    <RadioGroupItem value={letra} id={`opcion-${letra}`} className="mt-1" />
                    <Label htmlFor={`opcion-${letra}`} className="cursor-pointer flex-1">
                      <span className="font-bold text-green-700">{letra})</span> {texto}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Navegación */}
          <div className="flex justify-between items-center gap-3 mb-4">
            <Button
              variant="outline"
              onClick={() => setPreguntaActual(prev => prev - 1)}
              disabled={preguntaActual === 0}
            >
              ← Anterior
            </Button>
            
            {/* Indicador de preguntas */}
            <div className="flex flex-wrap gap-1 justify-center flex-1 px-2">
              {preguntas.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setPreguntaActual(idx)}
                  className={`w-8 h-8 rounded-full text-sm font-medium transition-all ${
                    idx === preguntaActual
                      ? 'bg-green-600 text-white'
                      : respuestas[p.id]
                        ? 'bg-green-200 text-green-800'
                        : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {preguntaActual < preguntas.length - 1 ? (
              <Button
                onClick={() => setPreguntaActual(prev => prev + 1)}
                className="bg-green-600 hover:bg-green-700"
              >
                Siguiente →
              </Button>
            ) : (
              <Button
                onClick={enviarExamen}
                disabled={cargando}
                className="bg-amber-600 hover:bg-amber-700"
              >
                {cargando ? 'Enviando...' : 'Enviar Examen'}
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Pantalla de resultado
  if (estado === 'resultado' && resultado && estudiante) {
    const colorCalificacion = resultado.calificacion >= 3
      ? 'text-green-600'
      : resultado.calificacion >= 2
        ? 'text-amber-600'
        : 'text-red-600'

    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-amber-50 flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl shadow-xl border-2 border-green-100">
          <CardHeader className="text-center bg-gradient-to-r from-green-600 to-green-700 text-white rounded-t-lg">
            <div className="flex justify-center mb-4">
              <Award className="w-20 h-20" />
            </div>
            <CardTitle className="text-2xl font-bold">Resultado del Examen</CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            {/* Datos del estudiante */}
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-bold text-blue-800 mb-1">Datos del Estudiante</h3>
              <p className="text-blue-700"><strong>Nombre:</strong> {estudiante.nombre}</p>
              <p className="text-blue-700"><strong>Cédula:</strong> {estudiante.cedula}</p>
            </div>

            {/* Calificación */}
            <div className="text-center py-6">
              <p className="text-gray-600 mb-2">Su calificación es:</p>
              <div className={`text-7xl font-bold ${colorCalificacion}`}>
                {resultado.calificacion.toFixed(1)}
              </div>
              <p className="text-gray-500 text-lg">de 5.0</p>
            </div>

            {/* AVISO IMPORTANTE */}
            <div className="bg-red-50 border-2 border-red-300 p-4 rounded-lg animate-pulse">
              <div className="flex items-center justify-center gap-2 mb-2">
                <AlertCircle className="w-6 h-6 text-red-600" />
                <h3 className="font-bold text-red-700 text-lg">¡IMPORTANTE!</h3>
                <AlertCircle className="w-6 h-6 text-red-600" />
              </div>
              <div className="flex flex-col items-center gap-2 text-center">
                <div className="flex items-center gap-2 text-red-700">
                  <Camera className="w-5 h-5" />
                  <span className="font-medium">Tome un pantallazo (captura de pantalla) de este resultado</span>
                </div>
                <div className="flex items-center gap-2 text-red-700">
                  <Mail className="w-5 h-5" />
                  <span className="font-medium">Envíelo al correo del profesor Roger</span>
                </div>
              </div>
            </div>

            {/* Detalles */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Respuestas correctas:</span>
                <span className="font-bold text-green-600">{resultado.respuestasCorrectas}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Respuestas incorrectas:</span>
                <span className="font-bold text-red-600">
                  {resultado.totalPreguntas - resultado.respuestasCorrectas}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total de preguntas:</span>
                <span className="font-bold">{resultado.totalPreguntas}</span>
              </div>
            </div>

            {/* Desglose de respuestas */}
            <div className="border rounded-lg overflow-hidden">
              <div className="bg-gray-100 p-3 font-bold text-center">
                Desglose de Respuestas
              </div>
              <div className="max-h-64 overflow-y-auto">
                {resultado.detalleRespuestas.map((detalle, idx) => (
                  <div
                    key={detalle.preguntaId}
                    className={`flex items-center justify-between p-3 border-b ${
                      idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <span className="text-gray-700">Pregunta {idx + 1}</span>
                    <div className="flex items-center gap-2">
                      {detalle.correcta ? (
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Correcta
                        </Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800">
                          <XCircle className="w-4 h-4 mr-1" />
                          Incorrecta
                        </Badge>
                      )}
                      <span className="text-sm text-gray-500">
                        ({detalle.respuestaEstudiante} / {detalle.respuestaCorrecta})
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button
              onClick={iniciarExamen}
              disabled={cargando}
              className="w-full bg-green-600 hover:bg-green-700"
            >
              {cargando ? 'Cargando...' : 'Realizar Nuevo Intento'}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setEstado('registro')
                setEstudiante(null)
                setNombre('')
                setCedula('')
              }}
              className="w-full"
            >
              Registrar otro estudiante
            </Button>
          </CardFooter>
        </Card>
      </div>
    )
  }

  return null
}
