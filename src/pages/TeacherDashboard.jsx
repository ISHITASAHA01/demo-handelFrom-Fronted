import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function TeacherDash({att,setPage}){
 const[mt,setMt]=useState(false);useEffect(()=>{const t=setTimeout(()=>setMt(true),150);return()=>clearTimeout(t)},[]);
 const ok=(d,s)=>["Present","Late"].includes(stat(att,d,s));
 const days=[];for(let i=6;i>=0;i--){const d=new Date(Date.now()-i*864e5);days.push({ds:d.toISOString().slice(0,10),l:d.toLocaleDateString("en-IN",{weekday:"short"})})}
 const vals=days.map(d=>Math.round(STU.filter(s=>ok(d.ds,s)).length/STU.length*100));
 const W=520,H=210,px=34,py=26,lo=50,hi=100;
 const pts=vals.map((v,i)=>[px+i*(W-2*px)/(vals.length-1),H-py-(v-lo)/(hi-lo)*(H-2*py)]);
 const line=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
 const area=line+` L${pts[pts.length-1][0]} ${H-py} L${pts[0][0]} ${H-py} Z`;
 const tc=ST.map(k=>STU.filter(s=>stat(att,today,s)===k).length),tot=STU.length,C=2*Math.PI*52,col=["var(--g)","var(--r)","var(--o)","var(--b)"];
 let acc=0;const segs=tc.map((n,i)=>{const len=n/tot*C,o=acc;acc+=len;return{len,o,i}});
 const pr=tc[0]+tc[2],pc=Math.round(pr/tot*100);
 const cl=CLS.map(c=>{const ss=STU.filter(s=>s.cls===c),p=ss.filter(s=>ok(today,s)).length;return{c,t:ss.length,p,a:ss.length-p,pc:Math.round(p/ss.length*100)}});
 const low=STU.map(s=>{let p=0;for(let i=1;i<=20;i++)if(seed(s.idx,new Date(Date.now()-i*864e5).toISOString().slice(0,10))==="Present")p++;return{...s,pc:Math.round(p/20*100)}}).filter(s=>s.pc<75);
 const exp=()=>{const rows=[["Student ID","Name","Class","Roll","Status "+today],...STU.map(s=>[s.id,s.name,s.cls,s.roll,stat(att,today,s)])];const b=new Blob([rows.map(r=>r.join(",")).join("\n")],{type:"text/csv"});const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="attendance-"+today+".csv";a.click()};
 const sch=[["08:00","Class 5A","Mathematics"],["09:30","Class 6B","Mathematics"],["11:15","Class 7A","Mathematics"],["13:00","Staff Room","Parent calls"]];
 return <>
 <div className="card" style={{background:"linear-gradient(120deg,#1e1b4b,#4f46e5 55%,#06b6d4)",color:"#fff",padding:26,position:"relative",overflow:"hidden"}}>
  <div style={{position:"absolute",right:-40,top:-60,width:220,height:220,borderRadius:"50%",background:"#ffffff18"}}/>
  <div className="row" style={{position:"relative"}}><div className="sp" style={{minWidth:240}}><div style={{opacity:.8,fontSize:13,letterSpacing:1}}>SMART PUBLIC SCHOOL · ACADEMIC YEAR 2026–27</div><h2 style={{margin:"6px 0",fontSize:26}}>Good Morning, Mrs. Priya Sharma</h2><div style={{opacity:.9}}>{new Date().toLocaleDateString("en-IN",{dateStyle:"full"})} · Mathematics Faculty · TCH2026001</div></div>
  <div className="row"><button className="btn" style={{background:"#fff",color:"#312e81"}} onClick={()=>setPage("mark")}>✅ Mark Attendance</button><button className="btn" style={{background:"#ffffff30"}} onClick={exp}>⬇ Export CSV</button></div></div></div>
 <div className="g4"><Stat icon="🎓" label="Total Students" v={tot} c="var(--pr)"/><Stat icon="✅" label="Present Today" v={pr} c="var(--g)"/><Stat icon="❌" label="Absent Today" v={tc[1]} c="var(--r)"/><Stat icon="📈" label="Attendance Rate" v={pc} suf="%" c="var(--b)"/></div>
 <div className="g2">
  <div className="card" style={{gridColumn:"span 1"}}><div className="row"><h3 style={{margin:0}} className="sp">7-Day Attendance Trend</h3><span className="mu">Avg {Math.round(vals.reduce((a,b)=>a+b,0)/vals.length)}%</span></div>
   <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{display:"block",maxHeight:240,marginTop:8}} role="img"><defs><linearGradient id="ar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4f46e5" stopOpacity=".35"/><stop offset="1" stopColor="#4f46e5" stopOpacity="0"/></linearGradient><linearGradient id="ln" x1="0" x2="1"><stop stopColor="#4f46e5"/><stop offset="1" stopColor="#06b6d4"/></linearGradient></defs>
   {[50,75,100].map(t=>{const y=H-py-(t-lo)/(hi-lo)*(H-2*py);return <g key={t}><line x1={px} x2={W-px/2} y1={y} y2={y} stroke="var(--bd)" strokeDasharray="4 4"/><text x={px-6} y={y+4} fontSize="11" textAnchor="end" fill="var(--mu)">{t}%</text></g>})}
   <path d={area} fill="url(#ar)" style={{opacity:mt?1:0,transition:"opacity 1.2s .6s"}}/>
   <path d={line} pathLength="1" fill="none" stroke="url(#ln)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1" strokeDashoffset={mt?0:1} style={{transition:"stroke-dashoffset 1.6s ease"}}/>
   {pts.map((p,i)=><g key={i} style={{opacity:mt?1:0,transition:"opacity .4s "+(0.3+i*.2)+"s"}}><circle cx={p[0]} cy={p[1]} r="6" fill="var(--bg)" stroke="#4f46e5" strokeWidth="3"/><text x={p[0]} y={p[1]-13} fontSize="12" fontWeight="700" textAnchor="middle" fill="var(--tx)">{vals[i]}</text><text x={p[0]} y={H-6} fontSize="12" textAnchor="middle" fill="var(--mu)">{days[i].l}</text></g>)}</svg></div>
  <div className="card"><h3 style={{marginTop:0}}>Today’s Status Mix</h3><div className="row" style={{justifyContent:"center",gap:24}}>
   <svg viewBox="0 0 140 140" width="170" role="img"><circle cx="70" cy="70" r="52" fill="none" stroke="var(--bd)" strokeWidth="16"/>{segs.map(s=><circle key={s.i} cx="70" cy="70" r="52" fill="none" stroke={col[s.i]} strokeWidth="16" strokeDasharray={`${mt?Math.max(s.len-2,0):0} ${C}`} strokeDashoffset={-s.o} transform="rotate(-90 70 70)" style={{transition:"stroke-dasharray 1.2s ease "+s.i*.2+"s"}}/>)}<text x="70" y="68" textAnchor="middle" fontSize="26" fontWeight="800" fill="var(--tx)">{pc}%</text><text x="70" y="86" textAnchor="middle" fontSize="10" fill="var(--mu)">ATTENDANCE</text></svg>
   <div style={{display:"grid",gap:8}}>{ST.map((k,i)=><div key={k} className="row" style={{gap:8}}><span style={{width:12,height:12,borderRadius:4,background:col[i]}}/><span className="sp">{k}</span><b>{tc[i]}</b></div>)}</div></div></div></div>
 <div className="card"><h3 style={{marginTop:0}}>My Classes · Today</h3><div className="g4">{cl.map((c,i)=><div key={c.c} className="card h" style={{boxShadow:"none"}}><div className="row"><span className="av">{c.c}</span><div className="sp"><b>Class {c.c[0]}th – Section {c.c[1]}</b><div className="mu">{c.t} students</div></div></div>
  <div className="row" style={{margin:"12px 0 6px"}}><span className="mu sp">{c.p} present · {c.a} absent</span><b>{c.pc}%</b></div><div style={{height:10,background:"var(--bd)",borderRadius:9,overflow:"hidden"}}><div style={{width:mt?c.pc+"%":0,height:"100%",borderRadius:9,background:c.pc>=85?"var(--g)":c.pc>=75?"var(--o)":"var(--r)",transition:"width 1.2s ease "+i*.15+"s"}}/></div><button className="btn sm" style={{marginTop:12,width:"100%"}} onClick={()=>setPage("mark")}>View Class</button></div>)}</div></div>
 <div className="g2">
  <div className="card"><h3 style={{marginTop:0}}>Today’s Schedule</h3>{sch.map(([t,a,b],i)=><div key={t} className="row" style={{padding:"9px 0",borderBottom:i<3?"1px solid var(--bd)":0,flexWrap:"nowrap"}}><b style={{color:"var(--pr)",width:52}}>{t}</b><div className="sp"><b>{a}</b><div className="mu">{b}</div></div></div>)}</div>
  <div className="card"><h3 style={{marginTop:0}}>Needs Attention (&lt;75% attendance)</h3>{low.length?low.slice(0,6).map(s=><div key={s.id} className="row" style={{padding:"6px 0",flexWrap:"nowrap"}}><span className="av" style={{width:30,height:30,fontSize:12}}>{s.name[0]}</span><span className="sp">{s.name} <span className="mu">({s.cls})</span></span><b style={{color:"var(--r)"}}>{s.pc}%</b></div>):<div className="mu">All students are above 75% 🎉</div>}</div></div></>}
