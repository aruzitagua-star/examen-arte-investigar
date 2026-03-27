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

// Banco de preguntas tipo Saber Pro
const bancoPreguntas = [
  // TIPOS DE CONOCIMIENTO
  {
    id: 1,
    enunciado: "María es una trabajadora social que después de 10 años de atender familias en su comunidad, puede identificar rápidamente cuando una familia está en riesgo, aunque nunca ha escrito sobre el tema. ¿Qué tipo de conocimiento está usando María?",
    opciones: {
      A: "Conocimiento científico, porque está basado en la experiencia",
      B: "Conocimiento tácito, porque es un saber implícito desarrollado con la práctica",
      C: "Conocimiento explícito, porque lo puede explicar verbalmente",
      D: "Conocimiento teológico, porque se basa en creencias personales"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 2,
    enunciado: "Un investigador realiza un estudio sobre desplazamiento forzado usando metodologías cuantitativas y cualitativas, revisión bibliográfica y análisis de datos. ¿Qué tipo de conocimiento está produciendo?",
    opciones: {
      A: "Conocimiento empírico, porque se basa en observaciones",
      B: "Conocimiento filosófico, porque reflexiona sobre la realidad",
      C: "Conocimiento científico, porque es sistemático, metódico y verificable",
      D: "Conocimiento procedimental, porque usa técnicas específicas"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 3,
    enunciado: "¿Cuál es la diferencia principal entre el conocimiento conceptual y el conocimiento procedimental?",
    opciones: {
      A: "El conceptual se adquiere con la práctica y el procedimental con la educación formal",
      B: "El conceptual responde al 'qué y por qué' y el procedimental al 'cómo hacer'",
      C: "El conceptual es más importante que el procedimental para el trabajo social",
      D: "El conceptual es tácito y el procedimental es explícito"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 4,
    enunciado: "En una comunidad afrodescendiente de San Juan de Urabá, las tradiciones religiosas y espirituales forman parte de la identidad cultural. ¿Qué tipo de conocimiento representan estas tradiciones?",
    opciones: {
      A: "Conocimiento científico, porque tiene metodología propia",
      B: "Conocimiento teológico, porque se fundamenta en la fe y las creencias espirituales",
      C: "Conocimiento empírico, porque se transmite por generaciones",
      D: "Conocimiento explícito, porque está documentado en libros"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 5,
    enunciado: "¿Cuál de las siguientes afirmaciones describe mejor el conocimiento empírico?",
    opciones: {
      A: "Se obtiene a través de experimentos controlados en laboratorios",
      B: "Se fundamenta en la experiencia directa y la observación cotidiana",
      C: "Requiere de procedimientos sistemáticos y verificables",
      D: "Se transmite únicamente a través de textos académicos"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 6,
    enunciado: "Un trabajador social sabe elaborar informes sociales, facilitar grupos y hacer mediación de conflictos. ¿Qué tipo de conocimiento demuestra?",
    opciones: {
      A: "Conocimiento conceptual, porque requiere teoría",
      B: "Conocimiento procedimental, porque implica habilidades y destrezas prácticas",
      C: "Conocimiento filosófico, porque reflexiona sobre la justicia",
      D: "Conocimiento tácito, porque no se puede enseñar"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 7,
    enunciado: "Según Michael Polanyi, 'sabemos más de lo que podemos decir'. ¿A qué tipo de conocimiento se refiere esta frase?",
    opciones: {
      A: "Conocimiento explícito",
      B: "Conocimiento científico",
      C: "Conocimiento tácito",
      D: "Conocimiento teológico"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 8,
    enunciado: "¿Cuál de las siguientes es una característica del conocimiento explícito?",
    opciones: {
      A: "Es difícil de codificar y transmitir",
      B: "Está arraigado en la experiencia individual",
      C: "Puede ser articulado, codificado y transmitido fácilmente",
      D: "Se transmite solo mediante interacción directa"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 9,
    enunciado: "Las reflexiones sobre justicia social que fundamentan la profesión de Trabajo Social son un ejemplo de:",
    opciones: {
      A: "Conocimiento empírico, porque viene de la práctica",
      B: "Conocimiento filosófico, porque surge de la reflexión racional sobre cuestiones fundamentales",
      C: "Conocimiento procedimental, porque guía la acción",
      D: "Conocimiento científico, porque se puede verificar"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 10,
    enunciado: "Un protocolo de atención institucional escrito que guía el trabajo de los profesionales es un ejemplo de:",
    opciones: {
      A: "Conocimiento tácito, porque está en la mente de los trabajadores",
      B: "Conocimiento explícito, porque está documentado y puede compartirse fácilmente",
      C: "Conocimiento empírico, porque se basa en la experiencia",
      D: "Conocimiento filosófico, porque reflexiona sobre valores"
    },
    respuestaCorrecta: 'B'
  },
  // ENFOQUES, MÉTODOS Y TÉCNICAS
  {
    id: 11,
    enunciado: "¿Cuál es la diferencia entre enfoque, método y técnica de investigación?",
    opciones: {
      A: "Son tres palabras que significan lo mismo en investigación",
      B: "El enfoque es la perspectiva general, el método es el procedimiento, y la técnica es el instrumento específico",
      C: "La técnica es lo más importante, el método es secundario y el enfoque es opcional",
      D: "Solo se usa uno de los tres en cada investigación"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 12,
    enunciado: "Un investigador quiere estudiar la pobreza desde la perspectiva de quienes la experimentan, comprendiendo sus significados y experiencias. ¿Qué enfoque debe usar?",
    opciones: {
      A: "Enfoque cuantitativo, para medir objetivamente la pobreza",
      B: "Enfoque cualitativo, para comprender significados y experiencias",
      C: "Enfoque mixto, porque siempre es mejor combinar",
      D: "Enfoque experimental, para establecer causalidad"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 13,
    enunciado: "¿Qué método de investigación es más apropiado para estudiar una cultura o grupo social desde su propia perspectiva?",
    opciones: {
      A: "Método experimental",
      B: "Método correlacional",
      C: "Método etnográfico",
      D: "Método cuasi-experimental"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 14,
    enunciado: "La relación jerárquica entre enfoque, método y técnica significa que:",
    opciones: {
      A: "Son independientes y se pueden elegir por separado",
      B: "El enfoque determina el método, y el método guía la elección de técnicas",
      C: "La técnica es más importante que el método y el enfoque",
      D: "Solo importa elegir la técnica correcta"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 15,
    enunciado: "¿Cuál de las siguientes es una TÉCNICA de investigación y no un método?",
    opciones: {
      A: "Investigación-acción",
      B: "Etnografía",
      C: "Entrevista en profundidad",
      D: "Fenomenología"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 16,
    enunciado: "Un investigador quiere evaluar el impacto de un programa de intervención familiar midiendo cambios antes y después. ¿Qué método es más apropiado?",
    opciones: {
      A: "Método fenomenológico",
      B: "Método cuasi-experimental",
      C: "Método etnográfico",
      D: "Método de investigación-acción"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 17,
    enunciado: "¿Cuál enfoque se fundamenta en el positivismo y busca la medición objetiva de fenómenos?",
    opciones: {
      A: "Enfoque cualitativo",
      B: "Enfoque cuantitativo",
      C: "Enfoque mixto",
      D: "Enfoque interpretativo"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 18,
    enunciado: "La observación participante y los grupos focales son ejemplos de:",
    opciones: {
      A: "Enfoques de investigación",
      B: "Métodos de investigación",
      C: "Técnicas de investigación cualitativa",
      D: "Técnicas de investigación cuantitativa"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 19,
    enunciado: "¿Qué método combina la investigación con la intervención social y es especialmente útil para el trabajo comunitario?",
    opciones: {
      A: "Método experimental",
      B: "Método correlacional",
      C: "Método investigación-acción",
      D: "Método descriptivo"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 20,
    enunciado: "Un estudio que usa encuestas estructuradas a hogares Y grupos focales con líderes comunitarios está usando:",
    opciones: {
      A: "Solo enfoque cuantitativo",
      B: "Solo enfoque cualitativo",
      C: "Enfoque mixto, integrando perspectivas cuantitativa y cualitativa",
      D: "Ningún enfoque definido"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 21,
    enunciado: "¿Cuál es el nivel de abstracción más ALTO en la metodología de investigación?",
    opciones: {
      A: "La técnica, porque es la más concreta",
      B: "El método, porque estructura el proceso",
      C: "El enfoque, porque representa la perspectiva filosófica",
      D: "Todos tienen el mismo nivel de abstracción"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 22,
    enunciado: "Para que una investigación sea coherente metodológicamente:",
    opciones: {
      A: "Se puede elegir cualquier técnica sin importar el método",
      B: "Las técnicas deben articularse coherentemente con el método y el enfoque elegidos",
      C: "Solo importa que el método sea riguroso",
      D: "El enfoque es opcional y no afecta las otras decisiones"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 23,
    enunciado: "¿Cuál es una característica del método fenomenológico?",
    opciones: {
      A: "Busca establecer relaciones causales entre variables",
      B: "Explora las experiencias vividas desde la subjetividad de los participantes",
      C: "Usa principalmente encuestas estandarizadas",
      D: "Requiere manipulación controlada de variables"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 24,
    enunciado: "Un enfoque cuantitativo favorecerá:",
    opciones: {
      A: "Métodos etnográficos y técnicas como la observación participante",
      B: "Métodos experimentales y técnicas como encuestas estandarizadas",
      C: "Métodos fenomenológicos y técnicas como relatos de vida",
      D: "Cualquier método y técnica disponible"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 25,
    enunciado: "En el contexto del Trabajo Social, ¿por qué es importante distinguir entre enfoque, método y técnica?",
    opciones: {
      A: "Solo por requisitos académicos formales",
      B: "Para diseñar investigaciones coherentes que informen prácticas de intervención efectivas",
      C: "Porque cada profesional debe especializarse en solo uno",
      D: "No es realmente importante para el trabajo práctico"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 26,
    enunciado: "Un trabajador social con décadas de experiencia conoce las dinámicas comunitarias y códigos culturales del Urabá, aunque nunca ha escrito sobre estos temas. ¿Qué tipos de conocimiento está aplicando?",
    opciones: {
      A: "Conocimiento explícito y científico",
      B: "Conocimiento tácito y empírico",
      C: "Conocimiento filosófico y conceptual",
      D: "Conocimiento teológico y procedimental"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 27,
    enunciado: "¿Cuál es la función principal del enfoque de investigación?",
    opciones: {
      A: "Recolectar datos específicos del estudio",
      B: "Orientar toda la investigación desde una perspectiva filosófica",
      C: "Aplicar instrumentos de recolección de información",
      D: "Analizar datos estadísticos"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 28,
    enunciado: "La expresión 'saber qué' y 'saber cómo' se relaciona respectivamente con:",
    opciones: {
      A: "Conocimiento empírico y conocimiento científico",
      B: "Conocimiento conceptual y conocimiento procedimental",
      C: "Conocimiento tácito y conocimiento explícito",
      D: "Conocimiento filosófico y conocimiento teológico"
    },
    respuestaCorrecta: 'B'
  },
  {
    id: 29,
    enunciado: "¿Cuál técnica sería más apropiada para un estudio con enfoque cuantitativo sobre la prevalencia de pobreza en San Juan de Urabá?",
    opciones: {
      A: "Observación participante",
      B: "Entrevistas en profundidad",
      C: "Encuesta estructurada a hogares",
      D: "Grupos focales"
    },
    respuestaCorrecta: 'C'
  },
  {
    id: 30,
    enunciado: "¿Qué significa que el conocimiento científico sea 'acumulativo'?",
    opciones: {
      A: "Que se acumula en la memoria del investigador",
      B: "Que se construye sobre conocimientos previos desarrollados por otros investigadores",
      C: "Que acumula muchos datos sin analizar",
      D: "Que solo se puede usar una vez"
    },
    respuestaCorrecta: 'B'
  }
]

// Función para obtener preguntas aleatorias
function obtenerPreguntasAleatorias(cantidad = 15) {
  const copia = [...bancoPreguntas]
  const seleccionadas = []
  while (seleccionadas.length < cantidad && copia.length > 0) {
    const indice = Math.floor(Math.random() * copia.length)
    seleccionadas.push(copia.splice(indice, 1)[0])
  }
  return seleccionadas
}

// Función para obtener historial del localStorage
function getHistorial() {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem('historialExamenes')
  return data ? JSON.parse(data) : []
}

// Función para guardar en localStorage
function guardarHistorial(resultado) {
  const historial = getHistorial()
  historial.push(resultado)
  localStorage.setItem('historialExamenes', JSON.stringify(historial))
}

type EstadoExamen = 'registro' | 'instrucciones' | 'examen' | 'resultado'

export default function ExamenArteInvestigar() {
  const [estado, setEstado] = useState<EstadoExamen>('registro')
  const [nombre, setNombre] = useState('')
  const [cedula, setCedula] = useState('')
  const [intentosPrevios, setIntentosPrevios] = useState(0)
  const [mejorCalificacion, setMejorCalificacion] = useState(0)
  const [preguntas, setPreguntas] = useState<typeof bancoPreguntas>([])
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

  // Verificar intentos previos al cargar
  useEffect(() => {
    if (cedula.length >= 4) {
      const historial = getHistorial()
      const intentosEstudiante = historial.filter(r => r.cedula === cedula)
      setIntentosPrevios(intentosEstudiante.length)
      if (intentosEstudiante.length > 0) {
        const mejor = Math.max(...intentosEstudiante.map(r => r.calificacion))
        setMejorCalificacion(mejor)
      }
    }
  }, [cedula])

  const handleRegistro = () => {
    if (!nombre.trim() || !cedula.trim()) {
      alert('Por favor, ingrese su nombre completo y número de cédula')
      return
    }
    setEstado('instrucciones')
  }

  const iniciarExamen = () => {
    setCargando(true)
    setTimeout(() => {
      setPreguntas(obtenerPreguntasAleatorias(15))
      setRespuestas({})
      setPreguntaActual(0)
      setEstado('examen')
      setCargando(false)
    }, 500)
  }

  const enviarExamen = () => {
    if (Object.keys(respuestas).length < preguntas.length) {
      const confirmar = confirm(`Solo ha respondido ${Object.keys(respuestas).length} de ${preguntas.length} preguntas. ¿Desea enviar el examen de todas formas?`)
      if (!confirmar) return
    }

    setCargando(true)
    setTimeout(() => {
      let respuestasCorrectas = 0
      const detalleRespuestas = preguntas.map(p => {
        const respuestaEstudiante = respuestas[p.id] || ''
        const esCorrecta = respuestaEstudiante === p.respuestaCorrecta
        if (esCorrecta) respuestasCorrectas++
        return {
          preguntaId: p.id,
          correcta: esCorrecta,
          respuestaEstudiante,
          respuestaCorrecta: p.respuestaCorrecta
        }
      })

      const totalPreguntas = preguntas.length
      const calificacion = (respuestasCorrectas / totalPreguntas) * 5

      const nuevoResultado = {
        nombre,
        cedula,
        calificacion: Math.round(calificacion * 100) / 100,
        respuestasCorrectas,
        totalPreguntas,
        fecha: new Date().toISOString()
      }

      guardarHistorial(nuevoResultado)

      setResultado({
        calificacion: nuevoResultado.calificacion,
        respuestasCorrectas,
        totalPreguntas,
        detalleRespuestas
      })
      setEstado('resultado')
      setCargando(false)
    }, 500)
  }

  const progreso = preguntas.length > 0 ? (Object.keys(respuestas).length / preguntas.length) * 100 : 0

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
                <Label htmlFor="nombre" className="text-base font-medium">Nombre Completo</Label>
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
                <Label htmlFor="cedula" className="text-base font-medium">Número de Cédula</Label>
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
            <Button onClick={handleRegistro} disabled={cargando} className="w-full h-12 text-lg bg-green-600 hover:bg-green-700">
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
                Bienvenido/a: {nombre}
              </h3>
              <p className="text-blue-700">Cédula: {cedula}</p>
              {intentosPrevios > 0 && (
                <div className="mt-2 text-blue-700">
                  <Badge variant="outline" className="bg-white">Intentos anteriores: {intentosPrevios}</Badge>
                  <Badge variant="outline" className="bg-white ml-2">Mejor calificación: {mejorCalificacion.toFixed(1)}/5.0</Badge>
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
            <Button variant="outline" onClick={() => setEstado('registro')} className="flex-1">Volver</Button>
            <Button onClick={iniciarExamen} disabled={cargando} className="flex-1 bg-green-600 hover:bg-green-700">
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
          <div className="sticky top-0 bg-white/95 backdrop-blur shadow-md rounded-lg p-4 mb-4 z-10">
            <div className="flex justify-between items-center mb-2">
              <div className="text-sm text-gray-600">
                <strong>{nombre}</strong> - C.C. {cedula}
              </div>
              <Badge variant="secondary" className="text-base">Pregunta {preguntaNumero} de {preguntas.length}</Badge>
            </div>
            <Progress value={progreso} className="h-2" />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>Respondidas: {Object.keys(respuestas).length}</span>
              <span>{Math.round(progreso)}% completado</span>
            </div>
          </div>

          <Card className="shadow-lg border-2 border-green-100 mb-4">
            <CardHeader className="bg-gradient-to-r from-green-50 to-amber-50">
              <CardTitle className="text-lg">Pregunta {preguntaNumero}</CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <p className="text-lg leading-relaxed mb-6">{pregunta.enunciado}</p>
              <RadioGroup
                value={respuestas[pregunta.id] || ''}
                onValueChange={(value) => setRespuestas(prev => ({ ...prev, [pregunta.id]: value }))}
                className="space-y-3"
              >
                {Object.entries(pregunta.opciones).map(([letra, texto]) => (
                  <div
                    key={letra}
                    className={`flex items-start space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer ${
                      respuestas[pregunta.id] === letra ? 'border-green-500 bg-green-50' : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                    }`}
                    onClick={() => setRespuestas(prev => ({ ...prev, [pregunta.id]: letra }))}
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

          <div className="flex justify-between items-center gap-3 mb-4">
            <Button variant="outline" onClick={() => setPreguntaActual(prev => prev - 1)} disabled={preguntaActual === 0}>
              ← Anterior
            </Button>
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
              <Button onClick={() => setPreguntaActual(prev => prev + 1)} className="bg-green-600 hover:bg-green-700">
                Siguiente →
              </Button>
            ) : (
              <Button onClick={enviarExamen} disabled={cargando} className="bg-amber-600 hover:bg-amber-700">
                {cargando ? 'Enviando...' : 'Enviar Examen'}
              </Button>
            )}
          </div>
        </div>
      </div>
    )
  }

  // Pantalla de resultado
  if (estado === 'resultado' && resultado) {
    const colorCalificacion = resultado.calificacion >= 3 ? 'text-green-600' : resultado.calificacion >= 2 ? 'text-amber-600' : 'text-red-600'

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
            <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
              <h3 className="font-bold text-blue-800 mb-1">Datos del Estudiante</h3>
              <p className="text-blue-700"><strong>Nombre:</strong> {nombre}</p>
              <p className="text-blue-700"><strong>Cédula:</strong> {cedula}</p>
            </div>

            <div className="text-center py-6">
              <p className="text-gray-600 mb-2">Su calificación es:</p>
              <div className={`text-7xl font-bold ${colorCalificacion}`}>{resultado.calificacion.toFixed(1)}</div>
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

            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Respuestas correctas:</span>
                <span className="font-bold text-green-600">{resultado.respuestasCorrectas}</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Respuestas incorrectas:</span>
                <span className="font-bold text-red-600">{resultado.totalPreguntas - resultado.respuestasCorrectas}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Total de preguntas:</span>
                <span className="font-bold">{resultado.totalPreguntas}</span>
              </div>
            </div>

            <div className="border rounded-lg overflow-hidden">
              <div className="bg-gray-100 p-3 font-bold text-center">Desglose de Respuestas</div>
              <div className="max-h-64 overflow-y-auto">
                {resultado.detalleRespuestas.map((detalle, idx) => (
                  <div key={detalle.preguntaId} className={`flex items-center justify-between p-3 border-b ${idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                    <span className="text-gray-700">Pregunta {idx + 1}</span>
                    <div className="flex items-center gap-2">
                      {detalle.correcta ? (
                        <Badge className="bg-green-100 text-green-800"><CheckCircle className="w-4 h-4 mr-1" />Correcta</Badge>
                      ) : (
                        <Badge className="bg-red-100 text-red-800"><XCircle className="w-4 h-4 mr-1" />Incorrecta</Badge>
                      )}
                      <span className="text-sm text-gray-500">({detalle.respuestaEstudiante || '-'} / {detalle.respuestaCorrecta})</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button onClick={iniciarExamen} disabled={cargando} className="w-full bg-green-600 hover:bg-green-700">
              {cargando ? 'Cargando...' : 'Realizar Nuevo Intento'}
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setEstado('registro')
                setNombre('')
                setCedula('')
                setIntentosPrevios(0)
                setMejorCalificacion(0)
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
