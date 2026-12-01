import {useState,useEffect,useMemo} from "react";
import {ls,sv} from "../utils/storage";
import {NAMES,CLS,STU,today,ST,seed,stat} from "../data/students";
import {Counter,Stat,Bars,Ring,Tag,Empty} from "../components/ui";

export function Notif({role,leaves}){
 const base=role==="Parent"?["Your child has been marked Present.","New message from class teacher.","Upcoming: Parent-Teacher Meeting on 15 Dec.","Half-Yearly Exams begin 20 Dec."]:["Attendance for Class 6B is pending today.","New message from Rajesh Sharma.","Staff meeting at 3:30 PM.","Half-Yearly Exams begin 20 Dec."];
 const lv=leaves.filter(l=>role==="Teacher"?l.status==="Pending":l.student==="Aarav Sharma").map(l=>role==="Teacher"?l.student+" requested leave ("+l.from+").":"Leave request "+l.status.toLowerCase()+" for "+l.from+".");
 return <div className="card"><h2 style={{marginTop:0}}>Notifications</h2>{[...lv,...base].map((n,i)=><div key={i} className="row" style={{padding:"10px 0",borderBottom:"1px solid var(--bd)"}}>🔔 <span>{n}</span></div>)}</div>}

