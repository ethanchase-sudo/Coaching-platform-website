/* Public website + Auth screens */
const navHTML = () => `
<div class="topbar">${ed('topbar','New coaching cohort now enrolling —')} <a href="#register">Reserve your place</a></div>
<header class="nav"><div class="wrap">
  ${logo()}
  <nav class="nav-links">
    <a href="#home">Home</a><a href="#about-sec" data-scroll="about-sec">About</a><a href="#programs-sec" data-scroll="programs-sec">Coaching Programs</a><a href="#how-sec" data-scroll="how-sec">How It Works</a><a href="#footer-sec" data-scroll="footer-sec">Contact</a>
  </nav>
  <div class="nav-cta">
    <a href="#login" class="btn btn-ghost btn-sm">${ic.user} Member Login</a>
    <a href="#register" class="btn btn-primary btn-sm">Get Started</a>
  </div>
  <button class="nav-burger" data-act="menu" aria-label="Menu">${ic.menu}</button>
</div></header>
<div class="mobile-menu" id="mmenu">
  <a href="#home">Home</a><a data-scroll="about-sec">About</a><a data-scroll="programs-sec">Coaching Programs</a><a data-scroll="how-sec">How It Works</a><a data-scroll="footer-sec">Contact</a>
  <div class="btns"><a href="#login" class="btn btn-ghost">Member Login</a><a href="#register" class="btn btn-primary">Get Started</a></div>
</div>`;

const footerHTML = () => `
<footer class="site" id="footer-sec"><div class="wrap">
  <div class="foot-grid">
    <div class="foot-brand">${logo(true)}<p>${ed('f-desc','Structured coaching programs, guided video lessons and personal feedback — designed to help you learn with purpose and keep moving forward.')}</p>
      <div class="socials"><a href="#" aria-label="Instagram">IG</a><a href="#" aria-label="YouTube">YT</a><a href="#" aria-label="LinkedIn">IN</a><a href="#" aria-label="TikTok">TT</a><a href="#" aria-label="Facebook">FB</a></div></div>
    <div><h5>Explore</h5><ul><li><a href="#home">Home</a></li><li><a data-scroll="about-sec">About Derek</a></li><li><a data-scroll="how-sec">How It Works</a></li><li><a href="#next">One-on-One Coaching</a></li></ul></div>
    <div><h5>Programs</h5><ul>${PROGRAMS.map(p=>`<li><a data-scroll="programs-sec">${p.title}</a></li>`).join('')}<li><a data-scroll="programs-sec">All programs</a></li></ul></div>
    <div><h5>Members</h5><ul><li><a href="#login">Member Login</a></li><li><a href="#register">Enroll</a></li><li><a href="#reset">Reset Password</a></li><li><a href="#dashboard">Learning Portal</a></li></ul></div>
    <div><h5>Contact</h5><ul><li>${ed('f-email','hello@yourdomain.com')}</li><li>${ed('f-phone','+1 (000) 000-0000')}</li><li>${ed('f-loc','City, Country')}</li></ul></div>
  </div>
  <div class="foot-bottom"><span>© 2026 Derek Coaching. All rights reserved.</span><div><a href="#">Privacy Policy</a><a href="#">Terms of Service</a></div></div>
</div></footer>`;

