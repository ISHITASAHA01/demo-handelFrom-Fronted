import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function Settings({role,theme,setTheme,toast}){
 const[o,setO]=useState(ls("ss_prefs",{email:true,sms:false,alerts:true,lang:"English"})),[pw,setPw]=useState({a:"",b:""}),[ph,setPh]=useState(null);
 const up=(k,v)=>{const n={...o,[k]:v};setO(n);sv("ss_prefs",n)};
 const T=({k,l})=><div className="row" style={{padding:"8px 0"}}><span className="sp">{l}</span><button className={"tg"+(o[k]?" on":"")} aria-label={l} onClick={()=>up(k,!o[k])}/></div>;
 return <div className="g2"><div className="card"><h3 style={{marginTop:0}}>Profile</h3><div className="row"><span className="av" style={{width:70,height:70,overflow:"hidden"}}>{ph?<img src={ph} width="70" height="70" style={{objectFit:"cover"}} alt=""/>:role[0]}</span><input type="file" accept="image/*" style={{maxWidth:200}} onChange={e=>{const f=e.target.files[0];if(f){setPh(URL.createObjectURL(f));toast("Photo updated (preview)")}}}/></div><p><b>{role==="Parent"?"Rajesh Sharma":"Mrs. Priya Sharma"}</b><br/><span className="mu">{role==="Parent"?"Parent of Aarav Sharma · 5A":"TCH2026001 · Mathematics · 5A, 6B, 7A"}</span></p>
 <h3>Change Password</h3><div style={{display:"grid",gap:8}}><input type="password" placeholder="New password" value={pw.a} onChange={e=>setPw({...pw,a:e.target.value})}/><input type="password" placeholder="Confirm password" value={pw.b} onChange={e=>setPw({...pw,b:e.target.value})}/><button className="btn" onClick={()=>pw.a.length<4?toast("Min 4 characters",1):pw.a!==pw.b?toast("Passwords do not match",1):(toast("Password updated (demo)"),setPw({a:"",b:""}))}>Update</button></div></div>
 <div className="card"><h3 style={{marginTop:0}}>Preferences</h3><T k="email" l="Email notifications"/><T k="sms" l="SMS notifications"/><T k="alerts" l="Attendance alerts"/><div className="row" style={{padding:"8px 0"}}><span className="sp">Dark theme</span><button className={"tg"+(theme==="dark"?" on":"")} aria-label="Dark theme" onClick={()=>setTheme(theme==="dark"?"light":"dark")}/></div><label>Language<select value={o.lang} onChange={e=>up("lang",e.target.value)}>{["English","Hindi","Marathi","Tamil"].map(x=><option key={x}>{x}</option>)}</select></label><T k="priv" l="Show profile to other parents"/></div></div>}

