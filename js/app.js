// Exam application logic. BANK and ANSWER_KEY are loaded by index HTML before this file.
const DOMAIN_INFO = {
1:["Databricks Intelligence Platform","6%"],2:["Data Ingestion and Loading","21%"],3:["Data Transformation and Modeling","22%"],4:["Working with Lakeflow Jobs","16%"],5:["Implementing CI/CD","10%"],6:["Troubleshooting, Monitoring, and Optimization","10%"],7:["Governance and Security","15%"]
};
let mode="practice", session=[], index=0, answers={}, flags={}, submitted=false, lastConfig=null;
const $=id=>document.getElementById(id);
function shuffle(a){let x=[...a];for(let i=x.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]]}return x}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function init(){
 $('domains').innerHTML=Object.entries(DOMAIN_INFO).map(([id,v])=>`<label class="domain"><input type="checkbox" value="${id}" checked onchange="updateCountOptions()"><span><strong>Domain ${id}: ${v[0]}</strong><em>${v[1]} exam weight · ${BANK.filter(q=>q.domain==id).length} questions</em></span></label>`).join("");
 $('domainSummary').innerHTML=Object.entries(DOMAIN_INFO).map(([id,v])=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--line);font-size:12px"><span><b>D${id}</b> · ${v[0]}</span><b>${BANK.filter(q=>q.domain==id).length}</b></div>`).join("");
 updateCountOptions();showBest();
}
function setMode(m){mode=m;$('practiceMode').classList.toggle('active',m==="practice");$('examMode').classList.toggle('active',m==="exam")}
function selectedDomains(){return [...document.querySelectorAll('#domains input:checked')].map(x=>Number(x.value))}
function updateCountOptions(){let n=BANK.filter(q=>selectedDomains().includes(q.domain)).length;[...$('count').options].forEach(o=>{if(o.value!=="all"){o.disabled=Number(o.value)>n}});$('count').value="all"}
function startExam(){
 let ds=selectedDomains();if(!ds.length){alert("Pumili ng kahit isang domain.");return}
 let pool=shuffle(BANK.filter(q=>ds.includes(q.domain)));let wanted=$('count').value==="all"?pool.length:Number($('count').value);
 session=pool.slice(0,Math.min(wanted,pool.length)).map(q=>({...q,displayChoices:Object.entries(q.choices).sort(([a],[b])=>a.localeCompare(b)).map(([letter,text])=>({letter,text}))}));
 lastConfig={domains:ds,count:$('count').value,mode};answers={};flags={};index=0;submitted=false;
 $('setup').style.display='none';$('results').style.display='none';$('exam').style.display='block';$('sessionLabel').textContent=mode==="practice"?"Practice mode · answers after completion":"Exam mode · answers hidden until submission";
 $('sideTotal').textContent=session.length;render();
}
function answeredCount(){return Object.keys(answers).filter(k=>answers[k]).length}
function render(){
 let q=session[index],n=session.length,ans=answers[q.id];
 $('progressText').textContent=`Question ${index+1} of ${n}`;$('progressBar').style.width=`${(index+1)/n*100}%`;
 $('answeredText').textContent=`${answeredCount()} answered`;$('sideAnswered').textContent=answeredCount();$('sideRemaining').textContent=n-answeredCount();
 $('domainTag').textContent=`Domain ${q.domain} · ${q.domainTitle}`;$('qid').textContent=q.id;$('questionText').innerHTML=q.question;
 $('flagTag').style.display=flags[q.id]?"inline-block":"none";$('flagBtn').textContent=flags[q.id]?"⚑ Unflag":"⚑ Flag";
 $('choices').innerHTML=q.displayChoices.map(c=>{let cls="choice"+(ans===c.letter?" selected":"");if(submitted&&c.letter===ANSWER_KEY[q.id].answer)cls+=" correct";if(submitted&&ans===c.letter&&ans!==ANSWER_KEY[q.id].answer)cls+=" wrong";return `<div class="${cls}" onclick="choose('${c.letter}')"><span class="letter">${c.letter}</span><span>${c.text}</span></div>`}).join("");
 let fb=$('feedback');fb.className="feedback";fb.innerHTML="";
 if(submitted&&ans){let ok=ans===ANSWER_KEY[q.id].answer;fb.classList.add("show",ok?"good":"bad");fb.innerHTML=`<strong>${ok?"✓ Correct!":"✕ Not quite. Correct answer: "+ANSWER_KEY[q.id].answer}</strong><p>${escapeHtml(ANSWER_KEY[q.id].explanation)}</p>${ANSWER_KEY[q.id].source?`<p><a href="${escapeHtml(ANSWER_KEY[q.id].source)}" target="_blank" rel="noopener">Source reference ↗</a></p>`:""}`}
 $('prevBtn').disabled=index===0;$('nextBtn').textContent=index===n-1?"Finish →":"Next →";
 $('qgrid').innerHTML=session.map((x,i)=>`<button class="qnum ${i===index?"current":""} ${answers[x.id]?"done":""} ${flags[x.id]?"flag":""}" onclick="goTo(${i})">${i+1}</button>`).join("");
}
function choose(letter){if(submitted)return;let q=session[index];answers[q.id]=letter;render()}
function move(delta){if(index===session.length-1&&delta>0){confirmFinish();return}index=Math.max(0,Math.min(session.length-1,index+delta));render()}
function goTo(i){index=i;render()}
function toggleFlag(){let id=session[index].id;flags[id]=!flags[id];render()}
function confirmFinish(){let unanswered=session.length-answeredCount();if(unanswered&&!confirm(`${unanswered} question(s) are unanswered. Submit anyway?`))return;finish()}
function finish(){
 submitted=true;$('exam').style.display='none';$('results').style.display='block';
 let correct=session.filter(q=>answers[q.id]===ANSWER_KEY[q.id].answer).length,wrong=answeredCount()-correct,skip=session.length-answeredCount(),pct=Math.round(correct/session.length*100);
 $('scorePct').textContent=pct+"%";$('resultTitle').textContent=pct>=80?"Great work!":pct>=60?"Good effort — keep practicing.":"Keep going — review the explanations and try again.";
 $('resultSubtitle').textContent=`You scored ${correct} out of ${session.length} questions.`;$('correctCount').textContent=correct;$('incorrectCount').textContent=wrong;$('skippedCount').textContent=skip;
 let rows=Object.entries(DOMAIN_INFO).map(([d,v])=>{let qs=session.filter(q=>q.domain==d);if(!qs.length)return "";let c=qs.filter(q=>answers[q.id]===ANSWER_KEY[q.id].answer).length;return `<tr><td>Domain ${d}: ${v[0]}</td><td>${c}/${qs.length}</td><td>${Math.round(c/qs.length*100)}%</td></tr>`}).join("");
 $('breakdownWrap').innerHTML=`<h3>Domain breakdown</h3><table class="breakdown"><thead><tr><th>Domain</th><th>Score</th><th>Accuracy</th></tr></thead><tbody>${rows}</tbody></table>`;
 try{let old=JSON.parse(localStorage.getItem("dbxExamBest")||"{}");let key=mode;if(!old[key]||pct>old[key].pct){old[key]={pct,correct,total:session.length,date:new Date().toLocaleDateString()};localStorage.setItem("dbxExamBest",JSON.stringify(old))}}catch(e){}
 showBest();$('review').style.display='none';$('reviewList').innerHTML="";
}
function showReview(){
 $('review').style.display='block';
 $('reviewList').innerHTML=session.map((q,i)=>{let a=answers[q.id],ok=a===ANSWER_KEY[q.id].answer;return `<div class="reviewitem"><div class="qmeta"><span class="tag">${q.id}</span><span class="tag">Domain ${q.domain}</span><span class="${ok?"correcttext":"wrongtext"}">${a?(ok?"Correct":"Incorrect"):"Unanswered"}</span></div><h4>${i+1}. ${q.question}</h4>${q.displayChoices.map(c=>`<p style="${c.letter===ANSWER_KEY[q.id].answer?"color:#16845b;font-weight:750":c.letter===a&&a!==ANSWER_KEY[q.id].answer?"color:#c43d45":""}">${c.letter}. ${c.text} ${c.letter===ANSWER_KEY[q.id].answer?"✓ Correct answer":c.letter===a?"← Your answer":""}</p>`).join("")}<p><b>Explanation:</b> ${escapeHtml(ANSWER_KEY[q.id].explanation)}</p>${ANSWER_KEY[q.id].source?`<p><a href="${escapeHtml(ANSWER_KEY[q.id].source)}" target="_blank" rel="noopener">Source reference ↗</a></p>`:""}</div>`}).join("");
 $('review').scrollIntoView({behavior:"smooth"});
}
function backToSetup(){if(!submitted&&session.length&&!confirm("Exit this session? Your current answers will not be scored."))return;$('exam').style.display='none';$('results').style.display='none';$('setup').style.display='block';window.scrollTo({top:0,behavior:"smooth"})}
function retake(){if(!lastConfig)return;let cfg=lastConfig;[...document.querySelectorAll('#domains input')].forEach(x=>x.checked=cfg.domains.includes(Number(x.value)));$('count').value=cfg.count;setMode(cfg.mode);startExam()}
function showBest(){try{let b=JSON.parse(localStorage.getItem("dbxExamBest")||"{}");let p=b.practice?`Practice best: <b>${b.practice.pct}%</b> (${b.practice.correct}/${b.practice.total})`:"Practice: no completed session yet";let e=b.exam?`Exam best: <b>${b.exam.pct}%</b> (${b.exam.correct}/${b.exam.total})`:"Exam: no completed session yet";$('bestScore').innerHTML=p+"<br>"+e+"<br><small>Saved on this browser only.</small>"}catch(e){}}
init();

