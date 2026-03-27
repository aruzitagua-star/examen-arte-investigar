import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { bancoPreguntas } from '@/lib/preguntas';

// Guardar resultado del examen
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { estudianteId, respuestas } = body;

    if (!estudianteId || !respuestas) {
      return NextResponse.json(
        { error: 'Datos incompletos' },
        { status: 400 }
      );
    }

    // Verificar respuestas
    let respuestasCorrectas = 0;
    const detalleRespuestas: Array<{
      preguntaId: number;
      correcta: boolean;
      respuestaEstudiante: string;
      respuestaCorrecta: string;
    }> = [];

    for (const [preguntaId, respuestaEstudiante] of Object.entries(respuestas) as [string, string][]) {
      const pregunta = bancoPreguntas.find(p => p.id === parseInt(preguntaId));
      if (pregunta) {
        const esCorrecta = respuestaEstudiante === pregunta.respuestaCorrecta;
        if (esCorrecta) respuestasCorrectas++;
        
        detalleRespuestas.push({
          preguntaId: parseInt(preguntaId),
          correcta: esCorrecta,
          respuestaEstudiante,
          respuestaCorrecta: pregunta.respuestaCorrecta
        });
      }
    }

    // Calcular calificación (0 a 5)
    const totalPreguntas = Object.keys(respuestas).length;
    const calificacion = (respuestasCorrectas / totalPreguntas) * 5;

    // Guardar resultado
    const resultado = await db.resultado.create({
      data: {
        estudianteId,
        calificacion: Math.round(calificacion * 100) / 100, // Redondear a 2 decimales
        respuestasCorrectas,
        totalPreguntas
      }
    });

    // Obtener datos del estudiante
    const estudiante = await db.estudiante.findUnique({
      where: { id: estudianteId }
    });

    return NextResponse.json({
      resultado: {
        id: resultado.id,
        calificacion: resultado.calificacion,
        respuestasCorrectas: resultado.respuestasCorrectas,
        totalPreguntas: resultado.totalPreguntas,
        fecha: resultado.fecha
      },
      estudiante,
      detalleRespuestas
    });
  } catch (error) {
    console.error('Error al guardar resultado:', error);
    return NextResponse.json(
      { error: 'Error al guardar resultado' },
      { status: 500 }
    );
  }
}

// Obtener historial de resultados de un estudiante
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const estudianteId = searchParams.get('estudianteId');

    if (!estudianteId) {
      return NextResponse.json(
        { error: 'ID de estudiante requerido' },
        { status: 400 }
      );
    }

    const resultados = await db.resultado.findMany({
      where: { estudianteId },
      orderBy: { fecha: 'desc' }
    });

    return NextResponse.json({ resultados });
  } catch (error) {
    console.error('Error al obtener resultados:', error);
    return NextResponse.json(
      { error: 'Error al obtener resultados' },
      { status: 500 }
    );
  }
}
