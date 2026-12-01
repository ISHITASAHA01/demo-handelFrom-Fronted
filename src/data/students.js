export const NAMES=["Aarav Sharma","Ananya Gupta","Vihaan Verma","Diya Patel","Arjun Singh","Ishita Rao","Kabir Mehta","Saanvi Iyer","Reyansh Nair","Myra Kapoor","Aditya Joshi","Kiara Bansal","Vivaan Malhotra","Anika Reddy","Krish Chopra","Navya Agarwal","Rohan Das","Tara Menon"];
export const CLS=["5A","6B","7A"];
export const STU=NAMES.map((n,i)=>({id:"STU2026"+String(i+1).padStart(3,"0"),name:n,cls:CLS[Math.floor(i/6)],roll:(i%6)+12,parent:"Mr. "+n.split(" ")[1]+" Sr.",phone:"+91 98"+String(10000000+i*377311).slice(0,8),idx:i}));
STU[0].parent="Rajesh Sharma";
export const today=new Date().toISOString().slice(0,10);
export const ST=["Present","Absent","Late","On Leave"];
export const seed=(i,d)=>{const h=(i*7+new Date(d).getDate()*3)%17;return h===0?"Absent":h===5?"Late":h===9&&i%2?"On Leave":"Present"};
export const stat=(att,d,s)=>(att[d]&&att[d][s.id])||seed(s.idx,d);
