import type { LocalizedToolPack } from '@lib/i18n/types';

export const pack: LocalizedToolPack = {
  "name": "Calculadora de Ritmo de Carrera",
  "seoTitle": "Calculadora de Ritmo de Carrera - Min/km y Tiempos",
  "description": "Convierte distancia y tiempo en ritmo por kilómetro y milla, velocidad y tiempos estimados de 5K, 10K, media maratón y maratón con Riegel.",
  "tagline": "Ritmo por km y milla, más predicciones para 5K, 10K y maratón.",
  "craft": {
    "solves": "Predecir un maratón desde un 5K extrapola ocho veces la distancia real; advertimos hasta dónde llega la fiabilidad del modelo de Riegel."
  },
  "guide": {
    "title": "Ritmo de carrera y predicción Riegel",
    "description": "Diferencia entre ritmo y velocidad, cómo predice Riegel carreras más largas y hasta qué distancia confiar en el cálculo."
  },
  "fields": {
    "unit": {
      "label": "Unidad de distancia",
      "options": {
        "km": "Kilómetros",
        "mi": "Millas"
      }
    },
    "distance": {
      "label": "Distancia",
      "help": "Cuánto corriste en la unidad seleccionada arriba."
    },
    "hours": {
      "label": "Horas"
    },
    "minutes": {
      "label": "Minutos"
    },
    "seconds": {
      "label": "Segundos"
    }
  },
  "ui": {
    "emptyText": "Introduce la distancia recorrida y el tiempo empleado para ver tu ritmo, velocidad y marcas previstas.",
    "engine": {
      "errEnterTpl": "Introduce {label} para calcular.",
      "errNotNumberTpl": "{label} debe ser un número.",
      "errMinTpl": "{label} no puede ser menor que {min}.",
      "errMaxTpl": "{label} no puede ser mayor que {max}.",
      "errPositiveTpl": "{label} debe ser mayor que cero.",
      "errChooseTpl": "Elige {label}.",
      "fieldUnit": "una unidad de distancia",
      "fieldDistance": "la distancia",
      "fieldHours": "las horas",
      "fieldMinutes": "los minutos",
      "fieldSeconds": "los segundos",
      "errDistZero": "Introduce una distancia mayor que cero para calcular el ritmo.",
      "errTimeZero": "Introduce el tiempo empleado en horas, minutos y segundos.",
      "raceLabels": {
        "5k": "5K",
        "10k": "10K",
        "half": "Media maratón",
        "full": "Maratón"
      },
      "heroLabel": "Ritmo",
      "heroNoteTpl": "{d} {u} en {dur}",
      "cardPaceMi": "Ritmo por milla",
      "cardPaceKm": "Ritmo por kilómetro",
      "cardSpeed": "Velocidad",
      "predRaceTpl": "Previsto en {race}",
      "insSummaryTpl": "Recorrer {d} {u} en {dur} equivale a {perKm} /km o {perMi} /mi a {kmh} km/h.",
      "insMarathonTpl": "El modelo de Riegel sitúa un maratón cerca de {marathon} con este esfuerzo. Asume entrenamiento específico para la distancia.",
      "insRiegelTpl": "La fórmula eleva el cociente de distancias a {exp}, reflejando el descenso natural del ritmo. Es más fiable hasta unas tres veces la distancia corrida.",
      "decHr": "Ajustar zonas cardíacas para entrenar estos ritmos",
      "decTdee": "Comprobar calorías quemadas con tu actividad",
      "decMove": "Registrar cuánto te moviste hoy",
      "vizTitle": "Tiempos previstos de carrera en minutos",
      "vizDescTpl": "Desde {d} {u} en {dur}, con el modelo de resistencia de Riegel.",
      "asmUnit": "Unidad de distancia",
      "valKm": "kilómetros",
      "valMi": "millas",
      "asmModel": "Modelo predictivo",
      "valModelTpl": "Riegel, exponente {exp}",
      "asmTerrain": "Terreno",
      "valTerrain": "llano y ritmo uniforme en todo el recorrido",
      "q1": "¿Cómo se calcula el ritmo de carrera?",
      "q2": "¿Cuál es un buen ritmo en 5K?",
      "q3": "¿Un 5K predice mi tiempo en maratón?",
      "explanation": "El ritmo es tiempo dividido entre distancia (min/km o min/mi); la velocidad es su inverso (km/h o mph). Las predicciones usan la fórmula de Riegel con exponente 1,06 asumiendo terreno llano, esfuerzo uniforme y entrenamiento específico."
    }
  },
  "knowledge": {
    "summary": "Convierte distancia y marca en ritmo por km y milla, velocidad y predicciones de 5K, 10K, media maratón y maratón.",
    "useCases": [
      "Definir el ritmo objetivo de una carrera desde un test reciente.",
      "Convertir la velocidad de la cinta de correr en minutos por kilómetro.",
      "Contrastar un objetivo de maratón frente a tu marca actual de 10K."
    ],
    "mistakes": [
      "Extrapolar un maratón desde un 5K sin base específica de tiradas largas.",
      "Usar un recorrido en bajada o mal medido como referencia plana.",
      "Tomar el ritmo de un solo kilómetro rápido como ritmo sostenible de carrera."
    ]
  },
  "faqs": [
    {
      "id": "running-pace-calculator-faq-1",
      "question": "¿Cómo calculo el ritmo de carrera?",
      "answer": "Divide el tiempo total entre la distancia. Por ejemplo, 5 km en 25 minutos son 5:00/km (8:03/milla). La calculadora devuelve ambos sistemas al instante."
    },
    {
      "id": "running-pace-calculator-faq-2",
      "question": "¿Qué diferencia hay entre ritmo y velocidad?",
      "answer": "Son dos caras del mismo cálculo. El ritmo mide tiempo por distancia (menor es más rápido); la velocidad mide distancia por tiempo en km/h o mph (mayor es más rápido). 5:00/km equivale a 12 km/h."
    },
    {
      "id": "running-pace-calculator-faq-3",
      "question": "¿Un 5K predice mi maratón?",
      "answer": "Da una referencia aproximada, pero con reservas. Riegel funciona bien hasta unas tres veces la distancia corrida. Un maratón multiplica por ocho un 5K y exige adaptación específica de resistencia."
    },
    {
      "id": "running-pace-calculator-faq-4",
      "question": "¿Cuál es un buen ritmo en 5K?",
      "answer": "Como referencia general: 30 min (6:00/km) es un tiempo popular sólido; 25 min (5:00/km) destaca en corredores recreativos; bajar de 20 min (4:00/km) ya es nivel competitivo de club."
    },
    {
      "id": "running-pace-calculator-faq-5",
      "question": "¿Por qué baja el ritmo previsto en distancias largas?",
      "answer": "Porque mantener la velocidad cuesta más con la duración. El exponente 1,06 de Riegel refleja ese desgaste real al duplicar o cuadruplicar distancia."
    },
    {
      "id": "running-pace-calculator-faq-6",
      "question": "¿Cambian el resultado las cuestas y el viento?",
      "answer": "Sí. El modelo asume asfalto llano y ritmo parejo. Una marca cuesta abajo infla todas las predicciones siguientes."
    }
  ]
};
