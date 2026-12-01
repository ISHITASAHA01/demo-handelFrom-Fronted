import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "./utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "./data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "./components/ui";
import LOGO from "./assets/logo.webp";

import {Login} from "./pages/Login";
import {ParentDash} from "./pages/ParentDashboard";
import {TeacherDash} from "./pages/TeacherDashboard";
import {History} from "./pages/AttendanceHistory";
import {Leaves} from "./pages/LeaveRequests";
import {Mark} from "./pages/Attendance";
import {Directory} from "./pages/StudentDirectory";
import {Notif} from "./pages/Notifications";
import {Settings} from "./pages/Settings";
const NAV={Parent:[["dash","🏠","Dashboard"],["hist","📅","Attendance History"],["leave","📝","Leave Requests"],["notif","🔔","Notifications"],["set","⚙️","Settings"]],
Teacher:[["dash","🏠","Dashboard"],["mark","✅","Mark Attendance"],["dir","🎓","Student Directory"],["leave","📝","Leave Approvals"],["notif","🔔","Notifications"],["set","⚙️","Settings"]]};

export default function App(){
 const[auth,setAuth]=useState(ls("ss_auth",null)),[theme,setTheme]=useState(ls("ss_theme","light")),[page,setPage]=useState("dash"),[col,setCol]=useState(false),[open,setOpen]=useState(false),[out,setOut]=useState(false),[tt,setTt]=useState(null),[ld,setLd]=useState(true);
 const[att,setAtt]=useState(ls("ss_att",{})),[leaves,setLeaves]=useState(ls("ss_leaves",[{id:1,student:"Aarav Sharma",cls:"5A",from:"2026-11-10",to:"2026-11-11",reason:"Fever and rest",status:"Approved",remark:"Get well soon"},{id:2,student:"Diya Patel",cls:"5A",from:today,to:today,reason:"Family function",status:"Pending",remark:""},{id:3,student:"Kabir Mehta",cls:"6B",from:today,to:today,reason:"Doctor appointment",status:"Pending",remark:""}]));
 useEffect(()=>{document.documentElement.dataset.theme=theme;sv("ss_theme",theme)},[theme]);useEffect(()=>sv("ss_att",att),[att]);useEffect(()=>sv("ss_leaves",leaves),[leaves]);
 useEffect(()=>{setLd(true);const t=setTimeout(()=>setLd(false),450);return()=>clearTimeout(t)},[page,auth]);
 const toast=(m,bad)=>{setTt({m,bad});setTimeout(()=>setTt(null),2600)};
 const T=tt&&<div className="toast" style={tt.bad?{background:"var(--r)"}:{}}>{tt.m}</div>;
 if(!auth)return <><Login toast={toast} onLogin={(r,rm)=>{const a={role:r};setAuth(a);setPage("dash");if(rm)sv("ss_auth",a)}}/>{T}</>;
 const role=auth.role,nav=NAV[role],pend=leaves.filter(l=>l.status==="Pending").length;
 const body=ld?<div className="g4"><div className="sk"/><div className="sk"/><div className="sk"/><div className="sk"/></div>:
  page==="dash"?(role==="Parent"?<ParentDash att={att} leaves={leaves}/>:<TeacherDash att={att} setPage={setPage}/>):
  page==="hist"?<History att={att}/>:page==="mark"?<Mark att={att} setAtt={setAtt} toast={toast}/>:page==="dir"?<Directory att={att}/>:
  page==="leave"?<Leaves role={role} leaves={leaves} setLeaves={setLeaves} toast={toast}/>:page==="notif"?<Notif role={role} leaves={leaves}/>:
  <Settings role={role} theme={theme} setTheme={setTheme} toast={toast}/>;
 return <div className="app"><aside className={"side"+(col?" c":"")+(open?" open":"")}>
  <div className="row" style={{padding:"0 8px 16px",flexWrap:"nowrap"}}><img src={LOGO} alt="Smart School" width="40" height="40" style={{objectFit:"contain"}}/><b className="lb" style={{fontSize:18}}>Smart School</b></div>
  {nav.map(([k,i,l])=><button key={k} className={"nv"+(page===k?" on":"")} onClick={()=>{setPage(k);setOpen(false)}}><span>{i}</span><span className="lb">{l}</span></button>)}
  <button className="nv hide-m" onClick={()=>setCol(!col)}><span>{col?"➡️":"⬅️"}</span><span className="lb">Collapse</span></button></aside>
  <div className="main"><header className="top"><button className="ib ham" aria-label="Menu" onClick={()=>setOpen(!open)}>☰</button><div className="sp"><b>{role==="Parent"?"Rajesh Sharma":"Mrs. Priya Sharma"}</b><div className="mu hide-m">Smart Public School</div></div>
   <button className="ib" aria-label="Theme" onClick={()=>setTheme(theme==="dark"?"light":"dark")}>{theme==="dark"?"☀️":"🌙"}</button>
   <button className="ib" aria-label="Notifications" onClick={()=>setPage("notif")}>🔔{pend>0&&<span className="bd">{pend}</span>}</button>
   <button className="ib" aria-label="Settings" onClick={()=>setPage("set")}>⚙️</button>
   <button className="btn s sm" onClick={()=>setOut(true)}>Logout</button></header>
   <main className="pg" key={page}>{body}</main></div>
  {out&&<div className="mod"><div className="card"><h3 style={{marginTop:0}}>Log out?</h3><p className="mu">You will return to the login screen. Saved data stays on this device.</p><div className="row"><button className="btn red sp" onClick={()=>{setAuth(null);sv("ss_auth",null);setOut(false)}}>Logout</button><button className="btn s sp" onClick={()=>setOut(false)}>Stay</button></div></div></div>}{T}</div>}

