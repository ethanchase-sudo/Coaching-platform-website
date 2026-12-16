/* Member portal screens */
const SIDE = [
  ['dashboard','Dashboard',ic.home],['lesson','My Lessons',ic.book],['support','Questions & Support',ic.chat,2],
  ['videos','Video Submissions',ic.video],['social','Social Media Posts',ic.share],['progress','My Progress',ic.chart],['settings','Account Settings',ic.gear]
];
const CRUMB = {dashboard:'Dashboard',lesson:'My Lessons',support:'Questions & Support',videos:'Video Submissions',social:'Social Media Post Submissions',progress:'My Progress',settings:'Account Settings',next:'What\'s Next'};
const LABEL = {dashboard:'05 Member Dashboard',lesson:'06 Lesson Interface',support:'07 Questions & Support',videos:'08 Video Submissions',social:'09 Social Post Submissions',progress:'10 My Progress',settings:'11 Account Settings',next:'12 Program Complete – Next Steps'};

function renderPortal(page, preview){
  const body = ({dashboard:pDashboard,lesson:pLesson,support:pSupport,videos:pVideos,social:pSocial,progress:pProgress,settings:pSettings,next:pNext})[page]();
  return `<div class="portal" ${preview?'':`data-screen-label="${LABEL[page]}"`}>
  <aside class="side">
    ${logo(true)}
    <div class="side-label">Learn</div>
    <nav>${SIDE.slice(0,2).map(s=>sideLink(s,page)).join('')}</nav>
    <div class="side-label">Coaching</div>
    <nav>${SIDE.slice(2,5).map(s=>sideLink(s,page)).join('')}</nav>
    <div class="side-label">You</div>
    <nav>${SIDE.slice(5).map(s=>sideLink(s,page)).join('')}<a href="#home">${ic.logout}Logout</a></nav>
    <div class="side-foot">
      <div class="side-upsell"><div class="eyebrow">One-on-One</div><p>Want personal guidance from Derek?</p><a href="#next">Explore private coaching</a></div>
      <div class="side-user"><div class="avatar">AM</div><div><b>Alex Morgan</b><span>Program Two</span></div></div>
    </div>
  </aside>
  <div class="scrim" data-act="side"></div>
  <div class="main">
    <div class="ptop">
      <button class="icon-btn side-toggle" data-act="side" aria-label="Menu">${ic.menu}</button>
      <div class="crumbs">Member Portal <span>/</span> <b>${CRUMB[page]}</b></div>
      <div class="search">${ic.search} Search lessons…</div>
      <button class="icon-btn" aria-label="Notifications">${ic.bell}<span class="dot"></span></button>
    </div>
    ${body}
  </div></div>`;
}
const sideLink = ([k,l,i,c],page) => `<a href="#${k}" class="${page===k?'on':''}">${i}${l}${c?`<span class="cnt">${c}</span>`:''}</a>`;

