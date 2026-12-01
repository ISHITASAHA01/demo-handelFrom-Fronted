import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function History({att}){
 const kid=STU[0];const[q,setQ]=useState(""),[m,setM]=useState(""),[s,setS]=useState("");
 const rows=useMemo(()=>{const a=[];for(let i=0;i<60;i++){const d=new Date(Date.now()-i*864e5);if(d.getDay()===0)continue;const ds=d.toISOString().slice(0,10),st=stat(att,ds,kid);a.push({ds,day:d.toLocaleDateString("en-IN",{weekday:"long"}),st,ci:st==="Present"?"07:52":st==="Late"?"08:42":"—",co:st==="Present"||st==="Late"?"14:05":"—",rm:st==="Late"?"Traffic delay":st==="Absent"?"Informed by parent":"—"})}return a},[att]);
 const f=rows.filter(r=>(!m||r.ds.slice(5,7)===m)&&(!s||r.st===s)&&(!q||(r.ds+r.day+r.rm).toLowerCase().includes(q.toLowerCase())));
 const mons=[...new Set(rows.map(r=>r.ds.slice(5,7)))];
 return <div className="card"><h2 style={{marginTop:0}}>Attendance History</h2><div className="row" style={{marginBottom:12}}><input style={{maxWidth:240}} placeholder="Search…" value={q} onChange={e=>setQ(e.target.value)}/><select style={{maxWidth:160}} value={m} onChange={e=>setM(e.target.value)}><option value="">All months</option>{mons.map(x=><option key={x} value={x}>Month {x}</option>)}</select><select style={{maxWidth:160}} value={s} onChange={e=>setS(e.target.value)}><option value="">All status</option>{ST.map(x=><option key={x}>{x}</option>)}</select></div>
 {f.length?<div className="tw"><table><thead><tr>{["Date","Day","Check-in","Check-out","Status","Remarks"].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{f.map(r=><tr key={r.ds}><td>{r.ds}</td><td>{r.day}</td><td>{r.ci}</td><td>{r.co}</td><td><Tag s={r.st}/></td><td>{r.rm}</td></tr>)}</tbody></table></div>:<Empty t="No records match your filters"/>}</div>}

