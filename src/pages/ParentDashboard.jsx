import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function ParentDash({att,leaves}){
 const kid=STU[0];const days=useMemo(()=>{const a=[];for(let i=0;i<30;i++){const d=new Date(Date.now()-i*864e5);if(d.getDay()===0||d.getDay()===6)continue;const ds=d.toISOString().slice(0,10);const s=stat(att,ds,kid);a.push({ds,day:d.toLocaleDateString("en-IN",{weekday:"short"}),s,ci:s==="Present"||s==="Late"?(s==="Late"?"08:42":"07:52"):"—",co:s==="Present"||s==="Late"?"14:05":"—",rm:s==="Late"?"Traffic delay":s==="On Leave"?"Approved leave":s==="Absent"?"Informed by parent":"—"})}return a},[att]);
 const pres=days.filter(d=>d.s==="Present"||d.s==="Late").length,abs=days.filter(d=>d.s==="Absent").length,pct=Math.round(pres/days.length*100);const t=days[0];
 const wk=days.slice(0,5).reverse().map(d=>({l:d.day,v:d.s==="Present"?100:d.s==="Late"?75:d.s==="On Leave"?50:0}));
 const mon=[["Jul",94],["Aug",91],["Sep",96],["Oct",89],["Nov",93],["Dec",pct]].map(([l,v])=>({l,v}));
 return <>
 <div className="card" style={{background:"linear-gradient(135deg,var(--pr),var(--pr2))",color:"#fff"}}><h2 style={{margin:0}}>Good Morning, Parent! 👋</h2><div>{new Date().toLocaleDateString("en-IN",{dateStyle:"full"})} · Smart Public School</div></div>
 <div className="g2"><div className="card"><div className="row"><span className="av" style={{width:64,height:64,fontSize:24}}>AS</span><div><h3 style={{margin:0}}>{kid.name}</h3><div className="mu">{kid.id}</div></div></div>
  <div className="g2" style={{marginTop:12,gap:6}}>{[["Class","5th"],["Section","A"],["Roll No.",12],["Class Teacher","Mrs. Priya Sharma"]].map(([a,b])=><div key={a}><span className="mu">{a}</span><div><b>{b}</b></div></div>)}</div></div>
  <div className="card"><h3 style={{marginTop:0}}>Today’s Attendance</h3><div className="row"><Tag s={t.s}/><span className="mu">{t.ds}</span></div><div className="g2" style={{marginTop:10,gap:6}}><div><span className="mu">Check-in</span><div><b>{t.ci}</b></div></div><div><span className="mu">Check-out</span><div><b>{t.co}</b></div></div></div><div style={{marginTop:8}}>Teacher confirmation: <b style={{color:"var(--g)"}}>✔ Confirmed</b></div></div></div>
 <div className="g4"><Stat icon="📆" label="Total School Days" v={days.length} c="var(--pr)"/><Stat icon="✅" label="Present Days" v={pres} c="var(--g)"/><Stat icon="❌" label="Absent Days" v={abs} c="var(--r)"/><Stat icon="📈" label="Attendance" v={pct} suf="%" c="var(--b)"/></div>
 <div className="g2"><div className="card"><h3 style={{marginTop:0}}>Monthly Attendance %</h3><Bars data={mon}/></div><div className="card"><h3 style={{marginTop:0}}>This Week</h3><Bars data={wk}/></div>
 <div className="card" style={{textAlign:"center"}}><h3 style={{marginTop:0}}>Attendance Rate</h3><Ring p={pct}/><div className="mu">Present {pres} vs Absent {abs}</div></div>
 <div className="card"><h3 style={{marginTop:0}}>Fee Overview (demo)</h3>{[["Total Fees","₹48,000"],["Paid","₹36,000"],["Pending","₹12,000"]].map(([a,b])=><div key={a} className="row"><span className="mu sp">{a}</span><b>{b}</b></div>)}<Tag s="Pending"/></div>
 <div className="card"><h3 style={{marginTop:0}}>Academic Calendar</h3>{[["15 Dec","Parent-Teacher Meeting"],["20 Dec","Half-Yearly Exams begin"],["25 Dec","Christmas Holiday"],["26 Jan","Republic Day"]].map(([a,b])=><div key={a} className="row" style={{padding:"6px 0"}}><b style={{color:"var(--pr)",width:60}}>{a}</b>{b}</div>)}</div></div></>}