/* ---------- Dashboard ---------- */
function pDashboard(){
  return `<div class="pcontent">
  <div class="welcome">
    <div class="wc">
      <div class="eyebrow gold">Wednesday, 16 December</div>
      <h1>Welcome back, <em>Alex.</em></h1>
      <p>${ed('d-lead','You\'re making steady progress. Pick up right where you left off — your next lesson is ready.')}</p>
      <div class="next"><div class="thumb"><img src="${IMG.workshop}" alt=""><span class="play-dot">${ic.play}</span></div><div><small>Up next · Module 3</small><b>Applying the framework</b></div></div>
      <a href="#lesson" class="btn btn-light">Continue Learning ${ic.arrow}</a>
    </div>
    <div class="wimg"><img src="${IMG.study}" alt=""><div class="ring-wrap">${ring(58,64,6,'var(--sage)')}<div><b>58%</b><span>Program Two complete</span></div></div></div>
  </div>
  <div class="stats">
    <div class="stat"><div class="top">Enrolled Programs<span class="ic">${ic.layers}</span></div><div class="val">2</div><div class="foot">1 active · 1 starting Jan</div></div>
    <div class="stat"><div class="top">Lessons Completed<span class="ic">${ic.check}</span></div><div class="val">11 <small>/ 20</small></div><div class="bar"><i style="width:55%"></i></div></div>
    <div class="stat"><div class="top">Lessons Remaining<span class="ic">${ic.book}</span></div><div class="val">9</div><div class="foot">≈ 1h 52m of video</div></div>
    <div class="stat"><div class="top">Pending Submissions<span class="ic gold">${ic.clock}</span></div><div class="val">3</div><div class="foot">2 videos · 1 social post</div></div>
  </div>
  <div class="dash-grid">
    <div class="dash-col">
      <div class="card"><div class="card-h"><h3>Recently accessed</h3><a href="#lesson">All lessons →</a></div><div class="card-b" style="padding-top:6px;padding-bottom:6px">
        ${[['Applying the framework','Module 3 · Lesson 2',35,IMG.workshop],['Lesson title placeholder','Module 3 · Lesson 1',100,IMG.mentor],['Module 2 reflection','Module 2 · Lesson 4',100,IMG.office]].map(([t,m,p,im])=>`
        <a href="#lesson" class="recent-lesson"><div class="thumb"><img src="${im}" alt=""><span class="play-dot">${ic.play}</span></div><div class="info"><small>${m}</small><b>${t}</b><div class="bar ${p==100?'':'gold'}"><i style="width:${p}%"></i></div></div><span class="pill ${p==100?'done':'review'}">${p==100?'Done':p+'%'}</span></a>`).join('')}
      </div></div>
      <div class="card"><div class="card-h"><h3>Active programs</h3><a href="#progress">View progress →</a></div><div class="card-b" style="padding-top:6px;padding-bottom:6px">
        <div class="course-row"><img src="${IMG.workshop}" alt=""><div class="info"><b>Program Two</b><small>Module 3 of 6 · 11 of 20 lessons</small><div class="bar" style="margin-top:8px"><i style="width:58%"></i></div></div><span class="pct">58%</span></div>
        <div class="course-row"><img src="${IMG.office}" alt=""><div class="info"><b>Program Three</b><small>Unlocks 12 January</small><div class="bar" style="margin-top:8px"><i style="width:0%"></i></div></div><span class="pct">0%</span></div>
      </div></div>
      <div class="card"><div class="card-h"><h3>Recent submissions</h3><a href="#videos">All →</a></div><div class="card-b" style="padding:0">
        <table class="lesson-table"><thead><tr><th>Submission</th><th>Status</th><th>Submitted</th></tr></thead><tbody>
        <tr><td><b>Practice video – week 5</b></td><td><span class="pill review">In review</span></td><td>Dec 14</td></tr>
        <tr><td><b>Instagram post draft</b></td><td><span class="pill done">Feedback ready</span></td><td>Dec 12</td></tr>
        <tr><td><b>Practice video – week 4</b></td><td><span class="pill done">Feedback ready</span></td><td>Dec 7</td></tr>
        </tbody></table></div></div>
    </div>
    <div class="dash-col">
      <div class="card"><div class="card-h"><h3>Quick access</h3></div><div class="card-b"><div class="quick">
        <a href="#support">${ic.chat}Ask a question</a><a href="#videos">${ic.video}Submit a video</a><a href="#social">${ic.share}Submit a post</a><a href="#progress">${ic.chart}My progress</a></div></div></div>
      <div class="card"><div class="card-h"><h3>Upcoming</h3></div><div class="card-b"><div class="upcoming">
        <div><span class="date"><b>18</b><small>Dec</small></span><p>Video assignment due<small>Module 3 · Show your work</small></p></div>
        <div><span class="date"><b>21</b><small>Dec</small></span><p>Module 4 unlocks<small>Refining Your Approach</small></p></div>
        <div><span class="date"><b>08</b><small>Jan</small></span><p>Live Q&A with Derek<small>Online · 6:00 pm</small></p></div>
      </div></div></div>
      <div class="card"><div class="card-h"><h3>Questions & feedback</h3><a href="#support">Open →</a></div><div class="card-b" style="padding-top:4px;padding-bottom:4px"><ul class="activity">
        <li><span class="ad g">${ic.chat}</span><p><b>Derek</b> answered your question about Module 3.<small>2 hours ago</small></p></li>
        <li><span class="ad y">${ic.video}</span><p>Feedback ready on <b>Practice video – week 4</b>.<small>Yesterday</small></p></li>
        <li><span class="ad">${ic.award}</span><p>You earned <b>Module 2 Complete</b>.<small>3 days ago</small></p></li>
        <li><span class="ad">${ic.share}</span><p>Social post submitted for review.<small>4 days ago</small></p></li>
      </ul></div></div>
    </div>
  </div></div>`;
}

