import { NextResponse } from 'next/server';
import { bancoPreguntas, Pregunta } from '@/lib/preguntas';

// Obtener preguntas aleatorias para el examen
export async function GET() {
  try {
    // Seleccionar 15 preguntas aleatorias
    const preguntasCopia = [...bancoPreguntas];
    const preguntasSeleccionadas: Pregunta[] = [];
    
    while (preguntasSeleccionadas.length < 15 && preguntasCopia.length > 0) {
      const indiceAleatorio = Math.floor(Math.random() * preguntasCopia.length);
      preguntasSeleccionadas.push(preguntasCopia.splice(indiceAleatorio, 1)[0]);
    }

    // No enviar las respuestas correctas al cliente
    const preguntasParaCliente = preguntasSeleccionadas.map(p => ({
      id: p.id,
      enunciado: p.enunciado,
      opciones: p.opciones
    }));

    // Guardar IDs de preguntas seleccionadas con sus respuestas (para verificación)
    const respuestasCorrectas: Record<number, string> = {};
    preguntasSeleccionadas.forEach(p => {
      respuestasCorrectas[p.id] = p.respuestaCorrecta;
    });

    return NextResponse.json({
      preguntas: preguntasParaCliente,
      respuestasCorrectas, // Se usa para verificar en el servidor
      totalPreguntas: preguntasSeleccionadas.length
    });
  } catch (error) {
    console.error('Error al obtener preguntas:', error);
    return NextResponse.json(
      { error: 'Error al obtener preguntas' },
      { status: 500 }
    );
  }
}
