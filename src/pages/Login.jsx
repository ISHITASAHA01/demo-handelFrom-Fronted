import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";
import LOGO from "../assets/logo.webp";

export function Login({onLogin,toast}){
 const[role,setRole]=useState("Parent"),[u,setU]=useState(""),[p,setP]=useState(""),[sh,setSh]=useState(false),[rm,setRm]=useState(true),[ld,setLd]=useState(false),[er,setEr]=useState("");
 const go=e=>{e.preventDefault();if(!u||!p)return setEr("Please enter both User ID and Password.");setEr("");setLd(true);setTimeout(()=>{setLd(false);if(u==="admin"&&p==="1234")onLogin(role,rm);else setEr("Invalid credentials. Use admin / 1234.")},900)};
 return <div className="login">{[...Array(8)].map((_,i)=><div key={i} className="bub" style={{width:40+i*14,height:40+i*14,left:(i*13)%95+"%",top:(i*29)%90+"%",animationDelay:i*.7+"s"}}/>)}
 <form className="card" onSubmit={go} style={{width:"100%",maxWidth:420,padding:30,display:"grid",gap:14}}>
  <div style={{textAlign:"center"}}><img src={LOGO} alt="Smart School logo" width="84" height="84" style={{borderRadius:20,objectFit:"contain"}}/><h1 style={{margin:"6px 0 0"}}>Smart School</h1><div className="mu">Smart Attendance Management System</div></div>
  <div className="row" style={{background:"var(--bd)",borderRadius:14,padding:4,flexWrap:"nowrap"}}>{["Parent","Teacher"].map(r=><button type="button" key={r} className={"btn sp"+(role===r?"":" s")} style={role===r?{}:{border:0,background:"transparent"}} onClick={()=>setRole(r)}>{r==="Parent"?"👨‍👩‍👦 ":"👩‍🏫 "}{r}</button>)}</div>
  <label>User ID<input value={u} onChange={e=>setU(e.target.value)} placeholder="admin" autoComplete="username"/></label>
  <label>Password<div style={{position:"relative"}}><input type={sh?"text":"password"} value={p} onChange={e=>setP(e.target.value)} placeholder="••••" autoComplete="current-password"/><button type="button" onClick={()=>setSh(!sh)} aria-label="Toggle password" style={{position:"absolute",right:8,top:6,border:0,background:0,cursor:"pointer",fontSize:18}}>{sh?"🙈":"👁️"}</button></div></label>
  <div className="row"><label className="row mu"><input type="checkbox" checked={rm} onChange={e=>setRm(e.target.checked)} style={{width:16}}/>Remember me</label><span className="sp"/><a href="#" onClick={e=>{e.preventDefault();toast("Password reset link sent (demo)")}} style={{color:"var(--pr)",fontSize:13}}>Forgot password?</a></div>
  {er&&<div style={{color:"var(--r)",fontSize:13}}>{er}</div>}
  <button className="btn" disabled={ld}>{ld?"Signing in…":"Login as "+role}</button>
  <div className="mu" style={{textAlign:"center"}}>Demo: admin / 1234</div></form></div>}