/* ---------- Lesson ---------- */
function pLesson(){
  let total=0, done=0;
  CURRIC.forEach(m=>m.lessons.forEach(l=>{total++; if(l[2]==='d')done++;}));
  const mods = CURRIC.map(m=>{
    const d=m.lessons.filter(l=>l[2]==='d').length, open=m.lessons.some(l=>l[2]==='c'), locked=m.lessons.every(l=>l[2]==='l');
    return `<div class="module ${open?'open':''}"><button class="module-h" data-act="mod"><span class="mn">${m.n}</span><span class="mt"><b>${ed('m-'+m.n,m.t)}</b><small>${locked?ic.lock.replace('<svg','<svg style="width:11px;height:11px;vertical-align:-1px"')+' Locked · ':''}${d}/${m.lessons.length} lessons</small></span><span class="chev">${ic.chev}</span></button>
    <div class="module-b">${m.lessons.map(([t,dur,s],i)=>`<button class="lrow ${({d:'done',c:'cur',l:'locked',o:''})[s]}" ${s==='l'?'disabled':''}><span class="st">${s==='d'?ic.check:s==='l'?ic.lock:''}</span><span class="lt">${t}</span><span class="dur">${dur}</span></button>`).join('')}</div></div>`;
  }).join('');
  return `<div class="lesson">
  <div class="lesson-main">
    <div class="lesson-top"><span class="mod">Program Two &nbsp;·&nbsp; Module 3: Putting It Into Practice &nbsp;·&nbsp; Lesson 2 of 4</span><span class="pill review">In progress</span></div>
    <h1>${ed('l-title','Applying the framework')}</h1>
    <div class="lesson-meta"><span>${ic.clock}16 min video</span><span>${ic.file}3 resources</span><span>${ic.video}Includes assignment</span></div>
    <div class="video" data-act="play"><img src="${IMG.workshop}" alt=""><span class="vlabel">Lesson video</span><span class="vplay">${ic.play}</span><div class="vbar"><span>0:00</span><span class="track"><i></i></span><span>16:20</span></div></div>
    <div class="video-note">[ video embed — paste Vimeo / YouTube / Wistia link here ]</div>
    <div class="lesson-tabs"><button class="on" data-tab="ov">Overview</button><button data-tab="res">Resources</button><button data-tab="notes">My Notes</button></div>
    <div class="prose" data-pane="ov">
      <p>${ed('l-p1','This is the lesson introduction. Derek can describe what this lesson covers, why it matters and what members should be able to do by the end. All lesson text is editable — click “Edit content” to try it.')}</p>
      <h2>${ed('l-h1','What you\'ll learn')}</h2>
      <ul><li>${ed('l-b1','Key learning outcome one for this lesson')}</li><li>${ed('l-b2','Key learning outcome two, described in a sentence')}</li><li>${ed('l-b3','A practical skill members will apply in the assignment')}</li></ul>
      <div class="pullquote">${ed('l-q','“A highlighted insight or key takeaway from the lesson can sit here to reinforce the main idea.”')}</div>
      <p>${ed('l-p2','Use this space for supporting written content: step-by-step explanations, examples, or a summary of the video. Images and diagrams can be added below.')}</p>
      <div class="figure-row"><figure><img src="${IMG.mentor}" alt=""><figcaption>${ed('l-fc1','Supporting image caption')}</figcaption></figure><figure><div class="ph-img">supporting diagram<br>or worksheet preview</div><figcaption>${ed('l-fc2','Diagram placeholder')}</figcaption></figure></div>
      <h2>${ed('l-h2','Your assignment')}</h2>
      <p>${ed('l-p3','Describe the practical task for this lesson. When finished, members can submit a video or social post for Derek\'s feedback.')}</p>
      <h2>Downloadable materials</h2>
      ${downloads()}
    </div>
    <div class="prose" data-pane="res" style="display:none">${downloads()}</div>
    <div class="prose" data-pane="notes" style="display:none"><textarea class="textarea" style="min-height:220px" placeholder="Write private notes for this lesson…"></textarea><button class="btn btn-primary btn-sm" style="margin-top:12px" data-act="toast" data-msg="Notes saved">Save notes</button></div>
    <div class="lesson-nav">
      <a href="#lesson" class="pn"><small>${ic.arrowL} Previous lesson</small>Lesson title placeholder</a>
      <button class="btn btn-sage btn-complete" data-act="complete">${ic.check} Mark as Complete</button>
      <a href="#lesson" class="pn r"><small>Next lesson ${ic.arrow}</small>Case study review</a>
    </div>
  </div>
  <aside class="curric">
    <div class="curric-h"><div class="eyebrow">Course content</div><h3>Program Two</h3><div class="row"><span>${done} of ${total} lessons</span><span>${Math.round(done/total*100)}%</span></div><div class="bar"><i style="width:${done/total*100}%"></i></div></div>
    ${mods}
  </aside></div>`;
}
const downloads = () => `<div class="downloads">${[['PDF','Lesson workbook','2.4 MB'],['PDF','Framework cheat-sheet','640 KB'],['XLS','Practice tracker template','120 KB']].map(([t,n,s])=>`<a href="#" class="dl"><span class="ft">${t}</span><span class="info"><b>${n}</b><small>${t} · ${s}</small></span>${ic.download}</a>`).join('')}</div>`;

