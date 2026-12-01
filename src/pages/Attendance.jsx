import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function Mark({att,setAtt,toast}){
 const[c,setC]=useState("5A"),[d,setD]=useState(today),[dr,setDr]=useState({}),[cf,setCf]=useState(false);
 const ss=STU.filter(s=>s.cls===c);useEffect(()=>setDr({}),[c,d]);
 const cur=s=>dr[s.id]||stat(att,d,s);const cnt=k=>ss.filter(s=>cur(s)===k).length;
 const save=()=>{setAtt({...att,[d]:{...(att[d]||{}),...Object.fromEntries(ss.map(s=>[s.id,cur(s)]))}});setCf(false);setDr({});toast("Attendance saved for Class "+c+" · "+d)};
 return <div className="card"><h2 style={{marginTop:0}}>Mark Attendance</h2>
 <div className="row" style={{marginBottom:12}}><select style={{maxWidth:170}} value={c} onChange={e=>setC(e.target.value)}>{CLS.map(x=><option key={x} value={x}>Class {x[0]}th – Section {x[1]}</option>)}</select><input type="date" style={{maxWidth:170}} value={d} max={today} onChange={e=>setD(e.target.value||today)}/><span className="sp"/><button className="btn s sm" onClick={()=>setDr(Object.fromEntries(ss.map(s=>[s.id,"Present"])))}>Mark All Present</button><button className="btn s sm" onClick={()=>setDr({})}>Reset</button><button className="btn sm" onClick={()=>setCf(true)}>Save Attendance</button></div>
 <div className="tw"><table><thead><tr><th>Roll</th><th>Student</th><th>Status</th></tr></thead><tbody>{ss.map(s=><tr key={s.id}><td>{s.roll}</td><td><span className="av" style={{width:30,height:30,fontSize:12,marginRight:8}}>{s.name.split(" ").map(x=>x[0]).join("")}</span>{s.name}</td><td><div className="row" style={{gap:6}}>{ST.map(k=><button key={k} className={"btn sm "+(cur(s)===k?k.replace(" ",""):"s")} style={cur(s)===k?{background:{Present:"var(--g)",Absent:"var(--r)",Late:"var(--o)","On Leave":"var(--b)"}[k]}:{}} onClick={()=>setDr({...dr,[s.id]:k})}>{k}</button>)}</div></td></tr>)}</tbody></table></div>
 {cf&&<div className="mod"><div className="card"><h3 style={{marginTop:0}}>Confirm &amp; Save</h3><p>Class {c} · {d}</p>{ST.map(k=><div key={k} className="row"><Tag s={k}/><b>{cnt(k)}</b></div>)}<p className="mu">Attendance: {Math.round((cnt("Present")+cnt("Late"))/ss.length*100)}%</p><div className="row"><button className="btn sp" onClick={save}>Confirm</button><button className="btn s sp" onClick={()=>setCf(false)}>Cancel</button></div></div></div>}</div>}

