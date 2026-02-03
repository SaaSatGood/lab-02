'use client'

import React, { useState, useEffect, useMemo } from 'react';
import { PHYSICS_MODULES, getIcon } from '@/constants';
import { performCalculation } from '@/utils/physicsLogic';
import { CalculationType, CalculationResult, PhysicsModule } from '@/types';
import Visualizer from '@/components/Visualizer';
import { 
  Beaker, Info, Share2, RotateCcw, 
  Settings2, Zap, LayoutDashboard, ChevronRight 
} from 'lucide-react';

const App: React.FC = () => {
  const [activeModuleId, setActiveModuleId] = useState<CalculationType>(CalculationType.VELOCITY);
  const [inputs, setInputs] = useState<Record<string, number>>({});
  const [result, setResult] = useState<CalculationResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Agrupa módulos por categoria para uma Sidebar organizada
  const groupedModules = useMemo(() => {
    return PHYSICS_MODULES.reduce((acc, mod) => {
      if (!acc[mod.category]) acc[mod.category] = [];
      acc[mod.category].push(mod);
      return acc;
    }, {} as Record<string, PhysicsModule[]>);
  }, []);

  const activeModule = useMemo(() => 
    PHYSICS_MODULES.find(m => m.id === activeModuleId) || PHYSICS_MODULES[0]
  , [activeModuleId]);

  // Sincronização inicial (URL + Defaults)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const modParam = params.get('module') as CalculationType;
    
    const targetModule = PHYSICS_MODULES.find(m => m.id === modParam) || activeModule;
    if (modParam) setActiveModuleId(targetModule.id);

    const initialInputs: Record<string, number> = {};
    targetModule.inputs.forEach(input => {
      const urlVal = params.get(input.id);
      initialInputs[input.id] = urlVal ? parseFloat(urlVal) : input.defaultValue;
    });
    setInputs(initialInputs);
  }, []);

  // Handler para troca de módulo (reset de inputs)
  const switchModule = (id: CalculationType) => {
    setActiveModuleId(id);
    const mod = PHYSICS_MODULES.find(m => m.id === id)!;
    const defaults: Record<string, number> = {};
    mod.inputs.forEach(i => defaults[i.id] = i.defaultValue);
    setInputs(defaults);
  };

  // Cálculo em Tempo Real
  useEffect(() => {
    try {
      const res = performCalculation(activeModule.id, inputs);
      setResult(res);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro no cálculo");
      setResult(null);
    }
  }, [inputs, activeModuleId]);

  const handleShare = () => {
    const params = new URLSearchParams();
    params.set('module', activeModuleId);
    Object.entries(inputs).forEach(([k, v]) => params.set(k, v.toString()));
    navigator.clipboard.writeText(`${window.location.origin}?${params.toString()}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-sans selection:bg-science-100">
      {/* Header com Efeito Glass */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-[1440px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-xl shadow-lg shadow-blue-200">
              <Beaker size={20} className="text-white" />
            </div>
            <h1 className="text-lg font-bold tracking-tight text-slate-800">
              PhysLab <span className="text-blue-600">2.0</span>
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <button onClick={handleShare} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
              {copied ? <span className="text-xs font-bold text-green-600">Copiado!</span> : <Share2 size={18} />}
            </button>
            <div className="h-6 w-[1px] bg-slate-200 mx-2 hidden sm:block" />
            <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium hover:bg-slate-800 transition-all">
              <LayoutDashboard size={16} /> Dashboard
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1440px] mx-auto p-4 lg:p-8 flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar Categorizada */}
        <aside className="lg:w-72 shrink-0 space-y-6">
          <div className="sticky top-24">
            <h3 className="text-[11px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 flex items-center gap-2 px-2">
              <Settings2 size={14} /> Laboratórios
            </h3>
            <div className="space-y-6">
              {Object.entries(groupedModules).map(([category, modules]) => (
                <div key={category} className="space-y-1">
                  <p className="text-[10px] font-bold text-slate-400/80 px-3 pb-1">{category}</p>
                  {modules.map((mod) => (
                    <button
                      key={mod.id}
                      onClick={() => switchModule(mod.id)}
                      className={`w-full group flex items-center justify-between p-3 rounded-xl border transition-all duration-200 ${
                        activeModuleId === mod.id
                          ? 'bg-white border-blue-200 shadow-sm ring-2 ring-blue-50'
                          : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg transition-colors ${
                          activeModuleId === mod.id ? mod.color + ' text-white' : 'bg-slate-200 text-slate-500'
                        }`}>
                          {getIcon(mod.iconName, 16)}
                        </div>
                        <span className={`text-sm font-semibold ${activeModuleId === mod.id ? 'text-slate-900' : 'text-slate-500'}`}>
                          {mod.title}
                        </span>
                      </div>
                      {activeModuleId === mod.id && <ChevronRight size={14} className="text-blue-400" />}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Workspace Principal */}
        <div className="flex-1 grid grid-cols-1 xl:grid-cols-2 gap-8">
          
          {/* Inputs e Configuração */}
          <div className="space-y-6">
            <section className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
              <div className="flex items-start justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900">{activeModule.title}</h2>
                  <p className="text-slate-500 text-sm mt-1">{activeModule.description}</p>
                </div>
                <button 
                  onClick={() => switchModule(activeModule.id)}
                  className="p-2 text-slate-300 hover:text-blue-600 transition-colors rounded-full hover:bg-blue-50"
                >
                  <RotateCcw size={20} />
                </button>
              </div>

              <div className="space-y-8">
                {activeModule.inputs.map((input) => (
                  <div key={input.id} className="space-y-3">
                    <div className="flex justify-between items-end">
                      <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                        <Zap size={14} className="text-amber-500" />
                        {input.label}
                      </label>
                      <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-100">
                        <input
                          type="number"
                          value={inputs[input.id] || 0}
                          onChange={(e) => setInputs({...inputs, [input.id]: parseFloat(e.target.value)})}
                          className="w-16 bg-transparent border-none text-right font-mono font-bold text-blue-700 outline-none"
                        />
                        <span className="text-[10px] font-bold text-slate-400 uppercase pr-1">{input.unit}</span>
                      </div>
                    </div>
                    <input
                      type="range"
                      min={input.min} max={input.max} step={input.step}
                      value={inputs[input.id] || input.min}
                      onChange={(e) => setInputs({...inputs, [input.id]: parseFloat(e.target.value)})}
                      className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Presets de Mundo Real */}
            <div className="grid grid-cols-3 gap-3">
              {activeModule.presets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => setInputs(preset.values)}
                  className="flex flex-col items-center p-4 bg-white border border-slate-100 rounded-2xl hover:border-blue-400 hover:shadow-lg transition-all group"
                >
                  <span className="text-2xl group-hover:scale-110 transition-transform">{preset.emoji}</span>
                  <span className="text-[10px] font-bold text-slate-400 mt-2 uppercase text-center">{preset.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Resultados e Visualização */}
          <div className="space-y-6 flex flex-col">
            {/* Card Multímetro Digital */}
            <section className="bg-slate-900 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-2xl">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[80px] -mr-32 -mt-32" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-center mb-6">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.2em]">Cálculo em Tempo Real</span>
                  <div className="flex gap-1">
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <div className="h-1.5 w-1.5 rounded-full bg-emerald-500/40" />
                  </div>
                </div>
                
                <div className="flex items-baseline gap-4">
                  <span className="text-7xl font-black tracking-tighter tabular-nums bg-gradient-to-b from-white to-slate-400 bg-clip-text text-transparent leading-none">
                    {result ? result.value.toLocaleString('pt-BR', { maximumFractionDigits: 2 }) : '0.00'}
                  </span>
                  <span className="text-xl font-medium text-blue-400">{result?.unit}</span>
                </div>

                <div className="mt-10 pt-6 border-t border-white/10 flex justify-between items-center">
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Fórmula: {activeModule.formulaDisplay}</p>
                  {error && <span className="text-[10px] bg-red-500/20 text-red-400 px-2 py-1 rounded font-bold">ERROR</span>}
                </div>
              </div>
            </section>

            {/* Visualizer Area */}
            <section className="flex-1 bg-white rounded-[2rem] border border-slate-200 overflow-hidden flex flex-col shadow-sm min-h-[350px]">
              <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
                <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Gráfico de Comportamento</h3>
              </div>
              <div className="flex-1 relative">
                <Visualizer module={activeModule} inputs={inputs} result={result?.value || 0} />
              </div>
            </section>

            {/* Hint Box */}
            <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-5 flex gap-4">
              <div className="bg-white p-2 rounded-xl shadow-sm self-start">
                <Info className="text-blue-600" size={18} />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-blue-900 uppercase tracking-wider">Explicação Técnica</p>
                <p className="text-sm text-blue-800/80 leading-relaxed">{activeModule.explanation}</p>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default App;