/* ---------- Support ---------- */
const THREADS = [
  {t:'Clarification on Module 3 framework', s:'done', st:'Answered', d:'Dec 15', l:'Module 3 · Lesson 2'},
  {t:'Struggling to stay consistent with exercises', s:'review', st:'Awaiting reply', d:'Dec 13', l:'General'},
  {t:'Which resource should I start with?', s:'done', st:'Answered', d:'Dec 2', l:'Module 1'},
  {t:'Can I re-submit my week 3 video?', s:'done', st:'Resolved', d:'Nov 28', l:'Submissions'},
];
function pSupport(){
  return `<div class="pcontent">
  <div class="ph"><div><div class="eyebrow">Coaching support</div><h1>Questions & Support</h1><p>Ask questions, describe challenges, or request clarification. Derek typically replies within 48 hours.</p></div></div>
  <div class="split">
    <div class="card"><div class="card-h"><h3>Ask a new question</h3></div><div class="card-b">
      <form data-form="question">
        <div class="field"><label>Related to</label><select class="select"><option>Module 3 · Applying the framework</option><option>General question</option><option>Submissions</option><option>Account & billing</option></select></div>
        <div class="field"><label>Subject</label><input class="input" placeholder="A short summary of your question"></div>
        <div class="field"><label>Your question or challenge</label><textarea class="textarea" placeholder="Describe what you're working on, where you're stuck, and what you've already tried…"></textarea></div>
        <div class="field"><label>Attachments (optional)</label><div class="drop" data-act="file">${ic.clip}<div><b>Click to attach</b> or drag files here</div><small>PDF, images or documents · up to 25 MB</small></div><div class="files"></div></div>
        <button class="btn btn-primary btn-block" type="submit">${ic.send} Submit Question</button>
      </form></div></div>
    <div class="card threads">
      <div class="thread-list"><div class="thread-filter"><button class="on">All</button><button>Open</button><button>Answered</button></div>
        ${THREADS.map((t,i)=>`<button class="titem ${i==0?'on':''}"><div class="r1"><span class="pill ${t.s}">${t.st}</span><small>${t.d}</small></div><b>${t.t}</b><small>${t.l}</small></button>`).join('')}</div>
      <div class="thread-view">
        <div class="tv-h"><span class="pill done">Answered</span><h3>Clarification on Module 3 framework</h3><small>Module 3 · Lesson 2 · Opened Dec 15</small></div>
        <div class="tv-body">
          <div class="msg me"><div class="avatar">AM</div><div><div class="meta"><b>You</b> · Dec 15, 9:12 am</div><div class="bub">${ed('t-q','I understand the first two steps of the framework, but I\'m unsure how to apply step three to my own situation. Could you give an example?')}</div><div class="file-chip" style="justify-content:flex-end;background:none;padding:6px 0">${ic.clip} my-notes.pdf</div></div></div>
          <div class="msg coach"><div class="avatar">D</div><div><div class="meta"><b>Derek</b> · Dec 15, 4:40 pm</div><div class="bub">${ed('t-a','Great question. Coach responses appear in this conversation view. Derek can write a detailed reply, link to a specific lesson, or attach a resource to help clarify.')}</div></div></div>
          <div class="msg me"><div class="avatar">AM</div><div><div class="meta"><b>You</b> · Dec 15, 6:02 pm</div><div class="bub">That makes sense — thank you! I'll try it in this week's assignment.</div></div></div>
        </div>
        <div class="tv-reply"><input class="input" placeholder="Write a follow-up…"><button class="btn btn-primary btn-sm" data-act="toast" data-msg="Follow-up sent">${ic.send}</button></div>
      </div>
    </div>
  </div></div>`;
}

