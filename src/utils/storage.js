export const ls=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
export const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
