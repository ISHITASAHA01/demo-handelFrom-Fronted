import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function Directory({att}){
 const[q,setQ]=useState(""),[c,setC]=useState(""),[s,setS]=useState(""),[v,setV]=useState(null);
 const f=STU.filter(x=>(!c||x.cls===c)&&(!s||stat(att,today,x)===s)&&(!q||(x.name+x.id).toLowerCase().includes(q.toLowerCase())));
 return <div className="card"><h2 style={{marginTop:0}}>Student Directory</h2><div className="row" style={{marginBottom:12}}><input style={{maxWidth:240}} placeholder="Search student…" value={q} onChange={e=>setQ(e.target.value)}/><select style={{maxWidth:150}} value={c} onChange={e=>setC(e.target.value)}><option value="">All classes</option>{CLS.map(x=><option key={x}>{x}</option>)}</select><select style={{maxWidth:150}} value={s} onChange={e=>setS(e.target.value)}><option value="">All status</option>{ST.map(x=><option key={x}>{x}</option>)}</select></div>
 {f.length?<div className="tw"><table><thead><tr><th>Student</th><th>ID</th><th>Class</th><th>Roll</th><th className="hide-m">Parent</th><th>Status</th><th/></tr></thead><tbody>{f.map(x=><tr key={x.id}><td><span className="av" style={{width:30,height:30,fontSize:12,marginRight:8}}>{x.name.split(" ").map(y=>y[0]).join("")}</span>{x.name}</td><td>{x.id}</td><td>{x.cls}</td><td>{x.roll}</td><td className="hide-m">{x.parent}</td><td><Tag s={stat(att,today,x)}/></td><td><button className="btn sm s" onClick={()=>setV(x)}>View</button></td></tr>)}</tbody></table></div>:<Empty t="No students found"/>}
 {v&&<div className="mod" onClick={()=>setV(null)}><div className="card" onClick={e=>e.stopPropagation()}><div className="row"><span className="av" style={{width:60,height:60}}>{v.name[0]}</span><div><h3 style={{margin:0}}>{v.name}</h3><div className="mu">{v.id}</div></div></div><p>Class {v.cls} · Roll {v.roll}<br/>Parent: {v.parent}<br/>Contact: {v.phone}</p><Tag s={stat(att,today,v)}/><div style={{marginTop:14}}><button className="btn" onClick={()=>setV(null)}>Close</button></div></div></div>}</div>}