/* ---------- Video submissions ---------- */
function pVideos(){
  const vids = [
    {t:'Practice video – week 5',d:'Submitted Dec 14',s:'review',st:'In review',im:IMG.record,dur:'4:12'},
    {t:'Practice video – week 4',d:'Submitted Dec 7',s:'done',st:'Feedback ready',im:IMG.workshop,dur:'3:48',fb:'Clear improvement on structure. Next time, slow down the opening and focus on one key point.',r:4},
    {t:'Module 2 assignment',d:'Submitted Nov 30',s:'done',st:'Feedback ready',im:IMG.mentor,dur:'6:05',fb:'Excellent work — you applied the principles exactly as intended. Ready for Module 3.',r:5},
    {t:'Practice video – week 3',d:'Submitted Nov 22',s:'done',st:'Feedback ready',im:IMG.convo,dur:'2:57',fb:'Good start. Re-watch Lesson 2.3 and try the exercise once more.',r:3},
    {t:'Introduction video',d:'Draft · not submitted',s:'pending',st:'Draft',im:IMG.office,dur:'1:30'},
  ];
  return `<div class="pcontent">
  <div class="ph"><div><div class="eyebrow">Coaching feedback</div><h1>Video Submissions</h1><p>Upload your practice and assignment videos to receive personal feedback from Derek.</p></div></div>
  <div class="card upload-card">
    <div class="ul"><div class="drop big" data-act="upload">${ic.upload}<div style="font-size:16px"><b>Drop your video here</b> or click to browse</div><small>MP4, MOV up to 2 GB · or paste a link on the right</small></div>
      <div class="uploading"><div class="row"><span><b>practice-week-6.mp4</b></span><span class="pct">0%</span></div><div class="bar gold"><i style="width:0%"></i></div></div></div>
    <div class="ur"><form data-form="video">
      <div class="field"><label>Video title</label><input class="input" placeholder="e.g. Practice video – week 6"></div>
      <div class="form-row"><div class="field"><label>Related lesson</label><select class="select"><option>Module 3 · Video assignment</option><option>Module 3 · Applying the framework</option><option>General practice</option></select></div><div class="field"><label>Or video link</label><input class="input" placeholder="https://"></div></div>
      <div class="field"><label>Description / context</label><textarea class="textarea" style="min-height:90px" placeholder="What should Derek focus on? Anything you'd like feedback on specifically?"></textarea></div>
      <button class="btn btn-primary btn-block" type="submit">Submit for Feedback ${ic.arrow}</button></form></div>
  </div>
  <div class="sec-title"><h2>Your submissions</h2><div class="seg"><button class="on">All (5)</button><button>In review (1)</button><button>Feedback (3)</button><button>Drafts (1)</button></div></div>
  <div class="sub-grid">${vids.map(v=>`<div class="vcard"><div class="vthumb"><img src="${v.im}" alt=""><span class="pill ${v.s}">${v.st}</span><span class="play-dot" style="width:44px;height:44px">${ic.play}</span><span class="dur">${v.dur}</span></div>
    <div class="vb"><h4>${v.t}</h4><small>${v.d}</small>
    ${v.fb?`<div class="feedback"><div class="fh"><span class="avatar">D</span>Derek's feedback<span class="stars">${'★'.repeat(v.r)}${'☆'.repeat(5-v.r)}</span></div>${v.fb}</div>`:v.s==='review'?`<div class="feedback wait"><div class="fh">${ic.clock.replace('<svg','<svg style="width:14px"')} Awaiting review</div>Typically reviewed within 3–5 days.</div>`:`<div class="feedback wait"><div class="fh">Draft</div><a href="#" style="color:var(--sage-d);text-decoration:underline">Continue editing</a></div>`}
    </div></div>`).join('')}</div></div>`;
}

