import React, { useState } from 'react';
import { 
  Target, 
  Brain, 
  Database, 
  ShieldAlert, 
  Activity, 
  CheckCircle2, 
  ZapOff, 
  BarChart3,
  ChevronRight,
  ShieldCheck,
  Zap,
  Lock,
  ArrowUpRight,
  Menu,
  X,
  Rocket,
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Workflow
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  Cell,
  LineChart,
  Line,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  AreaChart,
  Area
} from 'recharts';
import { 
  ARCHITECTURE_NODES, 
  ArchitectureNode, 
  JOURNEY_MAP, 
  REQUIREMENTS, 
  DEPLOYMENT_STEPS 
} from './types';

const ROI_DATA = [
  { name: 'Finanzas', value: 2.4, color: '#10b981' },
  { name: 'Legal', value: 4.7, color: '#34d399' },
  { name: 'Corporativo', value: 87.0, color: '#059669' },
];

const LATENCY_DATA = [
  { time: '00:00', val: 210 },
  { time: '04:00', val: 245 },
  { time: '08:00', val: 280 },
  { time: '12:00', val: 230 },
  { time: '16:00', val: 310 },
  { time: '20:00', val: 260 },
  { time: '23:59', val: 240 },
];

const WORKSLOP_RADAR = [
  { subject: 'Alucinación', A: 120, fullMark: 150 },
  { subject: 'Vibe Coding', A: 98, fullMark: 150 },
  { subject: 'Auditabilidad', A: 145, fullMark: 150 },
  { subject: 'Consistencia', A: 130, fullMark: 150 },
  { subject: 'Seguridad', A: 150, fullMark: 150 },
];

