import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

// Registrar o obtener estudiante
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { nombre, cedula } = body;

    if (!nombre || !cedula) {
      return NextResponse.json(
        { error: 'Nombre y cédula son requeridos' },
        { status: 400 }
      );
    }

    // Buscar estudiante existente
    let estudiante = await db.estudiante.findUnique({
      where: { cedula }
    });

    if (!estudiante) {
      // Crear nuevo estudiante
      estudiante = await db.estudiante.create({
        data: { nombre, cedula }
      });
    }

    // Obtener intentos previos
    const resultados = await db.resultado.findMany({
      where: { estudianteId: estudiante.id },
      orderBy: { fecha: 'desc' }
    });

    return NextResponse.json({
      estudiante,
      intentosPrevios: resultados.length,
      mejorCalificacion: resultados.length > 0 
        ? Math.max(...resultados.map(r => r.calificacion))
        : 0
    });
  } catch (error) {
    console.error('Error al registrar estudiante:', error);
    return NextResponse.json(
      { error: 'Error al registrar estudiante' },
      { status: 500 }
    );
  }
}