/* ---------- Social posts ---------- */
const PLAT = {Instagram:['IG','#C1587A'],LinkedIn:['in','#3C6E9E'],TikTok:['TT','#26261F'],Facebook:['f','#4A66A0'],'X / Twitter':['X','#444']};
function pSocial(){
  const posts=[
    {t:'Weekly progress carousel',p:'Instagram',d:'Dec 12',s:'done',st:'Feedback ready',im:IMG.study,c:'Sharing what I learned this week in Module 3 — three key ideas that changed how I approach my practice…',fb:'Strong hook. Tighten slide 3 and add a clear call-to-action on the final slide.'},
    {t:'Reflection post draft',p:'LinkedIn',d:'Dec 10',s:'review',st:'In review',im:IMG.workspace,c:'Six weeks into my coaching program, here\'s the biggest lesson so far…'},
    {t:'Short-form video caption',p:'TikTok',d:'Dec 3',s:'done',st:'Feedback ready',im:IMG.record,c:'Day 21 of practice — here\'s the before and after.',fb:'Great energy. Move the result to the first 2 seconds to hold attention.'},
  ];
  return `<div class="pcontent">
  <div class="ph"><div><div class="eyebrow">Coaching feedback</div><h1>Social Media Post Submissions</h1><p>Share drafts or published posts and receive feedback from Derek before — or after — you go live.</p></div></div>
  <div class="split">
    <div class="card"><div class="card-h"><h3>Submit a post</h3></div><div class="card-b"><form data-form="social">
      <div class="field"><label>Post title</label><input class="input" placeholder="Give your post a working title"></div>
      <div class="field"><label>Platform</label><div class="platforms">${Object.entries(PLAT).map(([n,[a,c]],i)=>`<label><input type="radio" name="plat" ${i==0?'checked':''}><span class="pi" style="background:${c}">${a}</span>${n.split(' ')[0]}</label>`).join('')}</div></div>
      <div class="field"><label>Post URL</label><input class="input" placeholder="https:// (if already published)"></div>
      <div class="field"><label>Or paste post content / caption</label><textarea class="textarea" style="min-height:100px" placeholder="Paste your caption or post text…"></textarea></div>
      <div class="field"><label>Images</label><div class="drop" data-act="file">${ic.image}<div><b>Upload images</b> or drag here</div><small>PNG, JPG · up to 10 images</small></div><div class="files"></div></div>
      <div class="field"><label>Additional notes</label><textarea class="textarea" style="min-height:80px" placeholder="What kind of feedback would be most helpful?"></textarea></div>
      <button class="btn btn-primary btn-block" type="submit">Submit for Feedback ${ic.arrow}</button></form></div></div>
    <div>
      <div class="sec-title" style="margin-top:0"><h2>Submission history</h2><div class="seg"><button class="on">All</button><button>In review</button><button>Reviewed</button></div></div>
      <div class="sub-grid" style="grid-template-columns:repeat(auto-fill,minmax(280px,1fr))">${posts.map(x=>`<div class="scard"><div class="sh"><span class="pi" style="background:${PLAT[x.p][1]}">${PLAT[x.p][0]}</span><div><b>${x.t}</b><small>${x.p} · ${x.d}</small></div></div>
        <img class="simg" src="${x.im}" alt=""><div class="sb"><span class="pill ${x.s}" style="margin-bottom:10px">${x.st}</span><p>${x.c}</p><span class="url">instagram.com/p/placeholder-link</span>
        ${x.fb?`<div class="feedback"><div class="fh"><span class="avatar">D</span>Derek's feedback</div>${x.fb}</div>`:`<div class="feedback wait"><div class="fh">Awaiting review</div>Derek will respond within 3–5 days.</div>`}</div></div>`).join('')}</div>
    </div>
  </div></div>`;
}