function renderHome(){
  const p = PROGRAMS.map(pr=>`
    <article class="pcard ${pr.featured?'featured':''}">
      <div class="pimg"><img src="${pr.img}" alt=""><span class="ptag">${pr.tag}</span></div>
      <div class="pbody">
        <div class="eyebrow ${pr.featured?'gold':''}" style="margin-bottom:10px">${ed('p-sub-'+pr.id,pr.sub)}</div>
        <h3>${ed('p-title-'+pr.id,pr.title)}</h3>
        <p>${ed('p-desc-'+pr.id,pr.desc)}</p>
        <div class="pmeta"><span>${ic.book}${pr.lessons} lessons</span><span>${ic.clock}${pr.weeks} weeks</span><span>${ic.chat}Coach feedback</span></div>
        <a href="#register" class="btn ${pr.featured?'btn-light':'btn-ghost'} btn-block">Learn More ${ic.arrow}</a>
      </div>
    </article>`).join('');
  return `<div data-screen-label="01 Homepage">${navHTML()}
<section class="hero">
  <div class="hero-copy">
    <div class="eyebrow">${ed('h-eyebrow','Coaching · Lessons · Personal Guidance')}</div>
    <h1>${ed('h-title','Build Your Potential. <em>Learn With Purpose.</em> Achieve More.')}</h1>
    <p class="lead">${ed('h-lead','Explore a structured coaching experience designed to help you develop new skills, gain clarity, and make meaningful progress through guided lessons and personalized support.')}</p>
    <div class="hero-ctas"><a data-scroll="programs-sec" class="btn btn-primary">Explore Coaching Programs ${ic.arrow}</a><a href="#login" class="btn btn-ghost">Access Your Learning Portal</a></div>
    <div class="hero-meta">
      <div><b>${ed('hm1','Guided')}</b>${ed('hm1t','Step-by-step video lessons')}</div>
      <div><b>${ed('hm2','Personal')}</b>${ed('hm2t','Direct coach feedback on your work')}</div>
      <div><b>${ed('hm3','Flexible')}</b>${ed('hm3t','Learn on your schedule, any device')}</div>
    </div>
  </div>
  <div class="hero-media"><img src="${IMG.hero}" alt="Coach portrait">
    <div class="hero-badge"><div class="eyebrow gold">${ed('hb-e','A note from Derek')}</div><p>${ed('hb-t','“Progress is built one intentional lesson at a time.”')}</p></div>
  </div>
</section>

<section class="block bg-ivory" id="about-sec"><div class="wrap intro">
  <div class="intro-media"><img src="${IMG.lead}" alt="Derek"><div class="cap">${ed('i-cap','Your coach, guide and accountability partner.')}</div></div>
  <div>
    <div class="eyebrow">${ed('i-eye','Meet Derek')}</div>
    <h2>${ed('i-title','A Better Way to Learn, Grow & Move Forward')}</h2>
    <p>${ed('i-p1','This is where Derek shares his coaching philosophy — why he coaches, who he works with and what makes his approach different. Click "Edit content" to replace this text with your own story.')}</p>
    <p>${ed('i-p2','A second paragraph can describe the experience members can expect: structured lessons, honest feedback, and a supportive environment that turns learning into lasting progress.')}</p>
    <div class="sig">${ed('i-sig','— Derek')}</div>
    <a href="#" class="link-arrow">More About Derek ${ic.arrow}</a>
  </div>
</div></section>

<section class="block bg-sand" id="programs-sec"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">Coaching Programs</div><h2>${ed('pr-title','Choose the path that fits where you are today')}</h2></div><p>${ed('pr-lead','Each program combines video lessons, practical assignments and personal feedback. Program names and details below are placeholders.')}</p></div>
  <div class="programs">${p}</div>
</div></section>

<section class="block bg-forest" id="how-sec"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow gold">How It Works</div><h2>${ed('hw-title','Three simple steps from sign-up to real progress')}</h2></div><p>${ed('hw-lead','A clear, guided structure — so you always know what to do next.')}</p></div>
  <div class="steps">
    <div class="step"><div class="num">01</div><div class="ic">${ic.compass}</div><h3>${ed('s1','Choose Your Coaching Program')}</h3><p>${ed('s1t','Select the program that matches your goals and enroll in minutes.')}</p></div>
    <div class="step"><div class="num">02</div><div class="ic">${ic.layout}</div><h3>${ed('s2','Access Your Personalized Dashboard')}</h3><p>${ed('s2t','Log in to your private learning portal with every lesson, resource and update in one place.')}</p></div>
    <div class="step"><div class="num">03</div><div class="ic">${ic.target}</div><h3>${ed('s3','Complete Lessons, Submit Work & Track Progress')}</h3><p>${ed('s3t','Watch, practice, submit videos and posts for feedback, and see your progress grow.')}</p></div>
  </div>
</div></section>

<section class="block bg-paper"><div class="wrap">
  <div class="sec-head"><div><div class="eyebrow">Inside the Learning Portal</div><h2>${ed('pv-title','Everything you need, the moment you log in')}</h2></div><a href="#dashboard" class="link-arrow">Preview the member portal ${ic.arrow}</a></div>
  <div class="preview-wrap"><div class="preview-frame">
    <div class="preview-chrome"><i></i><i></i><i></i><span class="url">members.derekcoaching.com/dashboard</span></div>
    <div class="preview-body">${renderPortal('dashboard', true)}</div>
  </div></div>
  <div class="preview-notes">
    <div><h4>Progress at a glance</h4><p>Lessons completed, what's remaining and exactly where to pick up next.</p></div>
    <div><h4>Submit & get feedback</h4><p>Send video and social post submissions and receive personal coach responses.</p></div>
    <div><h4>Ask anytime</h4><p>A private question space with a full history of conversations with Derek.</p></div>
  </div>
</div></section>

<section class="community">
  <div class="cm-media"><img src="${IMG.convo}" alt="">
    <div class="cm-float"><div class="who"><div class="avatar" style="width:32px;height:32px;font-size:12px;background:var(--forest)">D</div><div>Derek <span>replied to your video · 2h ago</span></div></div><p>“Great improvement since your last submission — let's focus on the next step together.”</p></div>
  </div>
  <div class="cm-copy">
    <div class="eyebrow">Coaching & Community</div>
    <h2>${ed('cm-title','You\'re never learning on your own')}</h2>
    <p class="lead">${ed('cm-lead','Beyond the lessons, members receive ongoing support and honest, personal feedback — so every effort turns into real improvement.')}</p>
    <div class="cm-list">
      <div><span class="ic">${ic.chat}</span><div><h4>Questions & support</h4><p>${ed('cm1','Ask questions and get clear, considered answers.')}</p></div></div>
      <div><span class="ic">${ic.video}</span><div><h4>Video submissions</h4><p>${ed('cm2','Record your practice and receive coach feedback.')}</p></div></div>
      <div><span class="ic">${ic.share}</span><div><h4>Social post reviews</h4><p>${ed('cm3','Share posts before or after publishing for input.')}</p></div></div>
      <div><span class="ic">${ic.chart}</span><div><h4>Ongoing accountability</h4><p>${ed('cm4','Track progress and celebrate milestones.')}</p></div></div>
    </div>
    <div><a href="#register" class="btn btn-primary">Join a Program ${ic.arrow}</a></div>
  </div>
</section>

<section class="final bg-forest"><div class="bgimg" style="background-image:url(${IMG.mentor})"></div><div class="wrap">
  <div class="eyebrow gold">Your next chapter</div>
  <h2>${ed('fc-title','Ready to Take the Next Step?')}</h2>
  <p>${ed('fc-lead','Start with a structured program, or work directly with Derek for fully personalized coaching.')}</p>
  <div class="final-opts">
    <div class="final-opt"><div class="eyebrow gold">Self-paced + feedback</div><h3>Join a Coaching Program</h3><p>Guided lessons, assignments and personal feedback inside your learning portal.</p><div><a href="#register" class="btn btn-light btn-sm">View Programs ${ic.arrow}</a></div></div>
    <div class="final-opt"><div class="eyebrow gold">Personalized</div><h3>Explore One-on-One Coaching</h3><p>Private sessions, direct guidance and a plan built entirely around you.</p><div><a href="#next" class="btn btn-ghost on-dark btn-sm">Book a Consultation ${ic.arrow}</a></div></div>
  </div>
</div></section>
${footerHTML()}</div>`;
}

