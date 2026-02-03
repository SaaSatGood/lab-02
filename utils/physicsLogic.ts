import { CalculationType, CalculationResult } from '@/types';

/**
 * Calcula Velocidade Média
 * v = Δs / Δt
 */
export const calculateVelocity = (distance: number, time: number): CalculationResult => {
  if (time === 0) throw new Error("O tempo não pode ser zero.");
  const value = distance / time;
  return {
    value: parseFloat(value.toFixed(2)),
    unit: 'm/s',
    steps: [
      `Δs (distância) = ${distance} m`,
      `Δt (tempo) = ${time} s`,
      `v = ${distance} / ${time} = ${value.toFixed(2)}`
    ]
  };
};

/**
 * Calcula Aceleração Média
 * a = Δv / Δt
 */
export const calculateAcceleration = (deltaV: number, time: number): CalculationResult => {
  if (time === 0) throw new Error("O tempo não pode ser zero.");
  const value = deltaV / time;
  return {
    value: parseFloat(value.toFixed(2)),
    unit: 'm/s²',
    steps: [
      `Δv (variação vel.) = ${deltaV} m/s`,
      `Δt (tempo) = ${time} s`,
      `a = ${deltaV} / ${time} = ${value.toFixed(2)}`
    ]
  };
};

/**
 * Calcula Força de Atrito
 * F = μ · N
 */
export const calculateFriction = (mu: number, normalForce: number): CalculationResult => {
  const value = mu * normalForce;
  return {
    value: parseFloat(value.toFixed(2)),
    unit: 'N',
    steps: [
      `μ (coeficiente) = ${mu}`,
      `N (Força Normal) = ${normalForce} N`,
      `F = ${mu} · ${normalForce} = ${value.toFixed(2)}`
    ]
  };
};

/**
 * Calcula Energia Cinética
 * E = (m · v²) / 2
 */
export const calculateKineticEnergy = (mass: number, velocity: number): CalculationResult => {
  const value = 0.5 * mass * Math.pow(velocity, 2);
  return {
    value: parseFloat(value.toFixed(2)),
    unit: 'J',
    steps: [
      `m (massa) = ${mass} kg`,
      `v (velocidade) = ${velocity} m/s`,
      `E = 0.5 · ${mass} · (${velocity})²`,
      `E = 0.5 · ${mass} · ${Math.pow(velocity, 2).toFixed(2)} = ${value.toFixed(2)}`
    ]
  };
};

/**
 * Calcula Momento Linear (Quantidade de Movimento)
 * p = m · v
 */
export const calculateMomentum = (mass: number, velocity: number): CalculationResult => {
  const value = mass * velocity;
  return {
    value: parseFloat(value.toFixed(2)),
    unit: 'kg·m/s',
    steps: [
      `m (massa) = ${mass} kg`,
      `v (velocidade) = ${velocity} m/s`,
      `p = ${mass} · ${velocity} = ${value.toFixed(2)}`
    ]
  };
};

export const performCalculation = (type: CalculationType, inputs: Record<string, number>): CalculationResult => {
  switch (type) {
    case CalculationType.VELOCITY:
      return calculateVelocity(inputs['distance'], inputs['time']);
    case CalculationType.ACCELERATION:
      return calculateAcceleration(inputs['delta_v'], inputs['time']);
    case CalculationType.FRICTION:
      return calculateFriction(inputs['mu'], inputs['normal_force']);
    case CalculationType.KINETIC_ENERGY:
      return calculateKineticEnergy(inputs['mass'], inputs['velocity']);
    case CalculationType.MOMENTUM:
      return calculateMomentum(inputs['mass'], inputs['velocity']);
    default:
      throw new Error("Tipo de cálculo desconhecido");
  }
};