/* ---------- Progress ---------- */
function pProgress(){
  const mp=[[1,'Getting Started',100],[2,'Building the Foundation',100],[3,'Putting It Into Practice',25],[4,'Refining Your Approach',0],[5,'Sharing & Visibility',0],[6,'Completion & Next Steps',0]];
  const wk=[2,3,1,4,3,5,2,4,3,6,4,5];
  return `<div class="pcontent">
  <div class="ph"><div><div class="eyebrow">Program Two</div><h1>My Progress</h1><p>A clear view of how far you've come and what's ahead.</p></div><a href="#lesson" class="btn btn-primary">Continue Learning ${ic.arrow}</a></div>
  <div class="card prog-hero">
    <div class="big-ring">${ring(55,180,12,'var(--forest)','var(--sand)').replace('style="transform:rotate(-90deg)"','')}<div class="c"><b>55%</b><span>Complete</span></div></div>
    <div><h2>${ed('pg-t','You\'re over halfway there.')}</h2><p>${ed('pg-p','Keep your momentum — completing Module 3 this week keeps you on track to finish the program by mid-February.')}</p></div>
    <div class="prog-kpis"><div><b>11</b><span>Lessons completed</span></div><div><b>9</b><span>Lessons remaining</span></div><div><b>6h 40m</b><span>Time learning</span></div><div><b>12</b><span>Day streak</span></div></div>
  </div>
  <div class="dash-grid">
    <div class="dash-col">
      <div class="card"><div class="card-h"><h3>Module progress</h3></div><div class="card-b"><div class="mod-prog">${mp.map(([n,t,p])=>`<div class="mp"><span class="n">${n}</span><div><b>${t}</b><div class="bar ${p>0&&p<100?'gold':''}"><i style="width:${p}%"></i></div></div><span class="p">${p}%</span></div>`).join('')}</div></div></div>
      <div class="card"><div class="card-h"><h3>Lessons completed per week</h3><small style="color:var(--muted);font-size:13px">Last 12 weeks</small></div><div class="card-b"><div class="chart">${wk.map((v,i)=>`<div class="col ${i==11?'now':''}"><i style="height:${v/6*100}%" title="${v} lessons"></i><small>W${i+1}</small></div>`).join('')}</div></div></div>
      <div class="card"><div class="card-h"><h3>Lessons</h3><div class="seg"><button class="on" data-lt="done">Completed</button><button data-lt="rem">Remaining</button></div></div><div style="padding:0">
        <table class="lesson-table"><thead><tr><th>Lesson</th><th>Module</th><th>Date</th></tr></thead><tbody>
        ${CURRIC.flatMap(m=>m.lessons.map(l=>[m.n,l])).filter(([,l])=>l[2]==='d').slice(-5).reverse().map(([n,l],i)=>`<tr><td><b>${l[0]}</b></td><td>Module ${n}</td><td>Dec ${14-i*2}</td></tr>`).join('')}
        </tbody></table></div></div>
    </div>
    <div class="dash-col">
      <div class="card"><div class="card-h"><h3>Recent achievements</h3></div><div class="card-b"><div class="badges">
        ${[['First Lesson','Nov 4',ic.flame],['Module 1','Nov 12',ic.award],['Module 2','Dec 12',ic.award],['First Video','Nov 22',ic.video],['10-Day Streak','Dec 10',ic.star],['Halfway','Locked',ic.target,1]].map(([t,d,i,l])=>`<div class="badge ${l?'lock':''}"><div class="bi">${i}</div><b>${t}</b><small>${d}</small></div>`).join('')}
      </div></div></div>
      <div class="card"><div class="card-h"><h3>Upcoming activities</h3></div><div class="card-b"><div class="upcoming">
        <div><span class="date"><b>17</b><small>Dec</small></span><p>Case study review<small>Module 3 · Lesson 3</small></p></div>
        <div><span class="date"><b>18</b><small>Dec</small></span><p>Video assignment due<small>Module 3 · Lesson 4</small></p></div>
        <div><span class="date"><b>21</b><small>Dec</small></span><p>Module 4 unlocks<small>3 lessons</small></p></div>
      </div></div></div>
      <div class="card" style="background:var(--forest);border-color:var(--forest)"><div class="card-b" style="padding:28px">
        <div class="eyebrow gold">Preview</div><h3 style="color:var(--ivory);font-size:26px;margin:10px 0 10px">See what happens when you finish</h3><p style="color:#b9bfae;font-size:14px;margin-bottom:18px">Your program-complete page with next-step options.</p><a href="#next" class="btn btn-light btn-sm">View completion page ${ic.arrow}</a></div></div>
    </div>
  </div></div>`;
}

/* ---------- Settings ---------- */
function pSettings(){
  return `<div class="pcontent">
  <div class="ph"><div><div class="eyebrow">Your account</div><h1>Account Settings</h1></div></div>
  <div class="settings-grid">
    <div class="settings-nav"><a class="on">Profile</a><a>Password</a><a>Notifications</a><a>Membership & billing</a></div>
    <div style="display:grid;gap:28px">
      <div class="card"><div class="card-h"><h3>Profile</h3></div><div class="card-b">
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:26px"><div class="avatar" style="width:72px;height:72px;font-size:24px">AM</div><button class="btn btn-ghost btn-sm">Change photo</button></div>
        <div class="form-row"><div class="field"><label>First name</label><input class="input" value="Alex"></div><div class="field"><label>Last name</label><input class="input" value="Morgan"></div></div>
        <div class="field"><label>Email</label><input class="input" value="alex.morgan@example.com"></div>
        <div class="field"><label>Time zone</label><select class="select"><option>(GMT) London</option><option>(GMT-5) New York</option></select></div>
        <button class="btn btn-primary btn-sm" data-act="toast" data-msg="Profile saved">Save changes</button></div></div>
      <div class="card"><div class="card-h"><h3>Notifications</h3></div><div class="card-b">
        ${[['Coach replies','When Derek answers a question or reviews a submission',1],['New lessons unlocked','When a new module becomes available',1],['Weekly progress summary','A short email recap every Monday',0]].map(([t,s,c])=>`<div class="set-row"><div><b>${t}</b><small>${s}</small></div><label class="toggle"><input type="checkbox" ${c?'checked':''}><i></i></label></div>`).join('')}</div></div>
    </div>
  </div></div>`;
}

