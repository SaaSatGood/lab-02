import React from 'react';
import { CalculationType, PhysicsModule } from './types';
import { Activity, Wind, Anchor, Zap, Send } from 'lucide-react';

export const PHYSICS_MODULES: PhysicsModule[] = [
  {
    id: CalculationType.VELOCITY,
    title: "Velocidade Média",
    category: "Cinemática",
    description: "Mede a rapidez do deslocamento.",
    formulaDisplay: "v = Δs / Δt",
    renderDynamicFormula: (inputs) => `v = ${inputs['distance'] || 0} / ${inputs['time'] || 1}`,
    color: "bg-blue-500",
    iconName: "Wind",
    explanation: "A velocidade conecta o espaço percorrido com o tempo gasto. Se você dobrar a distância no mesmo tempo, sua velocidade dobra.",
    presets: [
      { label: "Caminhada", emoji: "🚶", description: "Passo normal", values: { distance: 50, time: 40 } },
      { label: "Carro Urbano", emoji: "🚗", description: "Trânsito leve", values: { distance: 1000, time: 60 } },
      { label: "Trem Bala", emoji: "🚄", description: "Alta velocidade", values: { distance: 5000, time: 60 } }
    ],
    inputs: [
      { id: 'distance', label: 'Distância (Δs)', unit: 'm', placeholder: 'Ex: 100', defaultValue: 100, min: 0, max: 1000, step: 10 },
      { id: 'time', label: 'Tempo (Δt)', unit: 's', placeholder: 'Ex: 10', defaultValue: 10, min: 1, max: 200, step: 1 },
    ]
  },
  {
    id: CalculationType.ACCELERATION,
    title: "Aceleração Média",
    category: "Cinemática",
    description: "Quão rápido a velocidade muda.",
    formulaDisplay: "a = Δv / Δt",
    renderDynamicFormula: (inputs) => `a = ${inputs['delta_v'] || 0} / ${inputs['time'] || 1}`,
    color: "bg-red-500",
    iconName: "Activity",
    explanation: "Aceleração é o que você sente quando um carro arranca ou freia. Aceleração constante aumenta a velocidade a cada segundo.",
    presets: [
      { label: "Arrancada Suave", emoji: "🚲", description: "Bicicleta", values: { delta_v: 5, time: 10 } },
      { label: "Carro Esportivo", emoji: "🏎️", description: "0 a 100 km/h", values: { delta_v: 27, time: 3 } },
      { label: "Foguete", emoji: "🚀", description: "Decolagem", values: { delta_v: 500, time: 20 } }
    ],
    inputs: [
      { id: 'delta_v', label: 'Variação Vel. (Δv)', unit: 'm/s', placeholder: 'Ex: 20', defaultValue: 20, min: 0, max: 100, step: 1 },
      { id: 'time', label: 'Tempo (Δt)', unit: 's', placeholder: 'Ex: 5', defaultValue: 5, min: 1, max: 60, step: 0.5 },
    ]
  },
  {
    id: CalculationType.FRICTION,
    title: "Força de Atrito",
    category: "Dinâmica",
    description: "Resistência entre superfícies.",
    formulaDisplay: "F = μ · N",
    renderDynamicFormula: (inputs) => `F = ${inputs['mu'] || 0} · ${inputs['normal_force'] || 0}`,
    color: "bg-orange-500",
    iconName: "Anchor",
    explanation: "O atrito depende do material (coeficiente μ) e do peso (Normal). É o que impede você de escorregar no chão.",
    presets: [
      { label: "Gelo", emoji: "⛸️", description: "Baixo atrito", values: { mu: 0.05, normal_force: 700 } },
      { label: "Tênis no Asfalto", emoji: "👟", description: "Atrito médio", values: { mu: 0.6, normal_force: 700 } },
      { label: "Pneu de Borracha", emoji: "🛞", description: "Alto atrito", values: { mu: 0.9, normal_force: 4000 } }
    ],
    inputs: [
      { id: 'mu', label: 'Coeficiente (μ)', unit: '', placeholder: '0.0 a 1.0', defaultValue: 0.5, min: 0, max: 1.5, step: 0.05 },
      { id: 'normal_force', label: 'Força Normal (N)', unit: 'N', placeholder: 'Ex: 100', defaultValue: 100, min: 0, max: 5000, step: 50 },
    ]
  },
  {
    id: CalculationType.KINETIC_ENERGY,
    title: "Energia Cinética",
    category: "Energia",
    description: "Energia do movimento.",
    formulaDisplay: "E = ½ · m · v²",
    renderDynamicFormula: (inputs) => `E = 0.5 · ${inputs['mass'] || 0} · (${inputs['velocity'] || 0})²`,
    color: "bg-purple-500",
    iconName: "Zap",
    explanation: "A velocidade tem impacto quadrático! Se você dobra a velocidade, a energia multiplica por 4.",
    presets: [
      { label: "Bola de Tênis", emoji: "🎾", description: "Saque rápido", values: { mass: 0.06, velocity: 50 } },
      { label: "Corredor", emoji: "🏃", description: "Sprint", values: { mass: 80, velocity: 10 } },
      { label: "Carro", emoji: "🚗", description: "60 km/h", values: { mass: 1500, velocity: 16 } }
    ],
    inputs: [
      { id: 'mass', label: 'Massa (m)', unit: 'kg', placeholder: 'Ex: 10', defaultValue: 10, min: 0.1, max: 2000, step: 1 },
      { id: 'velocity', label: 'Velocidade (v)', unit: 'm/s', placeholder: 'Ex: 15', defaultValue: 15, min: 0, max: 200, step: 1 },
    ]
  },
  {
    id: CalculationType.MOMENTUM,
    title: "Momento Linear",
    category: "Dinâmica",
    description: "Quantidade de movimento.",
    formulaDisplay: "p = m · v",
    renderDynamicFormula: (inputs) => `p = ${inputs['mass'] || 0} · ${inputs['velocity'] || 0}`,
    color: "bg-emerald-500",
    iconName: "Send",
    explanation: "Define o quão difícil é parar um objeto. Um caminhão lento pode ter o mesmo momento que uma bala rápida.",
    presets: [
      { label: "Boliche", emoji: "🎳", description: "Strike", values: { mass: 7, velocity: 8 } },
      { label: "Futebol", emoji: "⚽", description: "Chute forte", values: { mass: 0.45, velocity: 30 } },
      { label: "Caminhão", emoji: "🚛", description: "Lento e pesado", values: { mass: 5000, velocity: 5 } }
    ],
    inputs: [
      { id: 'mass', label: 'Massa (m)', unit: 'kg', placeholder: 'Ex: 1000', defaultValue: 1000, min: 1, max: 10000, step: 10 },
      { id: 'velocity', label: 'Velocidade (v)', unit: 'm/s', placeholder: 'Ex: 20', defaultValue: 20, min: 0, max: 100, step: 1 },
    ]
  }
];

export const getIcon = (name: string, size: number = 24, className: string = "") => {
  const props = { size, className };
  switch (name) {
    case 'Wind': return <Wind {...props} />;
    case 'Activity': return <Activity {...props} />;
    case 'Anchor': return <Anchor {...props} />;
    case 'Zap': return <Zap {...props} />;
    case 'Send': return <Send {...props} />;
    default: return <Activity {...props} />;
  }
};