const authShell = (label, img, quote, inner) => `<div class="auth" data-screen-label="${label}">
  <div class="auth-media"><img src="${img}" alt=""><div class="ov">${logo(true)}<blockquote>${quote}<cite>Derek Coaching · Member Portal</cite></blockquote></div></div>
  <div class="auth-form"><div class="auth-inner"><a href="#home" class="back-home">${ic.arrowL} Back to website</a>${inner}</div></div>
</div>`;

function renderLogin(){
  return authShell('02 Member Login', IMG.study, ed('lq','“Welcome back. Your next lesson is waiting.”'), `
  <div class="auth-tabs"><a href="#login" class="on">Log in</a><a href="#register">Enroll</a></div>
  <div class="eyebrow">Member Login</div><h1>Welcome back</h1><p class="sub">Log in to continue your coaching program.</p>
  <form data-form="login">
    <div class="field"><label>Email address</label><input class="input" type="email" placeholder="you@example.com" value="alex.morgan@example.com"></div>
    <div class="field"><div class="row-l"><label>Password</label><a href="#reset">Forgot password?</a></div><input class="input" type="password" value="password123"></div>
    <div style="display:flex;justify-content:space-between;align-items:center;margin:6px 0 28px"><label class="check"><input type="checkbox" checked> Remember me</label></div>
    <button class="btn btn-primary btn-block" type="submit">Log In ${ic.arrow}</button>
  </form>
  <div class="divider">New here?</div>
  <a href="#register" class="btn btn-ghost btn-block">Enroll in a Program</a>`);
}