/* ---------- Upsell ---------- */
function pNext(){
  return `<div class="pcontent">
  <div class="next-hero"><div class="bgimg" style="background-image:url(${IMG.mentor})"></div>
    <div class="medal">${ic.award}</div>
    <div class="eyebrow gold">Program complete · Congratulations, Alex</div>
    <h1>${ed('n-title','Your Progress Doesn\'t Have to <em>Stop Here.</em>')}</h1>
    <p>${ed('n-lead','You\'ve completed every lesson and built real momentum. When you\'re ready, here are two ways to keep growing.')}</p>
    <div class="next-recap"><div><b>20</b>Lessons completed</div><div><b>8</b>Submissions reviewed</div><div><b>14</b>Weeks of progress</div></div>
  </div>
  <div class="offers">
    <div class="offer"><div class="oimg"><img src="${IMG.study}" alt=""><span class="otag">Option 1</span></div><div class="ob">
      <div class="eyebrow">Continue learning</div><h2>${ed('o1-t','Go further with your next program')}</h2><p class="od">${ed('o1-d','Build on everything you\'ve learned with advanced lessons and new programs — same portal, same support.')}</p>
      <ul><li>${ic.check}<span>${ed('o1-a','Additional coaching programs')}</span></li><li>${ic.check}<span>${ed('o1-b','Advanced lessons & deeper modules')}</span></li><li>${ic.check}<span>${ed('o1-c','Extended learning opportunities')}</span></li><li>${ic.check}<span>${ed('o1-d2','Member pricing for program graduates')}</span></li></ul>
      <div class="oprice"><b>${ed('o1-p','$000')}</b><span>${ed('o1-ps','per program · placeholder')}</span></div>
      <a href="#home" class="btn btn-primary btn-block">Explore More Programs ${ic.arrow}</a></div></div>
    <div class="offer premium"><div class="oimg"><img src="${IMG.mentor}" alt=""><span class="otag gold">Option 2 · Personalized</span></div><div class="ob">
      <div class="eyebrow gold">One-on-one coaching</div><h2>${ed('o2-t','Work directly with Derek')}</h2><p class="od">${ed('o2-d','A private coaching relationship built entirely around your goals, your pace and your challenges.')}</p>
      <ul><li>${ic.check}<span>${ed('o2-a','Individual coaching sessions')}</span></li><li>${ic.check}<span>${ed('o2-b','Direct guidance between sessions')}</span></li><li>${ic.check}<span>${ed('o2-c','Personalized feedback on your work')}</span></li><li>${ic.check}<span>${ed('o2-d2','A tailored plan for your next stage')}</span></li></ul>
      <div class="oprice"><b>${ed('o2-p','Limited spots')}</b><span>${ed('o2-ps','consultation is free')}</span></div>
      <a href="#" class="btn btn-light btn-block" data-act="toast" data-msg="Consultation request sent">Book a Coaching Consultation ${ic.arrow}</a></div></div>
  </div>
  <div class="sec-title" style="margin-top:70px"><h2>Recommended next programs</h2></div>
  <div class="more-progs">${PROGRAMS.map(p=>`<a href="#home" class="mini-prog"><img src="${p.img}" alt=""><div><b>${p.title}</b><small>${p.lessons} lessons · ${p.weeks} weeks</small></div></a>`).join('')}</div>
  <div class="testi"><img src="${IMG.portrait}" alt="" style="width:96px;height:96px;border-radius:50%;object-fit:cover"><div><blockquote>${ed('n-q','“Placeholder testimonial from a past member describing what continuing with one-on-one coaching meant for them.”')}</blockquote><cite>${ed('n-qc','— Member name, Program graduate')}</cite></div></div>
  </div>`;
}
window.renderPortal = renderPortal;
