"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowDown, ArrowUpRight, Bell, ChevronDown, CircleHelp, Clock3, Heart, Pause, Play, RotateCcw, Settings2, ShieldCheck, Sparkles, Stethoscope, Waves } from "lucide-react";

type Vitals = { bpm: number; systolic: number; diastolic: number; spo2: number; temp: number };
const initialVitals: Vitals = { bpm: 72, systolic: 118, diastolic: 76, spo2: 98, temp: 36.8 };

function HeartModel() {
  return <div className="heart-model" aria-label="Stylized 3D heart model" role="img">
    <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
    <svg className="heart-svg" viewBox="0 0 280 310" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="heart" x1="65" y1="35" x2="230" y2="277"><stop stopColor="#ff777f"/><stop offset=".45" stopColor="#dc364d"/><stop offset="1" stopColor="#80253d"/></linearGradient><linearGradient id="vessel" x1="130" y1="10" x2="175" y2="120"><stop stopColor="#fa8c91"/><stop offset="1" stopColor="#af2946"/></linearGradient><filter id="glow"><feGaussianBlur stdDeviation="12"/></filter></defs>
      <ellipse cx="144" cy="173" rx="85" ry="97" fill="#fa5268" opacity=".18" filter="url(#glow)"/>
      <path d="M127 99C118 69 111 42 124 22c7-11 22-11 27 1 5 11 0 27 5 40 5-22 15-42 31-38 17 4 14 25 7 42l-14 42" stroke="url(#vessel)" strokeWidth="20" strokeLinecap="round"/>
      <path d="M144 101c-17-22-41-19-44 2-3 17 8 30 22 45-20-16-40-16-47 2-8 22 8 43 24 58-13-2-25 8-20 25 7 23 32 43 64 54 15 6 27 3 38-8 15-15 23-37 22-58 19-19 24-44 8-57-11-9-27-5-37 5 13-25 14-47 0-57-12-8-25 0-30 13z" fill="url(#heart)" stroke="#ff9aa0" strokeOpacity=".55" strokeWidth="2"/>
      <path d="M139 137c-9 22-12 49-8 76 2 15 8 29 15 42M161 139c13 16 19 39 17 60-1 13-7 23-13 34" stroke="#7f2039" strokeOpacity=".5" strokeWidth="5" strokeLinecap="round"/>
      <path d="M126 110c-12-17-30-18-41-8-8 8-5 21 4 34m74-38c12-20 30-22 41-11 8 9 1 25-6 34" stroke="#ffb0ab" strokeWidth="9" strokeLinecap="round"/>
      <circle cx="65" cy="162" r="4" fill="#ffc0bb"/><circle cx="222" cy="129" r="3" fill="#ffc0bb"/><circle cx="92" cy="251" r="3" fill="#ff8790"/>
    </svg>
    <span className="model-label label-a">AORTA <i/></span><span className="model-label label-b">LEFT VENTRICLE <i/></span><span className="model-label label-c">PULMONARY ARTERY <i/></span>
    <div className="model-controls"><button aria-label="Rotate model">↻</button><button aria-label="Zoom in">+</button><button aria-label="Zoom out">−</button></div>
  </div>;
}

function Sparkline({ color, seed = 1 }: { color: string; seed?: number }) {
  const points = Array.from({ length: 40 }, (_, i) => { const y = 24 + Math.sin((i + seed) * 1.15) * 4 + Math.sin((i + seed) * .39) * 3; return `${i * 4},${y}`; }).join(" ");
  return <svg className="sparkline" viewBox="0 0 156 48" preserveAspectRatio="none" aria-hidden="true"><polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke"/></svg>;
}

