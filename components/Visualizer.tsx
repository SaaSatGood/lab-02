import React, { useMemo } from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceDot,
  Label
} from 'recharts';
import { CalculationType, PhysicsModule } from '../types';

interface VisualizerProps {
  module: PhysicsModule;
  inputs: Record<string, number>;
  result: number;
}

const Visualizer: React.FC<VisualizerProps> = ({ module, inputs, result }) => {
  
  // Generate data points based on the primary variable of the equation
  const chartData = useMemo(() => {
    const data = [];
    
    // Determine which variable to vary for the graph
    // We usually vary the second parameter or the most impactful one
    let steps = 10;
    let range = 2; // Multiplier for the range

    if (module.id === CalculationType.KINETIC_ENERGY) {
      // E vs v (Exponential)
      const m = inputs['mass'] || 0;
      const vCurrent = inputs['velocity'] || 0;
      const maxV = vCurrent === 0 ? 10 : vCurrent * range;
      
      for (let i = 0; i <= steps; i++) {
        const v = (maxV / steps) * i;
        data.push({
          x: parseFloat(v.toFixed(1)), // Velocity
          y: parseFloat((0.5 * m * v * v).toFixed(1)), // Energy
          isCurrent: Math.abs(v - vCurrent) < 0.1
        });
      }
      return { data, xLabel: 'Velocidade (m/s)', yLabel: 'Energia (J)' };
    } 
    else if (module.id === CalculationType.VELOCITY) {
       // v vs t (Inverse if distance constant) or d vs t (Linear if v constant). 
       // Let's show Distance vs Time (Linear) for constant velocity calculated
       const tCurrent = inputs['time'] || 1;
       const vCalculated = result; // speed
       const maxT = tCurrent * range;

       for (let i = 0; i <= steps; i++) {
         const t = (maxT / steps) * i;
         data.push({
           x: parseFloat(t.toFixed(1)),
           y: parseFloat((vCalculated * t).toFixed(1)),
           isCurrent: Math.abs(t - tCurrent) < 0.1
         });
       }
       return { data, xLabel: 'Tempo (s)', yLabel: 'Distância (m)' };
    }
    else if (module.id === CalculationType.ACCELERATION) {
       // v vs t (Linear)
       const tCurrent = inputs['time'] || 1;
       const aCalculated = result;
       const maxT = tCurrent * range;

       for (let i = 0; i <= steps; i++) {
         const t = (maxT / steps) * i;
         data.push({
           x: parseFloat(t.toFixed(1)),
           y: parseFloat((aCalculated * t).toFixed(1)), // Velocity gained
           isCurrent: Math.abs(t - tCurrent) < 0.1
         });
       }
       return { data, xLabel: 'Tempo (s)', yLabel: 'Velocidade (m/s)' };
    }
    else if (module.id === CalculationType.FRICTION) {
      // F vs N (Linear)
      const nCurrent = inputs['normal_force'] || 0;
      const mu = inputs['mu'] || 0;
      const maxN = nCurrent === 0 ? 100 : nCurrent * range;

      for (let i = 0; i <= steps; i++) {
        const n = (maxN / steps) * i;
        data.push({
          x: parseFloat(n.toFixed(1)),
          y: parseFloat((mu * n).toFixed(1)),
          isCurrent: Math.abs(n - nCurrent) < 1
        });
      }
      return { data, xLabel: 'Força Normal (N)', yLabel: 'Atrito (N)' };
    }
    else if (module.id === CalculationType.MOMENTUM) {
      // p vs v (Linear)
      const vCurrent = inputs['velocity'] || 0;
      const m = inputs['mass'] || 0;
      const maxV = vCurrent === 0 ? 10 : vCurrent * range;

      for (let i = 0; i <= steps; i++) {
        const v = (maxV / steps) * i;
        data.push({
          x: parseFloat(v.toFixed(1)),
          y: parseFloat((m * v).toFixed(1)),
          isCurrent: Math.abs(v - vCurrent) < 0.1
        });
      }
      return { data, xLabel: 'Velocidade (m/s)', yLabel: 'Momento' };
    }

    return { data: [], xLabel: 'x', yLabel: 'y' };
  }, [module.id, inputs, result]);

  // Find current point for ReferenceDot
  const currentPoint = chartData.data.find(d => d.isCurrent) || chartData.data[chartData.data.length / 2];

  return (
    <div className="w-full h-64 mt-4 bg-white rounded-lg p-4 shadow-sm border border-slate-200">
      <h3 className="text-sm font-semibold text-slate-500 mb-2">Visualização da Relação</h3>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData.data} margin={{ top: 5, right: 20, bottom: 20, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
          <XAxis dataKey="x" stroke="#64748b" fontSize={12}>
            <Label value={chartData.xLabel} offset={0} position="insideBottom" fill="#64748b" />
          </XAxis>
          <YAxis stroke="#64748b" fontSize={12}>
            <Label value={chartData.yLabel} angle={-90} position="insideLeft" fill="#64748b" />
          </YAxis>
          <Tooltip 
            contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
          />
          <Line 
            type="monotone" 
            dataKey="y" 
            stroke="#0ea5e9" 
            strokeWidth={3} 
            dot={false}
            activeDot={{ r: 8 }} 
          />
          {currentPoint && (
             <ReferenceDot x={currentPoint.x} y={currentPoint.y} r={6} fill="#ef4444" stroke="white" />
          )}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Visualizer;