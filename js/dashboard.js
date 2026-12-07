const p=Store.progress(), done=p.done.length, total=Object.keys(LESSONS).length, accuracy=p.attempts?Math.round(p.correct/p.attempts*100):0;
const next=Object.values(LESSONS).find(l=>!p.done.includes(l.id))||Object.values(LESSONS)[0];
const tips=COURSE.tips,tip=tips[new Date().getDate()%tips.length];
document.getElementById("main").innerHTML=`
<div class="page-head"><div><div class="eyebrow">Student workspace / Home</div><h1>Welcome back, ${esc(Store.user()?.username||"learner")} 👋</h1><p class="sub">Ready to make some progress? Your next Algebra 1 step is waiting.</p></div><span class="pill blue">Florida Algebra 1 · 2026–27</span></div>
<section class="hero"><div class="eyebrow" style="color:#bde8ff">YOUR CLASSROOM IS READY</div><h1>Small steps. Big math wins.</h1><p>Pick up where you left off, practice a tricky skill, or explore a new topic. You’ve got this.</p><div class="hero-actions"><a class="btn" href="lesson.html?id=${next.id}">▶ Continue: ${esc(next.title)}</a><a class="btn secondary" href="course.html">Browse course modules</a></div></section>
<div class="grid four">
 <div class="card"><div class="stat"><div class="stat-icon">▤</div><div><strong>${done}/${total}</strong><small>Lessons completed</small></div></div><div class="progress" style="margin-top:15px"><i style="width:${Math.round(done/total*100)}%"></i></div></div>
 <div class="card"><div class="stat"><div class="stat-icon">✓</div><div><strong>${accuracy}%</strong><small>Practice accuracy</small></div></div><p style="font-size:12px;margin-top:13px">${p.correct} correct out of ${p.attempts} attempts</p></div>
 <div class="card"><div class="stat"><div class="stat-icon">⚡</div><div><strong>${p.attempts}</strong><small>Questions attempted</small></div></div><p style="font-size:12px;margin-top:13px">Every question is progress.</p></div>
 <div class="card"><div class="stat"><div class="stat-icon">🏆</div><div><strong>${done>=10?'Rising star':'Getting started'}</strong><small>Learning status</small></div></div><p style="font-size:12px;margin-top:13px">Keep building your skills.</p></div>
</div>
<div class="split"><section>
 <div class="section-title"><h2>Continue learning</h2><a href="course.html">View all modules →</a></div>
 <div class="card"><div class="module-card"><div class="module-num">→</div><div style="flex:1"><span class="pill blue">${esc(next.module)}</span><h3 style="margin-top:8px">${esc(next.title)}</h3><p>${esc(next.objective)}</p><div class="form-actions"><a class="btn" href="lesson.html?id=${next.id}">Open lesson</a><a class="btn secondary" href="practice.html">Practice this skill</a></div></div></div></div>
 <div class="section-title"><h2>Your course modules</h2><a href="course.html">Open course →</a></div>
 <div class="grid two">${COURSE.modules.slice(0,4).map((m,i)=>`<a class="card" href="course.html#${m.id}" style="color:inherit"><div class="module-card"><div class="module-num">${i+1}</div><div style="flex:1"><h3>${esc(m.title)}</h3><p>${m.lessons.length} lessons · ${esc(m.standard)}</p><div class="progress"><i style="width:${Math.round(m.lessons.filter(l=>p.done.includes(l[0])).length/m.lessons.length*100)}%"></i></div></div></div></a>`).join("")}</div>
 </section><aside>
 <div class="section-title"><h2>Today's study boost</h2></div><div class="card"><span class="pill yellow">TIP OF THE DAY</span><h3 style="margin-top:12px">Make the math make sense</h3><p>${esc(tip)}</p></div>
 <div class="section-title"><h2>Quick launch</h2></div><div class="card">${[["⌁","Graphing calculator","math-lab.html"],["✎","Random practice","practice.html"],["▣","Formula & study library","resources.html"],["♡","Ask for help","tickets.html"]].map(x=>`<a class="list-row" href="${x[2]}" style="color:inherit"><div class="row-icon">${x[0]}</div><div class="row-main"><b>${x[1]}</b><small>Open workspace</small></div><span class="row-end">→</span></a>`).join("")}</div>
 <div class="section-title"><h2>Daily challenge</h2><span class="pill blue">1 question</span></div><div class="card"><p class="eyebrow">WARM UP</p><div class="question" style="font-size:20px">Solve: 4x − 7 = 17</div><a class="btn secondary" href="practice.html">Try a practice set</a></div>
 </aside></div><footer>Algebra 1 Academy · Built for curious learners. Florida standards references should be checked against the current FDOE course documents.</footer>`;