export default function Home() {
  const [running, setRunning] = useState(true);
  const [elapsed, setElapsed] = useState(0);
  const [vitals, setVitals] = useState(initialVitals);
  const [notice, setNotice] = useState("");
  useEffect(() => { if (!running) return; const timer = setInterval(() => { setElapsed((s) => s + 1); setVitals(v => ({ ...v, bpm: Math.max(68, Math.min(77, v.bpm + (Math.random() > .5 ? 1 : -1))) })); }, 1000); return () => clearInterval(timer); }, [running]);
  const time = `${String(Math.floor(elapsed / 60)).padStart(2, "0")}:${String(elapsed % 60).padStart(2, "0")}`;
  function reset() { setElapsed(0); setVitals(initialVitals); setRunning(false); setNotice("Simulation reset. Review your setup before resuming."); }
  return <main className="app-shell">
    <aside className="sidebar"><a className="brand" href="#"><span className="brand-mark"><Heart size={18} fill="currentColor"/></span><span>cardia<span className="brand-dot">.</span><small>SIMULATION LAB</small></span></a>
      <div className="side-section">WORKSPACE</div><button className="nav-item active"><Activity size={17}/> Simulation <span className="nav-indicator"/></button><button className="nav-item" onClick={() => setNotice("Case library is coming soon.")}><Stethoscope size={17}/> Case library</button><button className="nav-item" onClick={() => setNotice("Your debriefs will appear here after a session.")}><Clock3 size={17}/> Session history</button>
      <div className="side-bottom"><div className="safety-card"><ShieldCheck size={17}/><div><strong>Training environment</strong><span>All data is simulated</span></div><span className="safe-dot"/></div><button className="nav-item"><CircleHelp size={17}/> Help &amp; guidance</button><div className="profile"><div className="avatar">JD</div><div className="profile-info"><strong>Jordan Davis</strong><span>Medical trainee</span></div><Settings2 size={17} className="profile-settings"/></div></div>
    </aside>
    <section className="main-area"><header className="topbar"><div className="breadcrumbs">Workspace <span>/</span> <strong>Simulation</strong></div><div className="top-actions"><span className="training-badge"><span/> TRAINING MODE</span><button className="icon-button" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">JD</div></div></header>
    <div className="content"><div className="page-heading"><div><div className="eyebrow">WEDNESDAY, NOVEMBER 12, 2025 <span>•</span> SESSION 01</div><h1>Good morning, Jordan <span>✳</span></h1><p>Let’s prepare for today’s simulation.</p></div><button className="case-picker"><span className="case-icon"><Heart size={17}/></span><span><small>ACTIVE CASE</small><strong>Coronary artery bypass</strong></span><ChevronDown size={16}/></button></div>
      {notice && <button className="notice" onClick={() => setNotice("")}>{notice} <span>×</span></button>}
      <div className="session-strip"><div className="live-label"><span className={running ? "pulse-dot" : "pause-dot"}/>{running ? "SIMULATION LIVE" : "SIMULATION PAUSED"}</div><span className="strip-divider"/><span className="session-name">CABG · Patient 04</span><div className="strip-right"><span className="session-clock"><Clock3 size={15}/>{time}</span><button className="strip-button" onClick={() => setRunning(!running)}>{running ? <Pause size={14}/> : <Play size={14}/>} {running ? "Pause" : "Resume"}</button><button className="strip-button reset-button" onClick={reset}><RotateCcw size={14}/> Reset</button></div></div>
      <div className="dashboard-grid"><section className="panel anatomy-panel"><div className="panel-header"><div><h2>Patient anatomy</h2><p>Interactive 3D visualization</p></div><button className="view-toggle">Anterior <ChevronDown size={14}/></button></div><HeartModel/><div className="anatomy-legend"><span><i className="legend-red"/> Arterial</span><span><i className="legend-blue"/> Venous</span><span className="model-hint">Drag to rotate · Scroll to zoom</span></div></section>
      <section className="panel vitals-panel"><div className="panel-header"><div><h2>Live vitals</h2><p>Continuous patient monitoring</p></div><span className="monitoring"><span/> MONITORING</span></div><div className="vital-list">
        <Vital label="Heart rate" value={String(vitals.bpm)} unit="bpm" status="NORMAL" color="#ef6372" icon={<Heart size={15}/>} data={vitals.bpm}/>
        <Vital label="Blood pressure" value={`${vitals.systolic}/${vitals.diastolic}`} unit="mmHg" status="NORMAL" color="#7b86e8" icon={<Activity size={15}/>} data={vitals.systolic}/>
        <Vital label="Oxygen saturation" value={String(vitals.spo2)} unit="%" status="NORMAL" color="#51b9a6" icon={<Waves size={15}/>} data={vitals.spo2}/>
        <Vital label="Body temperature" value={vitals.temp.toFixed(1)} unit="°C" status="NORMAL" color="#e2a652" icon={<Activity size={15}/>} data={vitals.temp}/>
      </div><div className="vitals-foot"><span><span className="pulse-dot"/> Updating in real time</span><span>SIMULATED DATA</span></div></section>
      <section className="panel procedure-panel"><div className="panel-header"><div><h2>Procedure overview</h2><p>Coronary artery bypass graft</p></div><button className="text-link" onClick={() => setNotice("Full procedure overview is coming soon.")}>View protocol <ArrowUpRight size={14}/></button></div><div className="progress-row"><span>Overall progress</span><strong>2 <small>of 6 steps</small></strong></div><div className="progress-track"><i/></div><div className="step-list"><Step n="01" title="Patient preparation" state="done" detail="Completed"/><Step n="02" title="Sternotomy &amp; access" state="current" detail="In progress"/><Step n="03" title="Harvest conduit" state="upcoming" detail="Upcoming"/><Step n="04" title="Cardiopulmonary bypass" state="upcoming" detail="Upcoming"/></div></section>
      <section className="panel assistant-panel"><div className="panel-header"><div className="assistant-title"><span className="assistant-icon"><Sparkles size={16}/></span><div><h2>AI clinical assistant</h2><p>Observing simulation activity</p></div></div><span className="advisory-tag">ADVISORY ONLY</span></div><div className="assistant-message"><span className="message-dot"/><div><strong>All readings within expected range</strong><p>Vitals are stable for the current phase. I’ll alert you if simulated readings move outside expected parameters.</p><span className="message-time">JUST NOW</span></div></div><div className="assistant-footer"><span><ShieldCheck size={14}/> You remain in control at all times</span><button onClick={() => setNotice("Assistant conversation will be available soon.")}>Ask assistant <ArrowUpRight size={14}/></button></div></section>
      </div><footer className="disclaimer"><ShieldCheck size={14}/> Educational simulation only <span>·</span> Not for clinical use or patient care <span className="version">CARDIA SIM · PREVIEW</span></footer>
    </div></section>
  </main>;
}

function Vital({ label, value, unit, status, color, icon, data }: { label: string; value: string; unit: string; status: string; color: string; icon: React.ReactNode; data: number }) {
 return <div className="vital-row"><span className="vital-icon" style={{ color, background: `${color}17` }}>{icon}</span><div className="vital-main"><div className="vital-label">{label}<span className="status-pill">{status}</span></div><div className="vital-value">{value}<small> {unit}</small></div></div><Sparkline color={color} seed={Math.round(data)}/></div>;
}
function Step({n,title,state,detail}:{n:string;title:string;state:"done"|"current"|"upcoming";detail:string}) {return <div className={`step ${state}`}><div className="step-marker">{state === "done" ? "✓" : n}</div><div className="step-copy"><strong dangerouslySetInnerHTML={{__html:title}}/><span>{detail}</span></div>{state === "current" && <ArrowDown size={15}/>}</div>;}