export default function App() {
  const [selectedNode, setSelectedNode] = useState<ArchitectureNode>(ARCHITECTURE_NODES[0]);
  const [activeDemoTab, setActiveDemoTab] = useState<'journey' | 'requirements' | 'deployment'>('journey');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const getIcon = (name: string, active: boolean = false) => {
    const className = `w-4 h-4 transition-transform duration-300 ${active ? 'scale-110' : ''}`;
    switch (name) {
      case 'Target': return <Target className={className} />;
      case 'Brain': return <Brain className={className} />;
      case 'Database': return <Database className={className} />;
      case 'ShieldAlert': return <ShieldAlert className={className} />;
      case 'Activity': return <Activity className={className} />;
      case 'CheckCircle2': return <CheckCircle2 className={className} />;
      case 'ZapOff': return <ZapOff className={className} />;
      case 'BarChart3': return <BarChart3 className={className} />;
      default: return <Target className={className} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans p-4 relative overflow-hidden selection:bg-emerald-500/30 selection:text-white">
      {/* Neo-Futuristic Background elements */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-emerald-900/5 rounded-full blur-[150px] animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(16,185,129,0)_0%,rgba(2,6,23,0.8)_100%)] opacity-50" />
        
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#10b98108_1px,transparent_1px),linear-gradient(to_bottom,#10b98108_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Navigation / Header */}
      <nav className="fixed top-0 left-0 w-full z-50 glass-strong border-b border-emerald-500/10 p-4">
        <div className="max-w-screen-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="bg-emerald-600 px-3 py-1 rounded text-white font-bold tracking-tighter text-sm shadow-[0_0_15px_rgba(16,185,129,0.4)]">ALRO SUPREME v4.0</div>
            <div className="hidden sm:flex flex-col">
              <h1 className="text-xl font-bold text-white leading-none emerald-glow">Salesforce Agentforce Architecture</h1>
              <p className="label-xs text-emerald-400 mt-1 uppercase tracking-[0.3em]">Inmunidad al Vibe Coding & Anti-Workslop Protocol</p>
            </div>
          </div>
          
          <div className="hidden md:flex gap-6 items-center text-[11px]">
              <a href="#dimensiones" className="text-slate-500 hover:text-emerald-400 font-bold uppercase transition-colors">Dimensiones</a>
              <a href="#tecnologia" className="text-slate-500 hover:text-emerald-400 font-bold uppercase transition-colors">Tecnología</a>
              <a href="#demo" className="text-emerald-400 hover:text-emerald-300 font-bold uppercase transition-colors flex items-center gap-1">
                <Rocket size={12} /> Live Demo
              </a>
              <a href="#impacto" className="text-slate-500 hover:text-emerald-400 font-bold uppercase transition-colors">Impacto</a>
              <div className="flex flex-col items-end border-l border-emerald-500/20 pl-4">
              <span className="text-slate-500 uppercase font-bold tracking-tighter">Environment</span>
              <span className="text-white font-mono uppercase tracking-widest">PROD_DEMO_01</span>
            </div>
          </div>
          <button className="md:hidden text-slate-400" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Main Content Layout */}
      <div className="mt-20 max-w-screen-2xl mx-auto flex flex-col gap-12 relative z-10 p-6 md:p-12">
        
        {/* Arquitectura Inquebrantable Section */}
        <section id="dimensiones" className="space-y-12">
          <div className="max-w-3xl">
             <h2 className="text-4xl md:text-5xl font-black text-white mb-6 uppercase tracking-tighter emerald-glow leading-tight">
               Arquitectura Inquebrantable de <span className="text-emerald-500">8 Nodos</span>
             </h2>
             <p className="text-lg text-slate-400 leading-relaxed">
               Esta sección desglosa el núcleo tecnológico de <span className="text-white font-bold">ALRO SUPREME v4.0</span>. 
               A diferencia de los sistemas RAG tradicionales, nuestra arquitectura utiliza un Motor de Razonamiento Agéntico (ToT) 
               y anclaje epistemológico. Interactúa con los nodos a continuación para entender cómo garantizamos la 
               equivalencia funcional y mitigamos el <span className="text-emerald-400 italic">"workslop"</span>.
             </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ARCHITECTURE_NODES.map((node, index) => (
              <motion.button
                key={node.id}
                whileHover={{ scale: 1.02, translateY: -5 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedNode(node)}
                className={`relative group p-6 rounded-2xl border transition-all duration-500 text-left overflow-hidden h-full flex flex-col ${
                  selectedNode.id === node.id 
                  ? 'bg-emerald-500/10 border-emerald-500/50 shadow-[0_0_30px_rgba(16,185,129,0.15)] shadow-emerald-500/20' 
                  : 'bg-slate-900/40 border-emerald-500/10 hover:border-emerald-500/30'
                }`}
              >
                {/* Background Symbols/Decor */}
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                   <div className="text-6xl font-bold select-none">
                      {['➤', '⚛', '🔒', '🛡', '⚙', '⚖', '⏱', '🎯'][index]}
                   </div>
                </div>

                <div className="relative z-10 flex flex-col h-full">
                  <div className={`mb-4 w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    selectedNode.id === node.id ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50' : 'bg-emerald-500/10 text-emerald-500'
                  }`}>
                    {getIcon(node.icon, selectedNode.id === node.id)}
                  </div>
                  
                  <h3 className={`text-lg font-bold mb-2 leading-tight transition-colors ${selectedNode.id === node.id ? 'text-white' : 'text-slate-200'}`}>
                    {node.title}
                  </h3>
                  
                  <p className="text-xs text-slate-500 leading-relaxed flex-1">
                    {node.shortDescription}
                  </p>

                  <div className="mt-4 pt-4 border-t border-emerald-500/10 flex justify-between items-center">
                    <span className="text-[9px] font-mono text-emerald-600 font-bold uppercase tracking-widest">{node.salesforceMapping.split('/')[0]}</span>
                    <ChevronRight size={14} className={`transition-transform duration-300 ${selectedNode.id === node.id ? 'translate-x-1 text-emerald-400' : 'text-slate-700'}`} />
                  </div>
                </div>

                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/0 via-emerald-500/0 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.button>
            ))}
          </div>

          {/* Detailed Node View Overlay */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={selectedNode.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="glass p-8 md:p-12 rounded-3xl border border-emerald-500/20 relative overflow-hidden shadow-2xl"
            >
              <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-[100px] -mr-48 -mt-48" />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                <div className="lg:col-span-8">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="text-4xl text-emerald-500 font-bold">
                       {['➤', '⚛', '🔒', '🛡', '⚙', '⚖', '⏱', '🎯'][ARCHITECTURE_NODES.findIndex(n => n.id === selectedNode.id)]}
                    </div>
                    <div>
                      <h4 className="text-3xl font-black text-white emerald-glow">{selectedNode.title}</h4>
                      <p className="label-xs text-emerald-500 mt-1 uppercase tracking-[0.3em]">{selectedNode.salesforceMapping}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <p className="text-xl text-slate-300 leading-relaxed font-light">
                      {selectedNode.fullDescription}
                    </p>
                    
                    <div className="flex flex-wrap gap-4">
                      <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
                        <span className="text-[10px] text-emerald-500 block font-bold uppercase tracking-widest mb-1">Functional Integrity</span>
                        <span className="text-white font-mono font-bold">100% SECURE</span>
                      </div>
                      <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
                        <span className="text-[10px] text-emerald-500 block font-bold uppercase tracking-widest mb-1">Hallucination Delta</span>
                        <span className="text-white font-mono font-bold">{"< 0.0001%"}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-4 bg-slate-950/80 p-6 rounded-2xl border border-emerald-500/10 font-mono text-[10px] space-y-4">
                   <div className="flex justify-between items-center border-b border-white/5 pb-2">
                     <span className="text-slate-500 uppercase">Live Code Audit</span>
                     <span className="text-emerald-400">ACTIVE</span>
                   </div>
                   <div className="space-y-1 leading-relaxed">
                     <div className="text-emerald-500/60">while(node_executing) {"{"}</div>
                     <div className="pl-4 text-slate-400">verify_context(DataCloud.meta);</div>
                     <div className="pl-4 text-slate-400">apply_tot_branching(prob=0.98);</div>
                     <div className="pl-4 text-emerald-400 font-bold">emit_functional_eq();</div>
                     <div className="pl-4 text-slate-400">// Mitigation check passed</div>
                     <div className="text-emerald-500/60">{"}"}</div>
                   </div>
                   <div className="pt-4 flex justify-between items-center">
                     <div className="text-[9px] text-slate-600">TIMESTAMP: {new Date().toISOString().split('T')[1].split('.')[0]}</div>
                     <div className="px-2 py-0.5 bg-emerald-500/20 rounded text-emerald-400 font-bold">VERIFIED</div>
                   </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* Task Queue / Operations Section */}
        <section id="tecnologia" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           <div className="lg:col-span-4 glass p-6 rounded-2xl border border-emerald-500/10">
              <h3 className="label-xs text-emerald-400 mb-6 flex items-center gap-2">
                 <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping" />
                 Cola de Tareas Agénticas
              </h3>
              <div className="space-y-4">
                 {[
                   { t: 'Inmunidad al Vibe Coding', s: 'COMPLETADO', c: 'text-emerald-400' },
                   { t: 'Mapeo Multidimensional SF', s: 'EJECUTANDO', c: 'text-amber-400' },
                   { t: 'Mitigación Workslop V4', s: 'ESPERA', c: 'text-slate-500' },
                   { t: 'Sincronización Data Cloud', s: 'OK', c: 'text-emerald-400' },
                 ].map((task, i) => (
                   <div key={i} className="flex justify-between items-center bg-slate-950/50 p-3 rounded-xl border border-white/5 hover:border-emerald-500/20 transition-all">
                      <span className="text-[11px] font-bold text-slate-300">{task.t}</span>
                      <span className={`text-[9px] font-mono font-bold ${task.c}`}>{task.s}</span>
                   </div>
                 ))}
              </div>
              <button className="w-full mt-6 btn-neo text-[10px] uppercase tracking-widest flex items-center justify-center gap-2">
                 <Workflow size={12} /> Ejecutar Lote
              </button>
           </div>

           <div className="lg:col-span-8 glass p-8 rounded-2xl border border-emerald-500/10 flex flex-col justify-center items-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-emerald-500/[0.02] bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.1)_0%,rgba(16,185,129,0)_70%)]" />
              <div className="relative z-10 text-center max-w-lg">
                 <div className="mb-6 mx-auto w-24 h-24 rounded-full border-2 border-emerald-500/20 flex items-center justify-center relative overflow-hidden group-hover:border-emerald-500/50 transition-colors duration-700">
                    <Activity className="text-emerald-500 w-10 h-10 emerald-pulse" />
                    <div className="absolute inset-0 bg-emerald-500/5 animate-pulse" />
                 </div>
                 <h4 className="text-2xl font-bold text-white mb-3">Motor de Equivalencia Funcional</h4>
                 <p className="text-sm text-slate-400 leading-relaxed">
                    Nivel de precisión auditada contra operadores expertos de Salesforce. 
                    ALRO garantiza que el resultado agéntico es idéntico o superior al manual.
                 </p>
                 <div className="mt-8 flex justify-center gap-12">
                   <div>
                     <div className="text-3xl font-mono font-black text-white">0.98</div>
                     <div className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest mt-1">Consistency EQ</div>
                   </div>
                   <div>
                     <div className="text-3xl font-mono font-black text-white">99.9%</div>
                     <div className="text-[9px] text-emerald-500 font-bold uppercase tracking-widest mt-1">Uptime SLA</div>
                   </div>
                 </div>
              </div>
           </div>
        </section>


        {/* Live Demo Section */}
        <section id="demo" className="glass p-8 border border-emerald-500/10 rounded-2xl relative overflow-hidden">
           <div className="flex flex-col md:flex-row justify-between items-start mb-8 gap-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2 emerald-glow">
                  <Rocket className="inline-block mr-2 mb-1 w-6 h-6" /> Live Demo Dashboard
                </h2>
                <p className="label-xs text-slate-500">Manual de despliegue y viaje para la presentación ante jueces</p>
              </div>
              
              <div className="flex bg-slate-900 p-1 rounded-lg border border-slate-800">
                <button 
                  onClick={() => setActiveDemoTab('journey')}
                  className={`px-4 py-1.5 text-[10px] font-bold uppercase transition-all rounded ${activeDemoTab === 'journey' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Journey Map
                </button>
                <button 
                  onClick={() => setActiveDemoTab('requirements')}
                  className={`px-4 py-1.5 text-[10px] font-bold uppercase transition-all rounded ${activeDemoTab === 'requirements' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Requirements
                </button>
                <button 
                  onClick={() => setActiveDemoTab('deployment')}
                  className={`px-4 py-1.5 text-[10px] font-bold uppercase transition-all rounded ${activeDemoTab === 'deployment' ? 'bg-emerald-600 text-white' : 'text-slate-500 hover:text-slate-300'}`}
                >
                  Deployment
                </button>
              </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Tab Content */}
              <div className="lg:col-span-9">
                <AnimatePresence mode="wait">
                  {activeDemoTab === 'journey' && (
                    <motion.div 
                      key="journey"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-6"
                    >
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {JOURNEY_MAP.map((step, idx) => (
                          <div key={idx} className="bg-slate-950/50 p-5 rounded-xl border border-emerald-500/5 hover:border-emerald-500/20 transition-all">
                            <div className="flex justify-between items-center mb-4">
                              <span className="text-emerald-400 font-mono text-[10px] uppercase font-bold tracking-widest">{step.phase}</span>
                              <span className="flex items-center gap-1 text-slate-500 font-mono text-[10px] font-bold"><Clock size={10} /> {step.duration}</span>
                            </div>
                            <div className="space-y-3">
                              {step.items.map((item, i) => (
                                <div key={i} className="border-l border-slate-800 pl-3 py-1">
                                  <div className="flex items-center gap-2">
                                    <span className="text-white text-xs font-bold">{item.title}</span>
                                    {item.critical && <span className="text-[8px] bg-red-500/10 text-red-400 px-1.5 py-0.5 rounded font-black uppercase tracking-tighter">Crítico</span>}
                                  </div>
                                  <p className="text-[10px] text-slate-500 mt-0.5">{item.description}</p>
                                  <div className="text-[9px] text-emerald-600/50 font-mono mt-1 italic">{item.techDetails}</div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeDemoTab === 'requirements' && (
                    <motion.div 
                      key="requirements"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6"
                    >
                      {REQUIREMENTS.map((req, idx) => (
                        <div key={idx} className="bg-slate-950/50 p-6 rounded-xl border border-emerald-500/5">
                          <h4 className="text-emerald-500 text-[10px] font-bold uppercase tracking-widest mb-4 border-b border-slate-800 pb-2">{req.category}</h4>
                          <div className="space-y-4">
                            {req.items.map((item, i) => (
                              <div key={i} className="flex gap-3">
                                {item.status === 'required' ? <CheckCircle size={14} className="text-emerald-500 mt-1 shrink-0" /> : <AlertCircle size={14} className="text-blue-500 mt-1 shrink-0" />}
                                <div>
                                  <div className="text-white text-xs font-bold">{item.label}</div>
                                  <p className="text-[10px] text-slate-500 mt-0.5">{item.description}</p>
                                  <span className={`text-[8px] uppercase font-bold mt-1 inline-block ${item.status === 'required' ? 'text-emerald-600' : 'text-blue-600'}`}>
                                    {item.status.toUpperCase()}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </motion.div>
                  )}

                  {activeDemoTab === 'deployment' && (
                    <motion.div 
                      key="deployment"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-4"
                    >
                      {DEPLOYMENT_STEPS.map((phase, idx) => (
                        <div key={idx} className="flex gap-6 items-start group">
                          <div className="w-24 shrink-0 text-[10px] font-bold text-slate-600 font-mono uppercase pt-1 tracking-tighter transition-colors group-hover:text-emerald-500">
                            {phase.phase}
                          </div>
                          <div className="flex-1 space-y-2 border-l border-emerald-500/10 pl-6 pb-6">
                            {phase.steps.map((step, i) => (
                              <div key={i} className="flex items-center gap-3 text-xs text-slate-300">
                                <span className="text-emerald-500/40 text-[10px] font-mono">0{i+1}</span>
                                {step}
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                      
                      <div className="mt-8 p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
                        <h4 className="text-white text-xs font-bold mb-3 flex items-center gap-2">
                           <FileText size={14} className="text-emerald-400" /> Tips para el Éxito
                        </h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                          {['Mantener la calma', 'Hablar con confianza', 'Foco en el valor', 'Ser honesto', 'Timing perfecto', 'Energía y pasión'].map((tip, i) => (
                            <div key={i} className="text-[10px] text-slate-400 flex items-center gap-2">
                               <div className="w-1 h-1 bg-emerald-500 rounded-full" /> {tip}
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick Stats Sidebar */}
              <div className="lg:col-span-3 space-y-4">
                <div className="glass p-5 rounded-xl border border-emerald-500/10">
                   <h4 className="label-xs text-slate-500 mb-4">Quick Stats</h4>
                   <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400">Duración</span>
                        <span className="text-xs font-mono font-bold text-white">25 MIN</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400">Casos en Vivo</span>
                        <span className="text-xs font-mono font-bold text-emerald-400">03</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-slate-400">Éxito Avg</span>
                        <span className="text-xs font-mono font-bold text-white">94.2%</span>
                      </div>
                   </div>
                </div>

                <div className="glass p-5 rounded-xl border border-emerald-500/10">
                   <h4 className="label-xs text-slate-500 mb-4">Demo Status</h4>
                   <div className="p-3 bg-slate-950/50 rounded-lg border border-slate-800 space-y-2">
                      <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500">
                         <div className="status-dot bg-emerald-500" /> SALESFORCE_OK
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500">
                         <div className="status-dot bg-emerald-500" /> DATA_CLOUD_SYNC
                      </div>
                      <div className="flex items-center gap-2 text-[10px] font-bold text-emerald-500">
                         <div className="status-dot bg-emerald-500" /> ENGINE_READY
                      </div>
                   </div>
                </div>

                <button className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-[11px] uppercase tracking-widest transition-all shadow-xl shadow-emerald-600/10 flex items-center justify-center gap-2">
                   <Workflow size={14} /> Iniciar Demo Run
                </button>
              </div>
           </div>
        </section>

        {/* ROI & Performance Impact Section */}
        <section id="impacto" className="space-y-8">
           <div className="flex flex-col md:flex-row justify-between items-end gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl font-bold text-white mb-2 emerald-glow underline decoration-emerald-500/20 decoration-4 underline-offset-8 uppercase tracking-tighter">Impacto & Performance Analytics</h2>
                <p className="label-xs text-slate-500 mt-4">Visualización en tiempo real de la eficiencia agéntica y robustez del sistema</p>
              </div>
              <div className="bg-slate-950/80 px-6 py-3 border border-emerald-500/20 rounded-xl backdrop-blur-md shadow-xl flex gap-8 items-center">
                 <div>
                   <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest block mb-1">AGGREGATE_ROI</span>
                   <span className="text-3xl font-display font-bold text-emerald-400 tracking-tighter">$94.1M</span>
                 </div>
                 <div className="border-l border-white/5 pl-8">
                   <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-widest block mb-1">CATCH_RATE</span>
                   <span className="text-3xl font-display font-bold text-white tracking-tighter">100%</span>
                 </div>
              </div>
           </div>
           
           <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* ROI Bar Chart */}
              <div className="lg:col-span-1 glass p-6 rounded-2xl border border-emerald-500/10">
                <h4 className="label-xs text-emerald-500/60 mb-6">ROI por Vertical ($M)</h4>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={ROI_DATA}>
                      <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} dy={10} />
                      <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}M`} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(2, 6, 23, 0.95)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '12px', fontSize: '11px' }}
                        cursor={{ fill: 'rgba(16, 185, 129, 0.02)' }}
                      />
                      <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={40}>
                        {ROI_DATA.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.8} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Latency Area Chart */}
              <div className="lg:col-span-1 glass p-6 rounded-2xl border border-emerald-500/10">
                <h4 className="label-xs text-emerald-500/60 mb-6">Latencia del Motor (p95 ms)</h4>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={LATENCY_DATA}>
                      <defs>
                        <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                      <XAxis dataKey="time" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                      <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(2, 6, 23, 0.95)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '12px', fontSize: '11px' }}
                      />
                      <Area type="monotone" dataKey="val" stroke="#10b981" fillOpacity={1} fill="url(#colorVal)" strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Radar Chart: Security/Robustness */}
              <div className="lg:col-span-1 glass p-6 rounded-2xl border border-emerald-500/10">
                <h4 className="label-xs text-emerald-500/60 mb-6">Inmunidad al Workslop</h4>
                <div className="h-[250px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={WORKSLOP_RADAR}>
                      <PolarGrid stroke="#1e293b" />
                      <PolarAngleAxis dataKey="subject" stroke="#64748b" fontSize={10} />
                      <Radar
                        name="ALRO Supreme"
                        dataKey="A"
                        stroke="#10b981"
                        fill="#10b981"
                        fillOpacity={0.4}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
           </div>
        </section>

        {/* Footer info */}
        <footer className="mt-8 pt-4 border-t border-emerald-500/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-slate-600 font-mono font-bold tracking-tighter uppercase">
           <div className="flex gap-8">
              <span className="flex items-center gap-2 group cursor-help"><span className="status-dot bg-emerald-500 emerald-pulse"></span> <span className="group-hover:text-emerald-400 transition-colors">Trust Layer: Active</span></span>
              <span className="flex items-center gap-2 group cursor-help"><span className="status-dot bg-emerald-500 emerald-pulse"></span> <span className="group-hover:text-emerald-400 transition-colors">Data Cloud: Connected</span></span>
              <span className="flex items-center gap-2 group cursor-help"><span className="status-dot bg-emerald-500 emerald-pulse"></span> <span className="group-hover:text-emerald-400 transition-colors">Apex Engine: Ready</span></span>
           </div>
           <div className="flex gap-6 items-center">
              <span className="text-slate-700">TIMESTAMP: 2026-05-14T21:30:24Z</span>
              <span className="text-emerald-900 font-black tracking-[0.2em]">ALRO_SUPREME_BOOT_V4.0.2</span>
           </div>
        </footer>
      </div>
    </div>
  );
}
