window.Store = {
 get(key, fallback){try{return JSON.parse(localStorage.getItem("aa_"+key)) ?? fallback}catch{return fallback}},
 set(key,value){localStorage.setItem("aa_"+key,JSON.stringify(value));return value},
 user(){return this.get("user",null)},
 progress(){return this.get("progress",{done:[],attempts:0,correct:0,history:[],last:null})},
 markDone(id){const p=this.progress();if(!p.done.includes(id))p.done.push(id);p.last=id;this.set("progress",p);return p},
 record(correct,topic){const p=this.progress();p.attempts++;if(correct)p.correct++;p.history.push({correct,topic,date:new Date().toISOString()});this.set("progress",p);return p},
 tickets(){return this.get("tickets",[])},
 saveTickets(t){this.set("tickets",t)},
};
window.esc = s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
window.pct = ()=>{const p=Store.progress();return Math.round(p.done.length/48*100)};
window.toast = msg=>{let el=document.querySelector(".toast");if(!el){el=document.createElement("div");el.className="toast";document.body.append(el)}el.textContent=msg;setTimeout(()=>el.remove(),2800)};