function renderRegister(){
  return authShell('03 Registration', IMG.workspace, ed('rq','“The best time to begin is now.”'), `
  <div class="auth-tabs"><a href="#login">Log in</a><a href="#register" class="on">Enroll</a></div>
  <div class="eyebrow">Enrollment</div><h1>Create your account</h1><p class="sub">Choose a program and set up your member access.</p>
  <form data-form="register">
    <div class="prog-pick">${PROGRAMS.map((p,i)=>`<label><input type="radio" name="prog" ${i==1?'checked':''}><div><b>${p.title}</b><span>${p.lessons} lessons · ${p.weeks} weeks</span></div></label>`).join('')}</div>
    <div class="form-row"><div class="field"><label>First name</label><input class="input" placeholder="First name"></div><div class="field"><label>Last name</label><input class="input" placeholder="Last name"></div></div>
    <div class="field"><label>Email address</label><input class="input" type="email" placeholder="you@example.com"></div>
    <div class="field"><label>Password</label><input class="input" type="password" placeholder="At least 8 characters"></div>
    <label class="check" style="margin:4px 0 26px"><input type="checkbox"> I agree to the Terms of Service and Privacy Policy</label>
    <button class="btn btn-primary btn-block" type="submit">Create Account & Continue ${ic.arrow}</button>
  </form>`);
}

function renderReset(){
  return authShell('04 Password Reset', IMG.office, ed('pq','“Every step forward counts.”'), `
  <div class="eyebrow">Password Reset</div><h1>Reset your password</h1><p class="sub">Enter the email linked to your account and we'll send you a secure reset link.</p>
  <div id="reset-step1"><form data-form="reset">
    <div class="field"><label>Email address</label><input class="input" type="email" placeholder="you@example.com"></div>
    <button class="btn btn-primary btn-block" type="submit" style="margin-top:8px">Send Reset Link</button>
  </form></div>
  <div id="reset-step2" style="display:none">
    <div class="notice">${ic.check}<span>Check your inbox — we've sent a reset link. For demo purposes, set your new password below.</span></div>
    <div class="field"><label>New password</label><input class="input" type="password"></div>
    <div class="field"><label>Confirm new password</label><input class="input" type="password"></div>
    <a href="#login" class="btn btn-primary btn-block">Update Password</a>
  </div>
  <div class="divider">or</div><a href="#login" class="btn btn-ghost btn-block">${ic.arrowL} Back to Login</a>`);
}
Object.assign(window,{renderHome,renderLogin,renderRegister,renderReset});
