import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function Leaves({role,leaves,setLeaves,toast}){
 const[f,setF]=useState({from:today,to:today,reason:""}),[rem,setRem]=useState({});
 const apply=e=>{e.preventDefault();if(!f.reason.trim()||f.to<f.from)return toast("Enter a reason and valid dates",1);setLeaves([{id:Date.now(),student:"Aarav Sharma",cls:"5A",...f,status:"Pending",remark:""},...leaves]);setF({from:today,to:today,reason:""});toast("Leave request submitted")};
 const act=(id,status)=>{setLeaves(leaves.map(l=>l.id===id?{...l,status,remark:rem[id]||""}:l));toast("Request "+status.toLowerCase())};
 const list=role==="Parent"?leaves.filter(l=>l.student==="Aarav Sharma"):leaves;
 return <div className="pg" style={{padding:0}}>{role==="Parent"&&<form className="card" onSubmit={apply} style={{display:"grid",gap:10}}><h2 style={{margin:0}}>Apply for Leave</h2><div className="g2"><label>From<input type="date" value={f.from} onChange={e=>setF({...f,from:e.target.value})}/></label><label>To<input type="date" value={f.to} onChange={e=>setF({...f,to:e.target.value})}/></label></div><textarea rows="3" placeholder="Reason for leave" value={f.reason} onChange={e=>setF({...f,reason:e.target.value})}/><button className="btn">Submit Request</button></form>}
 <div className="card"><h2 style={{marginTop:0}}>{role==="Parent"?"My Leave Requests":"Leave Approvals"}</h2>{list.length?<div className="tw"><table><thead><tr><th>Student</th><th>Class</th><th>Dates</th><th>Reason</th><th>Status</th>{role==="Teacher"&&<th>Action</th>}</tr></thead><tbody>{list.map(l=><tr key={l.id}><td>{l.student}</td><td>{l.cls}</td><td>{l.from} → {l.to}</td><td>{l.reason}{l.remark&&<div className="mu">Remark: {l.remark}</div>}</td><td><Tag s={l.status}/></td>{role==="Teacher"&&<td>{l.status==="Pending"?<div className="row"><input style={{width:130}} placeholder="Remark" onChange={e=>setRem({...rem,[l.id]:e.target.value})}/><button className="btn sm grn" onClick={()=>act(l.id,"Approved")}>Approve</button><button className="btn sm red" onClick={()=>act(l.id,"Rejected")}>Reject</button></div>:"—"}</td>}</tr>)}</tbody></table></div>:<Empty t="No leave requests yet"/>}</div></div>}

