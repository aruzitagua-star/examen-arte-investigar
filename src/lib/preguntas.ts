// Banco de preguntas tipo Saber Pro para el examen "El Arte de Investigar"
// Basado en los documentos: Tipos de Conocimiento y Enfoques, Métodos y Técnicas de Investigación

export interface Pregunta {
  id: number;
  enunciado: string;
  opciones: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  respuestaCorrecta: 'A' | 'B' | 'C' | 'D';
  justificacion: string;
}

export const bancoPreguntas: Pregunta[] = [
  // PREGUNTAS SOBRE TIPOS DE CONOCIMIENTO
  {
    id: 1,
    enunciado: "María es una trabajadora social que después de 10 años de atender familias en su comunidad, puede identificar rápidamente cuando una familia está en riesgo, aunque nunca ha escrito sobre el tema. ¿Qué tipo de conocimiento está usando María?",
    opciones: {
      A: "Conocimiento científico, porque está basado en la experiencia",
      B: "Conocimiento tácito, porque es un saber implícito desarrollado con la práctica",
      C: "Conocimiento explícito, porque lo puede explicar verbalmente",
      D: "Conocimiento teológico, porque se basa en creencias personales"
    },
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento tácito es implícito, personal y difícil de formalizar. María desarrolló este conocimiento a través de su experiencia práctica, sin necesidad de documentarlo o sistematizarlo."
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
    respuestaCorrecta: 'C',
    justificacion: "El conocimiento científico se caracteriza por ser sistemático, metódico y verificable. El investigador sigue un proceso riguroso que permite validar sus hallazgos."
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
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento conceptual (teórico) se refiere al dominio de ideas y teorías, respondiendo 'qué' y 'por qué'. El procedimental (práctico) se refiere a las habilidades y destrezas, respondiendo 'cómo hacer'."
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
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento teológico se fundamenta en la fe y la revelación divina. Las tradiciones religiosas y espirituales de las comunidades representan este tipo de conocimiento."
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
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento empírico se obtiene a través de la experiencia directa y la observación cotidiana, basándose en lo que percibimos con nuestros sentidos y las vivencias personales."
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
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento procedimental se refiere al 'cómo hacer' las cosas, incluyendo habilidades, destrezas, técnicas y procedimientos prácticos."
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
    respuestaCorrecta: 'C',
    justificacion: "Polanyi argumentó que el conocimiento tácito es implícito y personal. La frase significa que hay saberes que no podemos articular completamente en palabras."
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
    respuestaCorrecta: 'C',
    justificacion: "El conocimiento explícito puede ser articulado, codificado y transmitido fácilmente. Se encuentra en libros, manuales, protocolos y otros formatos documentados."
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
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento filosófico surge de la reflexión racional sobre cuestiones fundamentales como la justicia, la verdad y la moral. No se basa en experimentación sino en razonamiento lógico."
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
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento explícito está documentado y formalizado. Los protocolos, guías y manuales son ejemplos claros de conocimiento que se puede transmitir fácilmente."
  },

  // PREGUNTAS SOBRE ENFOQUES, MÉTODOS Y TÉCNICAS
  {
    id: 11,
    enunciado: "¿Cuál es la diferencia entre enfoque, método y técnica de investigación?",
    opciones: {
      A: "Son tres palabras que significan lo mismo en investigación",
      B: "El enfoque es la perspectiva general, el método es el procedimiento, y la técnica es el instrumento específico",
      C: "La técnica es lo más importante, el método es secundario y el enfoque es opcional",
      D: "Solo se usa uno de los tres en cada investigación"
    },
    respuestaCorrecta: 'B',
    justificacion: "El enfoque es el nivel más abstracto (perspectiva filosófica), el método es el nivel intermedio (procedimiento general), y la técnica es el nivel más concreto (instrumentos específicos)."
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
    respuestaCorrecta: 'B',
    justificacion: "El enfoque cualitativo busca comprender significados, experiencias y construcciones sociales de los participantes. Es ideal para estudiar fenómenos desde la perspectiva de quienes los viven."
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
    respuestaCorrecta: 'C',
    justificacion: "El método etnográfico permite comprender culturas y grupos sociales desde su propia perspectiva, requiriendo inmersión en el contexto y técnicas cualitativas."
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
    respuestaCorrecta: 'B',
    justificacion: "Existe una relación jerárquica donde el enfoque (nivel superior) determina las opciones metodológicas disponibles, y el método (nivel intermedio) guía la selección de técnicas específicas."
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
    respuestaCorrecta: 'C',
    justificacion: "La entrevista en profundidad es una técnica (instrumento específico). Los demás son métodos: la etnografía y fenomenología son métodos cualitativos, y la investigación-acción es un método participativo."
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
    respuestaCorrecta: 'B',
    justificacion: "El método cuasi-experimental permite medir el impacto de intervenciones mediante comparaciones pre-post. Es apropiado para evaluaciones de programas sociales."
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
    respuestaCorrecta: 'B',
    justificacion: "El enfoque cuantitativo se fundamenta en el positivismo, busca la medición objetiva de fenómenos mediante datos numéricos y análisis estadístico."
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
    respuestaCorrecta: 'C',
    justificacion: "La observación participante y los grupos focales son técnicas cualitativas. Son instrumentos específicos para recoger información en investigaciones de enfoque cualitativo."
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
    respuestaCorrecta: 'C',
    justificacion: "El método investigación-acción combina la investigación con la intervención social. Es especialmente relevante para el trabajo comunitario porque integra la generación de conocimiento con la transformación social."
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
    respuestaCorrecta: 'C',
    justificacion: "El enfoque mixto integra elementos de los paradigmas cuantitativo y cualitativo. Usar encuestas (cuantitativo) junto con grupos focales (cualitativo) es característico de este enfoque."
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
    respuestaCorrecta: 'C',
    justificacion: "El enfoque tiene el nivel de abstracción más alto (filosófico), el método tiene un nivel medio (procedural), y la técnica tiene el nivel más bajo (operativo/concreto)."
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
    respuestaCorrecta: 'B',
    justificacion: "La coherencia metodológica requiere que enfoque, método y técnica se articulen de manera lógica. Las decisiones en niveles superiores condicionan las opciones disponibles en niveles inferiores."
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
    respuestaCorrecta: 'B',
    justificacion: "El método fenomenológico explora las experiencias vividas desde la subjetividad de los participantes. Es un método cualitativo centrado en comprender la esencia de las experiencias."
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
    respuestaCorrecta: 'B',
    justificacion: "Un enfoque cuantitativo favorece métodos experimentales o correlacionales, y técnicas como encuestas estandarizadas o pruebas estadísticas que permiten medición objetiva."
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
    respuestaCorrecta: 'B',
    justificacion: "La coherencia metodológica garantiza la rigurosidad científica y la validez de los resultados. Para el Trabajo Social, esto es crucial porque la investigación tiene implicaciones directas en la intervención social."
  },

  // PREGUNTAS ADICIONALES DE INTEGRACIÓN
  {
    id: 26,
    enunciado: "Un trabajador social con décadas de experiencia conoce las dinámicas comunitarias y códigos culturales del Urabá, aunque nunca ha escrito sobre estos temas. ¿Qué tipos de conocimiento está aplicando?",
    opciones: {
      A: "Conocimiento explícito y científico",
      B: "Conocimiento tácito y empírico",
      C: "Conocimiento filosófico y conceptual",
      D: "Conocimiento teológico y procedimental"
    },
    respuestaCorrecta: 'B',
    justificacion: "Combina conocimiento tácito (saber implícito desarrollado con la experiencia) y empírico (conocimiento basado en la observación directa y la vivencia en el territorio)."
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
    respuestaCorrecta: 'B',
    justificacion: "El enfoque tiene como función principal orientar la investigación desde una perspectiva filosófica, determinando la manera de concebir la realidad y el conocimiento."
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
    respuestaCorrecta: 'B',
    justificacion: "El conocimiento conceptual (teórico) se relaciona con el 'saber qué' y el 'por qué', mientras que el conocimiento procedimental (práctico) se relaciona con el 'saber cómo'."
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
    respuestaCorrecta: 'C',
    justificacion: "La encuesta estructurada es una técnica cuantitativa apropiada para medir prevalencia. Permite obtener datos numéricos de una muestra representativa de hogares."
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
    respuestaCorrecta: 'B',
    justificacion: "El carácter acumulativo del conocimiento científico significa que se construye sobre conocimientos previos. Los nuevos descubrimientos se suman y refinan el conocimiento existente."
  }
];

// Función para obtener preguntas aleatorias
export function obtenerPreguntasAleatorias(cantidad: number = 15): Pregunta[] {
  const preguntasCopia = [...bancoPreguntas];
  const preguntasSeleccionadas: Pregunta[] = [];
  
  while (preguntasSeleccionadas.length < cantidad && preguntasCopia.length > 0) {
    const indiceAleatorio = Math.floor(Math.random() * preguntasCopia.length);
    preguntasSeleccionadas.push(preguntasCopia.splice(indiceAleatorio, 1)[0]);
  }
  
  return preguntasSeleccionadas;
}

// Función para verificar respuestas
export function verificarRespuesta(
  pregunta: Pregunta,
  respuestaEstudiante: 'A' | 'B' | 'C' | 'D'
): { correcta: boolean; justificacion: string } {
  return {
    correcta: respuestaEstudiante === pregunta.respuestaCorrecta,
    justificacion: pregunta.justificacion
  };
}

// Función para calcular calificación (0 a 5)
export function calcularCalificacion(
  respuestasCorrectas: number,
  totalPreguntas: number
): number {
  return (respuestasCorrectas / totalPreguntas) * 5;
}
