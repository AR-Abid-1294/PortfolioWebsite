(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=document.getElementById(`ping-indicator`);e&&setInterval(()=>{e.textContent=`${Math.floor(Math.random()*15)+8}ms`},4e3);var t=document.querySelectorAll(`.reveal-on-scroll`);if(t.length>0){let e=new IntersectionObserver(e=>{e.forEach(e=>{e.isIntersecting&&e.target.classList.add(`in-view`)})},{threshold:.15,rootMargin:`0px 0px -50px 0px`});t.forEach(t=>{e.observe(t)})}var n=document.getElementById(`terminal-input`),r=document.getElementById(`terminal-history`),i=document.getElementById(`terminal-screen`);i&&n&&i.addEventListener(`click`,()=>{n.focus()});var a=`
<span class="text-emerald-400 font-bold">  ____  __  ______ ______ </span>
<span class="text-emerald-400 font-bold"> / __ )/ / / / ____/_  __/ </span>
<span class="text-emerald-400 font-bold">/ __  / / / / __/   / /    </span>
<span class="text-emerald-400 font-bold">/ /_/ / /_/ / /___  / /    </span>
<span class="text-emerald-400 font-bold">/_____/\\____/_____/ /_/    </span>
`,o=`
<span class="text-blue-400">guest@abidur-rahman</span>
------------------
<span class="text-emerald-400">OS:</span> BUET CSE Undergrad (BUET CSE-25)
<span class="text-emerald-400">Status:</span> 1st Year (Term 1-1)
<span class="text-emerald-400">Uptime:</span> 2026.06.03 (Active Learning)
<span class="text-emerald-400">Host:</span> Bangladesh University of Engineering and Technology
<span class="text-emerald-400">Shell:</span> bash-portfolio-v1.0.0
<span class="text-emerald-400">Hometown:</span> Jashore, Bangladesh
<span class="text-emerald-400">Core Stack:</span> C, C++, Python, Javascript, CSS
<span class="text-emerald-400">IDE/Editor:</span> Vim / VS Code
`,s=`
<span class="text-slate-200 font-bold">Available CLI commands:</span>
  <span class="text-emerald-400 font-semibold">about</span>       - Print introduction and summary bio
  <span class="text-emerald-400 font-semibold">credentials</span> - Print academic and admission ranks
  <span class="text-emerald-400 font-semibold">skills</span>      - Print technical programming capabilities
  <span class="text-emerald-400 font-semibold">projects</span>    - Print structured list of code repositories
  <span class="text-emerald-400 font-semibold">contact</span>     - Display email, socials, and contact endpoints
  <span class="text-emerald-400 font-semibold">neofetch</span>    - Print ASCII brand logo and system parameters
  <span class="text-emerald-400 font-semibold">clear</span>       - Clear all history on terminal screen
  <span class="text-emerald-400 font-semibold">help</span>        - Display this menu list
`,c=`
<span class="text-slate-200 font-semibold">About Md Abidur Rahman:</span>
Pursuing Undergrad in Computer Science and Engineering at BUET (CSE-25).
Interests include algorithm design, competitive programming, structural program scripting, and client-side web application layout development.
Hails from Jashore, Bangladesh. Graduated from Leyden Grammar School (SSC) and Govt. Michael Madhsudan College (HSC) with Golden A+ standings.
`,l=`
<span class="text-slate-200 font-semibold">Admission Credentials:</span>
  - BUET: 44th
  - KUET: 10th
  - RUET: 7th
  - SUST: 9th
  - DU: 128th

<span class="text-slate-200 font-semibold">Secondary & Higher Secondary Academics:</span>
  - HSC (Science): GPA 5.00 (Golden A+) with Government General Scholarship.
  - SSC (Science): GPA 5.00 (Golden A+) with Government General Scholarship.
`,u=`
<span class="text-slate-200 font-semibold">Languages & Compilers:</span>
  - C / C++          [█████████░] 90% (Competitive programming primary)
  - Python           [████████░░] 80% (Scripting & scripting tasks)
  - Vanilla JS       [███████░░░] 70% (Site interactions)

<span class="text-slate-200 font-semibold">Web Tools & Frameworks:</span>
  - HTML5 & CSS3     [█████████░] 85%
  - Tailwind CSS v4  [█████████░] 85%

<span class="text-slate-200 font-semibold">Environments:</span>
  - Linux (Bash)     [████████░░] 75%
  - Git / GitHub     [████████░░] 80%
  - Vim              [███████░░░] 70%
`,d=`
<span class="text-slate-200 font-semibold">Academic & Personal Projects:</span>

1. <span class="text-emerald-400 font-semibold">cp-template-library</span> (C++)
   Repository of speed-optimized algorithms, data structures (Segment Tree, LCA), and templates for Competitive Programming.
   
2. <span class="text-emerald-400 font-semibold">lfr-robot-controller</span> (Python/Arduino)
   Microcontroller scripts for Line Follower Robots, featuring PID loop tuning configurations to optimize speed and stability.
   
3. <span class="text-emerald-400 font-semibold">academic-cli-portal</span> (HTML5/Tailwind/JS)
   A terminal-themed workspace representing course lists, class syllabus timelines, and GPA projections in-browser.
`,f=`
<span class="text-slate-200 font-semibold">Contact & Social Networks:</span>
  - <span class="text-slate-500">Email:</span>    abeed.pranto@gmail.com
  - <span class="text-slate-500">Facebook:</span> facebook.com/abeed.pranto
  - <span class="text-slate-500">GitHub:</span>   github.com/AR-Abid-1294
  - <span class="text-slate-500">LinkedIn:</span> linkedin.com/in/md-abidur-rahman-99b4a6403/
  - <span class="text-slate-500">Form:</span>     Transmit a mail ping directly in the contact page form.
`;function p(e,t=0){return new Promise(n=>{setTimeout(()=>{if(!r)return n();let t=document.createElement(`p`);t.innerHTML=e,r.appendChild(t),i&&(i.scrollTop=i.scrollHeight),n()},t)})}async function m(e){let t=e.trim().toLowerCase();if(await p(`<span class="text-blue-400">guest@abidur-rahman:~$</span> ${e}`),t!==``)switch(t){case`help`:await p(s);break;case`about`:await p(c);break;case`credentials`:await p(l);break;case`skills`:await p(u);break;case`projects`:await p(d);break;case`contact`:await p(f);break;case`neofetch`:await p(`<div class="flex flex-col sm:flex-row gap-6 items-start">
        <pre class="font-mono text-emerald-400 leading-none select-none">${a}</pre>
        <div>${o}</div>
      </div>`);break;case`clear`:r&&(r.innerHTML=``);break;default:await p(`<span class="text-red-500">bash: command not found: ${e}</span>. Type <span class="text-emerald-400 font-semibold">'help'</span> for instructions.`)}}n&&n.addEventListener(`keydown`,async e=>{if(e.key===`Enter`){let e=n.value;n.value=``,n.disabled=!0,await m(e),n.disabled=!1,n.focus()}}),window.executeTerminalCommand=async function(e){n&&(n.value=``,await m(e),n.focus())};async function h(){if(!document.getElementById(`terminal-screen`))return;await p(`<span class="text-slate-500">// INITIALIZING BASH ENVIRONMENT PORTFOLIO...</span>`,300),await p(`<span class="text-slate-500">// PROGRAM INITIALIZATION: BUET CSE-25</span>`,150),await p(`<span class="text-slate-500">// SYSTEM_STATUS: OK</span>`,150),await p(`<span class="text-slate-200">Welcome to Md Abidur Rahman's Portfolio console.</span>`,200),await p(`Type <span class="text-emerald-400 font-semibold">'help'</span> to view available operations, or try clicking the helpful links below.`,100),await p(``,100);let e=`neofetch`,t=``;await new Promise(e=>setTimeout(e,800));for(let r=0;r<8;r++)t+=e[r],n&&(n.placeholder=t),await new Promise(e=>setTimeout(e,100));await new Promise(e=>setTimeout(e,300)),n&&(n.placeholder=``),await m(e)}h();var g=document.getElementById(`contact-form`),_=document.getElementById(`contact-form-status`);g&&_&&g.addEventListener(`submit`,e=>{e.preventDefault(),_.className=`text-xs py-2 rounded font-semibold font-mono block`,_.classList.remove(`hidden`),_.classList.add(`text-emerald-400`),_.innerHTML=`Connecting to server... transmitting ping...`;let t=document.getElementById(`contact-name`).value,n=document.getElementById(`contact-email`).value;setTimeout(()=>{_.innerHTML=`
        <span class="text-slate-500">[INFO] Tx packet broadcasted.</span><br>
        <span class="text-emerald-400">Response: SUCCESS 200 OK. Message logged!</span><br>
        <span class="text-slate-500">// Thank you, ${t}. I will get back to you at ${n} ASAP.</span>
      `,g.reset()},1500)});