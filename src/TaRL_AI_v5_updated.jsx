// TaRL AI Assessment System v5 — Updated (ESLint-clean build)
// Fixes: no-restricted-globals (confirm), no-unused-vars, react-hooks/exhaustive-deps,
//        no-throw-literal. Full v5 features preserved.

import { useState, useEffect, useRef, useMemo } from "react";

// ═══════════════════════════════════════════════════════
// DESIGN SYSTEM
// ═══════════════════════════════════════════════════════
const C = {
  pri:"#1a6b4a", dk:"#114d35", lt:"#e8f5ef",
  acc:"#f59e0b", alt:"#fef3c7",
  inf:"#2563eb", ilt:"#eff6ff",
  dan:"#dc2626", dlt:"#fef2f2",
  suc:"#16a34a", slt:"#dcfce7",
  pur:"#7c3aed", plt:"#ede9fe",
  mut:"#6b7280", bdr:"#e5e7eb",
  bg:"#f9fafb", card:"#fff", txt:"#111827", t2:"#4b5563"
};
const S = {
  card: { background:C.card, borderRadius:12, border:`1px solid ${C.bdr}`, padding:"16px 20px", boxShadow:"0 1px 4px rgba(0,0,0,.05)" },
  btn: (bg=C.pri, col="#fff") => ({ padding:"9px 18px", borderRadius:8, border:"none", background:bg, color:col, fontWeight:600, fontSize:14, cursor:"pointer" }),
  btnO: { padding:"7px 14px", borderRadius:8, border:`1px solid ${C.bdr}`, background:"transparent", color:C.txt, fontWeight:500, fontSize:13, cursor:"pointer" },
  inp: { width:"100%", padding:"9px 12px", border:`1px solid ${C.bdr}`, borderRadius:8, fontSize:14, background:"#fff", boxSizing:"border-box" },
  lbl: { fontSize:12, fontWeight:600, color:C.t2, marginBottom:3, display:"block" },
  badge: (c=C.pri, b=C.lt) => ({ display:"inline-block", padding:"2px 9px", borderRadius:99, fontSize:11, fontWeight:700, color:c, background:b }),
  met: { background:C.bg, borderRadius:10, padding:"11px 14px", border:`1px solid ${C.bdr}` }
};
const RL = { superadmin:"Super Admin", admin:"Admin", headteacher:"Head Teacher", teacher:"Teacher", pupil:"Pupil" };
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2);
const rnd = a => a[Math.floor(Math.random() * a.length)];
function Badge({ l, c=C.pri, b=C.lt }) { return <span style={S.badge(c,b)}>{l}</span>; }
function Spin() {
  return <span style={{ display:"inline-block",width:14,height:14,border:`2px solid ${C.bdr}`,
    borderTop:`2px solid ${C.pri}`,borderRadius:"50%",animation:"spin .7s linear infinite",verticalAlign:"middle" }}/>;
}

// ═══════════════════════════════════════════════════════
// CUSTOM CONFIRM DIALOG — replaces window.confirm
// ═══════════════════════════════════════════════════════
function ConfirmDialog({ message, onYes, onNo }) {
  if (!message) return null;
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,.45)", zIndex:9000,
      display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ ...S.card, maxWidth:380, width:"100%", boxShadow:"0 8px 32px rgba(0,0,0,.2)" }}>
        <div style={{ fontSize:15, fontWeight:600, marginBottom:16, color:C.txt }}>{message}</div>
        <div style={{ display:"flex", gap:10, justifyContent:"flex-end" }}>
          <button style={{ ...S.btnO, fontSize:13 }} onClick={onNo}>Cancel</button>
          <button style={{ ...S.btn(C.dan), fontSize:13 }} onClick={onYes}>Confirm</button>
        </div>
      </div>
    </div>
  );
}

// Hook — returns [confirmEl, askConfirm]
// askConfirm(msg) → Promise<boolean>
function useConfirm() {
  const [state, setState] = useState({ msg: null, resolve: null });
  function askConfirm(msg) {
    return new Promise(resolve => setState({ msg, resolve }));
  }
  function handleYes() { state.resolve(true);  setState({ msg:null, resolve:null }); }
  function handleNo()  { state.resolve(false); setState({ msg:null, resolve:null }); }
  const dialog = <ConfirmDialog message={state.msg} onYes={handleYes} onNo={handleNo} />;
  return [dialog, askConfirm];
}

// ═══════════════════════════════════════════════════════
// STORAGE KEYS
// ═══════════════════════════════════════════════════════
const K = {
  U:"tv5u", R:"tv5r", S:"tv5s", SAM:"tv5sam", MSG:"tv5msg",
  ANN:"tv5ann", TR:"tv5tr", ANS:"tv5ans", APPR:"tv5appr"
};
const gU    = () => JSON.parse(localStorage.getItem(K.U)    || "[]");
const sU    = u  => localStorage.setItem(K.U,   JSON.stringify(u));
const gR    = () => JSON.parse(localStorage.getItem(K.R)    || "[]");
const sR    = r  => localStorage.setItem(K.R,   JSON.stringify(r));
const gSam  = () => JSON.parse(localStorage.getItem(K.SAM)  || "[]");
const sSam  = s  => localStorage.setItem(K.SAM, JSON.stringify(s));
const gMsg  = () => JSON.parse(localStorage.getItem(K.MSG)  || "[]");
const sMsg  = m  => localStorage.setItem(K.MSG, JSON.stringify(m));
const gAnn  = () => JSON.parse(localStorage.getItem(K.ANN)  || "[]");
const sAnn  = a  => localStorage.setItem(K.ANN, JSON.stringify(a));
const gTr   = () => JSON.parse(localStorage.getItem(K.TR)   || "[]");
const sTr   = t  => localStorage.setItem(K.TR,  JSON.stringify(t));
const gAns  = () => JSON.parse(localStorage.getItem(K.ANS)  || "[]");
const sAns  = a  => localStorage.setItem(K.ANS, JSON.stringify(a));
const gAppr = () => JSON.parse(localStorage.getItem(K.APPR) || "[]");
const sAppr = a  => localStorage.setItem(K.APPR, JSON.stringify(a));
const gSess  = () => { try { return JSON.parse(sessionStorage.getItem(K.S)); } catch { return null; } };
const sSess  = u  => sessionStorage.setItem(K.S, JSON.stringify(u));
const clSess = () => sessionStorage.removeItem(K.S);

function logAnswer(rec) {
  const all = gAns();
  all.push({ ...rec, id:uid(), ts:Date.now() });
  if (all.length > 2000) all.splice(0, all.length - 2000);
  sAns(all);
}

function initUsers() {
  if (gU().length) return;
  sU([
    { id:"u1", username:"superadmin", password:"TaRL@2024!", role:"superadmin", name:"Super Administrator",  email:"super@tarl.ng",   school:"HQ",               location:"Kano", gender:"M", createdAt:Date.now() },
    { id:"u2", username:"admin",      password:"Admin@123",  role:"admin",      name:"School Admin",         email:"admin@tarl.ng",   school:"GPS Kano Central", location:"Kano", gender:"F", createdAt:Date.now() },
    { id:"u3", username:"headteacher",password:"Head@123",   role:"headteacher",name:"Malam Ibrahim Garba",  email:"head@tarl.ng",    school:"GPS Kano Central", location:"Kano", gender:"M", createdAt:Date.now() },
    { id:"u4", username:"teacher",    password:"Teacher@123",role:"teacher",    name:"Hajiya Aisha Musa",    email:"teacher@tarl.ng", school:"GPS Kano Central", location:"Kano", gender:"F", createdAt:Date.now() },
    { id:"u5", username:"pupil",      password:"Pupil@123",  role:"pupil",      name:"Aminu Sani",           email:"",                school:"GPS Kano Central", location:"Kano", gender:"M", age:9, grade:"P3", createdAt:Date.now() }
  ]);
}

// ═══════════════════════════════════════════════════════
// BUILT-IN ASSESSMENT DATA
// ═══════════════════════════════════════════════════════
const LIT_BUILTIN = [
  { id:"l1", sNo:1, builtin:true,
    harafi:["k","b","t","z","s","d","m","h","n","l"],
    kalmomi:["jaka","kifi","alewa","taga","nama","dabba","ido","ayaba"],
    sakin:["Yara suna wasa.","Ba kullum akan yi wasa ba.","Wasa na da lokaci.","Karatu ma yana da nasa lokacin."],
    labari:"Wata rana Gizo ya tafi kasuwa. Ya ji sha'awar nama. Ya sayi tsinke biyu ya koma gefe. Ya ce bari ya huce zan ci. Bacci ya kwashe shi. Wata shirwa ta sauka daga sama ta fizge naman. Gizo ya farka a firgice. Ya hangi shirwa da namansa. Ya fara kuka da ihu.",
    comp:[{q:"Ina Gizo ya tafi?",a:"kasuwa"},{q:"Me labarin yake koya mana?",a:"kula"}] },
  { id:"l2", sNo:2, builtin:true,
    harafi:["l","f","g","b","r","k","n","w","D","K"],
    kalmomi:["gasa","zama","mota","toka","kare","foto","jiki","lada"],
    sakin:["Ina zuwa makaranta.","Makaranta akwai yara da yawa.","Sunan makarantar mu Yelwa.","Makarantar mu tana da kyau sosai."],
    labari:"Hadiza da Idi yara ne a aji daya. Kullum suna cikin tsafta, sannan ga kokari. Kowa ya dube su zai yi sha'awa. Gambo kazami ne sosai a cikin aji. Kullum haka yake cikin dauda da wari.",
    comp:[{q:"Wanene kazami?",a:"gambo"},{q:"Me ya sa Gambo yake kuka?",a:"dariya"}] },
  { id:"l3", sNo:3, builtin:true,
    harafi:["w","c","b","m","y","j","r","e","n","a"],
    kalmomi:["gida","kasuwa","wasa","hausa","zama","kofa","ido","rago"],
    sakin:["Baba ya tafi kasuwa.","Ya sayo mana nama.","Inna ta dafa mana nama.","Dukkan mu mun ci naman."],
    labari:"Ana samun madara da nono daga shanu. Ina son shan madara da safe. Mahaifina yana da shanu biyar. Shanu suna cin ciyawa. Aliyu yakan kai su kiwo ran Asabar da Lahadi.",
    comp:[{q:"Wa ke kai shanu gurin kiwo?",a:"aliyu"},{q:"Me ya sa muke farin ciki?",a:"madara"}] }
];
const NUM_BUILTIN = [
  { id:"n1", sNo:1, builtin:true, l1:["1","4","3","7","6","9","5","2"], l2:["51","60","37","65","26","88","18","93"], l3:[{q:"82 - 64",a:"18"},{q:"51 - 28",a:"23"}], l4:[{q:"89 ÷ 7",a:"12 r5"},{q:"82 ÷ 6",a:"13 r4"}] },
  { id:"n2", sNo:2, builtin:true, l1:["5","7","8","4","2","9","3","1"], l2:["40","74","23","91","58","34","99","83"], l3:[{q:"51 - 35",a:"16"},{q:"46 - 28",a:"18"}], l4:[{q:"79 ÷ 6",a:"13 r1"},{q:"61 ÷ 4",a:"15 r1"}] },
  { id:"n3", sNo:3, builtin:true, l1:["3","7","1","4","8","2","5","9"], l2:["65","38","47","72","89","55","94","23"], l3:[{q:"56 - 39",a:"17"},{q:"76 - 48",a:"28"}], l4:[{q:"98 ÷ 8",a:"12 r2"},{q:"72 ÷ 5",a:"14 r2"}] }
];

function getLitSamples()  { return [...LIT_BUILTIN, ...gSam().filter(s=>s.type==="literacy"&&s.status!=="archived")]; }
function getNumSamples()  { return [...NUM_BUILTIN, ...gSam().filter(s=>s.type==="numeracy"&&s.status!=="archived")]; }

const ENG_LETTERS = [
  {s:"a",c:"A",pic:"Apple",   emoji:"🍎"},{s:"b",c:"B",pic:"Ball",    emoji:"⚽"},
  {s:"c",c:"C",pic:"Car",     emoji:"🚗"},{s:"d",c:"D",pic:"Dog",     emoji:"🐶"},
  {s:"e",c:"E",pic:"Egg",     emoji:"🥚"},{s:"f",c:"F",pic:"Fish",    emoji:"🐟"},
  {s:"g",c:"G",pic:"Goat",    emoji:"🐐"},{s:"h",c:"H",pic:"House",   emoji:"🏠"},
  {s:"i",c:"I",pic:"Insect",  emoji:"🐛"},{s:"j",c:"J",pic:"Jar",     emoji:"🫙"},
  {s:"k",c:"K",pic:"Kite",    emoji:"🪁"},{s:"l",c:"L",pic:"Lion",    emoji:"🦁"},
  {s:"m",c:"M",pic:"Mango",   emoji:"🥭"},{s:"n",c:"N",pic:"Needle",  emoji:"🪡"},
  {s:"o",c:"O",pic:"Orange",  emoji:"🍊"},{s:"p",c:"P",pic:"Pen",     emoji:"🖊"},
  {s:"q",c:"Q",pic:"Queen",   emoji:"👸"},{s:"r",c:"R",pic:"Rabbit",  emoji:"🐰"},
  {s:"s",c:"S",pic:"Snake",   emoji:"🐍"},{s:"t",c:"T",pic:"Tree",    emoji:"🌳"},
  {s:"u",c:"U",pic:"Umbrella",emoji:"☂"},{s:"v",c:"V",pic:"Van",     emoji:"🚐"},
  {s:"w",c:"W",pic:"Water",   emoji:"💧"},{s:"x",c:"X",pic:"X-ray",   emoji:"🔬"},
  {s:"y",c:"Y",pic:"Yarn",    emoji:"🧶"},{s:"z",c:"Z",pic:"Zebra",   emoji:"🦓"}
];

const ENG_WORDS_ALL = [
  {word:"cat",   emoji:"🐱"},{word:"dog",   emoji:"🐶"},{word:"bag",   emoji:"👜"},
  {word:"book",  emoji:"📖"},{word:"pen",   emoji:"🖊"},{word:"tree",  emoji:"🌳"},
  {word:"fish",  emoji:"🐟"},{word:"cup",   emoji:"☕"},{word:"bed",   emoji:"🛏"},
  {word:"fan",   emoji:"🌀"},{word:"car",   emoji:"🚗"},{word:"hat",   emoji:"🎩"}
];

const ENG_YESNO = {
  scene:"🏫 Classroom scene: Children sit at desks reading books. A cat sits under the teacher's table. A pencil is on the desk. Pictures hang on the wall. No one is playing.",
  qs:[
    {q:"Are the children reading books?",a:"Yes"},
    {q:"Is there a cat in the picture?",   a:"Yes"},
    {q:"Are the children playing?",        a:"No"},
    {q:"Is there a pencil on the desk?",   a:"Yes"},
    {q:"Are there pictures on the wall?",  a:"Yes"}
  ]
};
const ENG_FILL = [
  {s:"Rabi goes to ___ every day.",          blank:"school", opts:["market","school","home","farm"]},
  {s:"She has a ___ and a pen.",             blank:"book",   opts:["table","fan","book","bag"]},
  {s:"Her class is in a ___ room.",          blank:"small",  opts:["big","small","dark","old"]},
  {s:"Rabi ___ her teacher very much.",      blank:"likes",  opts:["hates","sees","likes","fears"]},
  {s:"After school she ___ home with friends.",blank:"walks",opts:["runs","walks","flies","drives"]}
];
const LISTENING = {
  p1:[
    { prompt:"Hello / Good morning", hint:"Teacher greets — child responds", exp:["hello","hi","good morning","morning","sir","madam","sannu","fine","i am fine"] },
    { prompt:"How are you?",          hint:"Teacher asks wellbeing",          exp:["fine","good","okay","well","am fine","i am fine","lafiya","alhamdulillah"] }
  ],
  p2:[
    { prompt:"What is your name?",                  hint:"Child states name",          exp:["name","my name","i am","am","called","is"] },
    { prompt:"How old are you?",                    hint:"Child states age",           exp:["years","old","am","i am","nine","ten","eleven","twelve","shekara"] },
    { prompt:"What language do you speak at home?", hint:"Child names home language",  exp:["hausa","fulfulde","kanuri","english","igbo","yoruba"] },
    { prompt:"Do you like learning English?",       hint:"Child gives preference",     exp:["yes","no","like","love","enjoy","don't","i like","i love","i do"] }
  ],
  p3:[
    { prompt:"What did you eat this morning?",  hint:"Child describes morning meal", exp:["rice","yam","bread","kosai","tuwo","porridge","nothing","akamu","fura","ate"] },
    { prompt:"What food do you like best?",     hint:"Child names favourite food",   exp:["yam","rice","beans","chicken","fish","noodles","tuwo","soup","love","like"] },
    { prompt:"Why do you like it?",             hint:"Child gives a reason",         exp:["sweet","tasty","nice","good","delicious","yummy","because","it is","i like"] }
  ]
};

// ═══════════════════════════════════════════════════════
// VOSK HAUSA SPEECH ENGINE
// ═══════════════════════════════════════════════════════
let voskReady = false;
let voskModel = null;
let voskRecognizer = null;

async function loadVosk() {
  if (voskReady || typeof window === "undefined") return voskReady;
  try {
    if (!window.Vosk) {
      await new Promise((res, rej) => {
        const s = document.createElement("script");
        s.src = "https://cdn.jsdelivr.net/npm/vosk-browser@0.0.8/dist/vosk.js";
        s.onload = res; s.onerror = rej;
        document.head.appendChild(s);
      });
    }
    if (!window.Vosk) return false;
    voskModel = await window.Vosk.createModel(
      "https://cdn.jsdelivr.net/gh/ccoreilly/vosk-browser@master/public/models/vosk-model-small-ha-0.15.zip"
    );
    voskRecognizer = new window.Vosk.KaldiRecognizer(voskModel, 16000);
    voskReady = true;
    return true;
  } catch (e) {
    console.warn("[v5] Vosk load failed:", e.message);
    return false;
  }
}

async function voskTranscribe(durationMs = 5000) {
  if (!voskReady || !voskRecognizer) return null;
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    const ctx    = new (window.AudioContext || window.webkitAudioContext)({ sampleRate: 16000 });
    const source = ctx.createMediaStreamSource(stream);
    const proc   = ctx.createScriptProcessor(4096, 1, 1);
    let transcript = "";
    proc.onaudioprocess = e => {
      const data = e.inputBuffer.getChannelData(0);
      if (voskRecognizer.acceptWaveform(new Float32Array(data))) {
        const r = JSON.parse(voskRecognizer.result());
        if (r.text) transcript += " " + r.text;
      }
    };
    source.connect(proc);
    proc.connect(ctx.destination);
    await new Promise(r => setTimeout(r, durationMs));
    source.disconnect(); proc.disconnect();
    stream.getTracks().forEach(t => t.stop());
    const fin = JSON.parse(voskRecognizer.finalResult());
    if (fin.text) transcript += " " + fin.text;
    return transcript.trim() || null;
  } catch (e) {
    console.warn("[v5] Vosk transcription error:", e.message);
    return null;
  }
}

// ═══════════════════════════════════════════════════════
// OFFLINE AI KNOWLEDGE BASE
// ═══════════════════════════════════════════════════════
const KB = [
  {k:["what is tarl","tarl mean","about tarl"],r:"TaRL means Teaching at the Right Level — groups children by learning level, not age. Developed by Pratham, adapted for Northern Nigeria."},
  {k:["levels","literacy level","hausa level","what are the"],r:"Hausa Literacy: Beginner→Letter→Word→Paragraph→Story→Comprehension.\nNumeracy: Beginner→1-Digit→2-Digit→Subtraction→Division.\nListening: Beginner→Greeting→Word→Sentence/Paragraph."},
  {k:["group","bl","wp"," s ","below level","at level","advanced"],r:"TaRL Groups:\n• BL (Below Level) = Beginner or Letter\n• WP (Working towards Proficiency) = Word or Paragraph\n• S (Story/Advanced) = Story or Comprehension"},
  {k:["select 5","select-5","choose 5","five items","selection rule"],r:"Select-5 Rule: Used ONLY for letters, words, 1-digit and 2-digit numbers. Child selects any 5 to attempt. Need 4/5 correct. NOT used for sentences, paragraph, subtraction, or division."},
  {k:["subtraction","division","numeracy","math","number"],r:"Numeracy: 1-Digit & 2-Digit use Select-5 (need 4/5). Subtraction & Division: 2 problems presented directly — both must be correct."},
  {k:["dos","do's","should do","before assess","donts","don't"],r:"DO: Assess one-on-one, give Hausa instructions, be patient, call tasks not a test.\nDON'T: Tell child it's a test, help with answers, respond negatively."},
  {k:["bias","demographic","gender gap","underperform"],r:"Bias Detection: Compares average literacy scores by gender/location against overall. Groups ≥25% below are flagged. Needs ≥3 assessments."},
  {k:["speech","mic","voice","microphone","vosk","hausa speech"],r:"v5 Speech: 1) Vosk WASM (offline Hausa — best) 2) Chrome Web Speech (fallback). After 3 mic failures → manual text entry."},
  {k:["sample","add sample","custom sample","create sample"],r:"Admin → Samples tab. Click 'New Sample'. Choose type, fill fields, save. Samples can be edited, archived, or deleted."},
  {k:["review","answer record","approve answer","model training"],r:"Admin → Records tab. View logged answers. Click 'Approve Variant' on wrong-but-correct answers to train the grader."},
  {k:["english reading","letter matching","word picture"],r:"English Reading: 1) Letter Matching (Select-5 then one-at-a-time). 2) Word-Picture (Select-5 then one-at-a-time). 3) Yes/No (5 questions). 4) Fill-blank (dropdowns)."},
  {k:["password","reset","forgot"],r:"Forgot Password: click 'Forgot password?' on login. Super Admin can reset any user via Admin → Passwords."},
  {k:["hello","hi","sannu","help","good morning"],r:"Hello! I'm TaRL v5 Assistant. Ask about assessments, levels, groups, speech engine, or system features."},
  {k:["admin","roles","permissions","who can"],r:"Roles: Super Admin (full access), Admin (users+samples+records), Head Teacher (school samples+records), Teacher (assessments+pupils), Pupil (assessments only)."}
];

class OfflineAI {
  constructor() { this.custom = gTr(); }
  reload() { this.custom = gTr(); }
  addTrain(q, a) {
    const t = { q:q.toLowerCase().trim(), a, ts:Date.now() };
    const all = [...this.custom, t]; this.custom = all; sTr(all);
  }
  respond(query) {
    const q = query.toLowerCase().trim();
    for (const t of this.custom)
      if (q.includes(t.q) || t.q.split(" ").filter(w=>w.length>3).every(w=>q.includes(w)))
        return { text:t.a, src:"trained" };
    let best=null, bs=0;
    for (const p of KB) { const score=p.k.filter(k=>q.includes(k)).length; if(score>bs){bs=score;best=p;} }
    if (best&&bs>0) return { text:best.r, src:"kb" };
    const words = q.split(/\s+/).filter(w=>w.length>3);
    for (const w of words) for (const p of KB)
      if (p.k.some(k=>k.includes(w)||w.includes(k.split(" ")[0])))
        return { text:p.r, src:"fuzzy" };
    return { text:"Ask me about: TaRL levels, Select-5 rule, speech engine, sample management, answer review, groups (BL/WP/S), or bias detection.", src:"fallback" };
  }
  async smart(query, history=[]) {
    const offline = this.respond(query);
    if (offline.src !== "fallback") return offline.text;
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
          model:"claude-sonnet-4-20250514", max_tokens:350,
          system:"You are TaRL v5 Assistant for Northern Nigeria primary school assessment. Be concise and friendly. Key: Vosk Hausa speech engine, Select-5 only for letters/words/1-digit/2-digit, full sample management for admins, answer review/training feature.",
          messages:[...history.slice(-4),{role:"user",content:query}]
        })
      });
      const d = await r.json();
      const text = d.content?.map(b=>b.text||"").join("")||"";
      if (text) { this.addTrain(query,text); return text; }
    } catch(e) { console.warn("Claude API:", e.message); }
    return offline.text;
  }
}
const AI = new OfflineAI();

// ═══════════════════════════════════════════════════════
// OFFLINE GRADER
// ═══════════════════════════════════════════════════════
const NUM_WORDS = {
  zero:0,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,
  ten:10,eleven:11,twelve:12,thirteen:13,fourteen:14,fifteen:15,sixteen:16,
  seventeen:17,eighteen:18,nineteen:19,twenty:20,thirty:30,forty:40,fifty:50,
  sixty:60,seventy:70,eighty:80,ninety:90,
  daya:1,biyu:2,uku:3,hudu:4,biyar:5,shida:6,bakwai:7,takwas:8,tara:9,goma:10
};
const LETTER_SND = {
  a:["a","ah","ay","alpha"],b:["b","bee","bi"],c:["c","see","si","cee"],d:["d","dee","di"],
  e:["e","eh","ee"],f:["f","ef","eff"],g:["g","gee","ji","geh"],h:["h","aitch","ha","haa"],
  i:["i","ee","aye","ih"],j:["j","jay","jeh"],k:["k","ka","kay"],l:["l","el","ell"],
  m:["m","em","emm"],n:["n","en","enn"],o:["o","oh","aw"],p:["p","pee","peh"],
  q:["q","kyu","kyoo"],r:["r","ar","ra","arr"],s:["s","es","ess"],
  t:["t","tee","ti","te"],u:["u","yu","you","uh"],v:["v","vee","vi"],
  w:["w","double u","double-u","wa","dablyu"],x:["x","eks","ex"],
  y:["y","wai","yi","yeh"],z:["z","zed","zee","za"]
};

function normalise(raw, type) {
  let s = String(raw||"").toLowerCase().trim();
  if (type==="letter") {
    s = s.replace(/^(letter|capital letter|small letter|the letter|capital|small)\s+/,"").trim();
    for (const [l,sounds] of Object.entries(LETTER_SND)) if (sounds.includes(s)) return l;
    return s.slice(0,1);
  }
  if (type==="digit"||type==="2digit") {
    for (const [w,n] of Object.entries(NUM_WORDS)) s=s.replace(new RegExp(`\\b${w}\\b`,"g"),String(n));
    const parts=s.split(/\s+/);
    if (parts.length===2){const t=parseInt(parts[0]),u=parseInt(parts[1]);if(!isNaN(t)&&!isNaN(u)&&t>=10&&u<10)return String(t+u);}
    return s.replace(/\s+/g,"");
  }
  if (type==="yesno") {
    if (["yes","yeah","yep","i","haba","eh","ok"].some(x=>s===x||s.startsWith(x+" "))) return "yes";
    if (["no","nope","nahi","not","a'a"].some(x=>s===x||s.startsWith(x+" "))) return "no";
    return s;
  }
  return s;
}

function gradeLocal(question, answer, type, expected) {
  const norm = normalise(answer,type);
  const en   = String(expected||"").toLowerCase().trim();
  const an   = norm.toLowerCase();
  const approved = gAppr().filter(a=>a.question===question&&a.type===type);
  if (approved.some(a=>a.variant.toLowerCase()===an)) return { correct:true, norm, feedback:"Correct (approved variant)!" };
  if (type==="letter") return { correct:an===en, norm, feedback:an===en?"Correct!":"Expected: "+en };
  if (type==="digit"||type==="2digit") {
    const match=an===en||an.replace(/\s/g,"")===en.replace(/\s/g,"");
    return { correct:match, norm, feedback:match?"Correct!":"Expected: "+en };
  }
  if (type==="yesno") return { correct:an===en.toLowerCase(), norm, feedback:an===en.toLowerCase()?"Correct!":"Expected: "+en };
  if (type==="calc") {
    const un=parseFloat(an.replace(/[^0-9.]/g,"")), ex=parseFloat(en.replace(/[^0-9.]/g,""));
    const ok=!isNaN(un)&&!isNaN(ex)&&Math.abs(un-ex)<1;
    return { correct:ok||an.includes(en.split("r")[0].trim()), norm, feedback:ok?"Correct!":"Expected: "+en };
  }
  if (type==="listening") return { correct:an.length>1, norm, feedback:"Response recorded" };
  const kws=en.split(/[,\s]+/).filter(k=>k.length>2);
  const hits=kws.filter(k=>an.includes(k));
  return { correct:hits.length>0||an.includes(en.split(" ")[0]), norm, feedback:hits.length>0?"Good answer!":"Expected concept: "+kws.slice(0,2).join(", ") };
}

async function gradeAI(question, answer, type, expected, meta={}) {
  const local = gradeLocal(question,answer,type,expected);
  logAnswer({ question, answer, type, expected, correct:local.correct, norm:local.norm,
    pupilId:meta.pupilId, pupilName:meta.pupilName, domain:meta.domain, stage:meta.stage });
  if (type==="comprehension") {
    try {
      const r = await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:120,
          messages:[{role:"user",content:`TaRL assessment (Northern Nigeria). Q: "${question}". Expected: "${expected}". Child answered: "${answer}". Be lenient — accept regional/phonetic/Hausa variants. JSON only: {"correct":true/false,"feedback":"brief"}`}]
        })
      });
      if (!r.ok) return local;
      const d=await r.json();
      const t=d.content?.map(b=>b.text||"").join("")||"";
      return JSON.parse(t.replace(/```json|```/g,"").trim());
    } catch(e) { console.warn("AI grade:", e.message); }
  }
  return local;
}

// ═══════════════════════════════════════════════════════
// SPEECH HOOK — v5: Vosk + Chrome fallback
// Fixed: useEffect deps, no-throw-literal
// ═══════════════════════════════════════════════════════
function useSpeech({ lang="ha-NG", preferHausa=true } = {}) {
  const [listening,  setListening]  = useState(false);
  const [fails,      setFails]      = useState(0);
  const [manual,     setManual]     = useState(false);
  const [transcript, setTranscript] = useState("");
  const [engine,     setEngine]     = useState("loading");
  const recRef   = useRef(null);
  const contRef  = useRef(false);
  const failsRef = useRef(0);

  useEffect(() => {
    failsRef.current = fails;
  }, [fails]);

  useEffect(() => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!preferHausa) { setEngine(SR ? "chrome" : "none"); return; }
    loadVosk().then(ok => setEngine(ok ? "vosk" : (SR ? "chrome" : "none")));
  }, [preferHausa]);

  const startChrome = (opts={}) => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setManual(true); setEngine("none"); return; }
    const { onResult, continuous=false, type="free" } = opts;
    contRef.current = continuous;
    const r = new SR();
    r.continuous=continuous; r.interimResults=false;
    r.lang=lang; r.maxAlternatives=3;
    r.onstart  = () => setListening(true);
    r.onresult = e => {
      const raw = e.results[e.results.length-1][0].transcript;
      const norm = normalise(raw,type);
      if (continuous) setTranscript(t=>t+" "+raw);
      else { setListening(false); if(onResult) onResult(norm,raw); }
    };
    r.onerror = () => {
      setListening(false);
      const nf = failsRef.current + 1;
      setFails(nf);
      if (nf >= 3) setManual(true);
    };
    r.onend = () => { if(contRef.current){ try{r.start();}catch(e2){console.warn(e2);} }else setListening(false); };
    recRef.current=r;
    try { r.start(); } catch(e) { console.warn("SR start:", e.message); }
  };

  const startVosk = async (opts={}) => {
    const { onResult, type="free", continuous=false } = opts;
    setListening(true);
    try {
      const raw = await voskTranscribe(5000);
      setListening(false);
      if (raw) {
        const norm = normalise(raw,type);
        if (continuous) setTranscript(t=>t+" "+raw);
        else if (onResult) onResult(norm,raw);
        setFails(0); failsRef.current=0;
      } else {
        const nf = failsRef.current + 1;
        setFails(nf); failsRef.current=nf;
        if (nf >= 3) setManual(true);
        else { setEngine("chrome"); startChrome(opts); }
      }
    } catch(e) {
      setListening(false);
      console.warn("Vosk:", e.message);
      const nf = failsRef.current + 1;
      setFails(nf); failsRef.current=nf;
      if (nf >= 3) setManual(true);
    }
  };

  const start = (opts={}) => {
    if (engine==="vosk" && preferHausa) startVosk(opts);
    else startChrome(opts);
  };

  const stop = () => { contRef.current=false; recRef.current?.stop(); setListening(false); };
  const reset = () => { setFails(0); failsRef.current=0; setManual(false); setTranscript(""); };

  return { start, stop, listening, fails, manual, setManual, transcript, setTranscript, reset, engine };
}

// ═══════════════════════════════════════════════════════
// MIC INPUT COMPONENT
// ═══════════════════════════════════════════════════════
function MicBtn({ onAnswer, type, expected, label, disabled=false, meta={}, lang="ha-NG", preferHausa=true }) {
  const [text,    setText]    = useState("");
  const [evaling, setEvaling] = useState(false);
  const [fb,      setFb]      = useState(null);
  const sp = useSpeech({ lang, preferHausa });

  async function submit(val) {
    const v=(val||text).trim(); if(!v) return;
    setEvaling(true);
    const res = await gradeAI(label||expected, v, type, expected, meta);
    setFb(res); setEvaling(false);
    setTimeout(()=>{ setFb(null); setText(""); sp.setTranscript(""); sp.reset(); onAnswer(v,res); }, 1700);
  }

  function startMic() {
    sp.start({ onResult:(norm)=>{ setText(norm); setTimeout(()=>submit(norm),200); }, type });
  }

  const engineLabel = sp.engine==="vosk"?"🎙 Vosk/Hausa":sp.engine==="chrome"?"🎤 Chrome ASR":"⌨️ Manual";
  const engineCol   = sp.engine==="vosk"?C.suc:sp.engine==="chrome"?C.inf:C.mut;

  return (
    <div>
      <div style={{display:"flex",alignItems:"center",gap:6,marginBottom:5}}>
        <span style={{fontSize:10,background:engineCol+"22",color:engineCol,borderRadius:6,padding:"1px 7px",fontWeight:700}}>{engineLabel}</span>
        {sp.fails>0&&sp.fails<3&&<span style={{fontSize:11,color:C.acc}}>⚠ Mic failed {sp.fails}/3</span>}
      </div>
      {sp.manual&&<div style={{fontSize:12,color:C.acc,marginBottom:6}}>⌨️ Mic unavailable — type the child's answer:</div>}
      <div style={{display:"flex",gap:8,alignItems:"center",marginBottom:8,flexWrap:"wrap"}}>
        {!sp.manual&&(
          <button onClick={startMic} disabled={disabled||evaling}
            style={{...S.btn(sp.listening?C.dan:C.pri),minWidth:160}}>
            {sp.listening?"🔴 Listening...":"🎤 Speak Answer"}
          </button>
        )}
        {!sp.manual&&<button style={{...S.btnO,fontSize:12}} onClick={()=>sp.setManual(true)}>Type instead</button>}
      </div>
      <div style={{display:"flex",gap:8}}>
        <input style={{...S.inp,flex:1,fontSize:15}} value={text} onChange={e=>setText(e.target.value)}
          onKeyDown={e=>e.key==="Enter"&&submit()}
          placeholder={sp.manual?"Type child's answer here...":"Spoken text appears here — or type..."}/>
        <button style={S.btn()} onClick={()=>submit()} disabled={evaling||!text.trim()}>{evaling?<Spin/>:"✓"}</button>
      </div>
      {fb&&(
        <div style={{marginTop:8,padding:"8px 12px",borderRadius:8,
          background:fb.correct?C.slt:C.dlt,color:fb.correct?C.suc:C.dan,fontSize:13,fontWeight:500}}>
          {fb.correct?"✓ Correct":"✗ Incorrect"} — {fb.feedback}
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// CONTINUOUS READING (Paragraph / Story)
// ═══════════════════════════════════════════════════════
function ContinuousReading({ text, label, onDone }) {
  const sp = useSpeech({ preferHausa:true });
  const [captured, setCaptured] = useState("");

  function startStop() {
    if (sp.listening) { sp.stop(); }
    else { setCaptured(""); sp.start({ continuous:true, type:"free", onResult:(n)=>setCaptured(t=>t+" "+n) }); }
  }
  function evaluate() {
    const orig=text.toLowerCase().replace(/[.,!?]/g,"").split(/\s+/);
    const said=captured.toLowerCase().replace(/[.,!?]/g,"").split(/\s+/).filter(Boolean);
    let misses=0; orig.forEach(w=>{ if(!said.includes(w)&&w.length>2) misses++; });
    const fluent=misses<=3&&said.length>orig.length*0.4;
    onDone(fluent?"pass":"fail");
  }
  return (
    <div>
      <div style={{background:C.lt,borderRadius:10,padding:"12px 16px",marginBottom:12,lineHeight:1.9,fontSize:14}}>
        <div style={{fontSize:11,color:C.pri,fontWeight:700,marginBottom:6}}>{label} — Child reads aloud:</div>
        <div style={{fontWeight:500}}>{text}</div>
      </div>
      <div style={{marginBottom:10}}>
        <button onClick={startStop} style={{...S.btn(sp.listening?C.dan:C.pri),minWidth:200}}>
          {sp.listening?"🔴 Recording — Tap to Stop":"🎤 Start Recording (mic stays on)"}
        </button>
        {sp.listening&&<div style={{fontSize:12,color:C.dan,marginTop:6,fontStyle:"italic"}}>● Mic ON — no time limit. Tap Stop when done.</div>}
      </div>
      {captured&&(
        <div style={{background:C.bg,borderRadius:8,padding:"8px 12px",fontSize:12,color:C.t2,marginBottom:10}}>
          <strong>Captured:</strong>{captured}
        </div>
      )}
      <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
        <button style={{...S.btn(C.suc),flex:1}} onClick={evaluate}>✓ Evaluate Reading</button>
        <button style={{...S.btn(C.acc,"#fff"),flex:1}} onClick={()=>onDone("fail")}>Cannot Read / Skip</button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ENGLISH READING — Certport-style one-at-a-time mapping
// ═══════════════════════════════════════════════════════
function EngReading({ onDone, meta={} }) {
  const [part, setPart] = useState("letterSel");
  const [letterPool] = useState(() => [...ENG_LETTERS].sort(()=>Math.random()-.5).slice(0,12));
  const [selLetters,  setSelLetters]  = useState([]);
  const [letterQueue, setLetterQueue] = useState([]);
  const [lqIdx,       setLqIdx]       = useState(0);
  const [letterScores,setLetterScores]= useState([]);
  const [capsShuffled] = useState(() => [...ENG_LETTERS].sort(()=>Math.random()-.5));
  const [wordPool] = useState(() => [...ENG_WORDS_ALL].sort(()=>Math.random()-.5).slice(0,10));
  const [selWords,  setSelWords]  = useState([]);
  const [wordQueue, setWordQueue] = useState([]);
  const [wqIdx,     setWqIdx]     = useState(0);
  const [wordScores,setWordScores]= useState([]);
  const [picsShuffled] = useState(() => [...ENG_WORDS_ALL].sort(()=>Math.random()-.5));
  const [ynaIdx, setYnaIdx] = useState(0);
  const [ynaAns, setYnaAns] = useState([]);
  const [fills,    setFills]    = useState({});
  const [fillDone, setFillDone] = useState(false);

  function confirmLetterSel() {
    if (selLetters.length<5) return;
    setLetterQueue(selLetters); setLqIdx(0); setLetterScores([]); setPart("letterMap");
  }
  function pickCapital(capObj) {
    const expected = letterQueue[lqIdx];
    const correct = capObj.s === expected.s;
    const score = { small:expected.s, cap:expected.c, chosen:capObj.c, correct };
    const ns = [...letterScores, score];
    setLetterScores(ns);
    logAnswer({ question:`Match small '${expected.s}' to capital`, answer:capObj.c, type:"letter",
      expected:expected.c, correct, ...meta, domain:"english", stage:"letterMap" });
    const ni = lqIdx+1;
    if (ni>=letterQueue.length) {
      const ok = ns.filter(x=>x.correct).length;
      setTimeout(()=>{ if(ok>=4) setPart("wordSel"); else onDone("Letter"); }, 800);
    } else setLqIdx(ni);
  }
  function confirmWordSel() {
    if (selWords.length<5) return;
    setWordQueue(selWords); setWqIdx(0); setWordScores([]); setPart("wordMap");
  }
  function pickPicture(picObj) {
    const expected = wordQueue[wqIdx];
    const correct  = picObj.emoji === expected.emoji;
    const score    = { word:expected.word, emoji:expected.emoji, chosen:picObj.emoji, correct };
    const ns       = [...wordScores, score];
    setWordScores(ns);
    logAnswer({ question:`Match word '${expected.word}' to picture`, answer:picObj.word, type:"word",
      expected:expected.emoji, correct, ...meta, domain:"english", stage:"wordMap" });
    const ni = wqIdx+1;
    if (ni>=wordQueue.length) {
      const ok=ns.filter(x=>x.correct).length;
      setTimeout(()=>{ if(ok>=4) setPart("yesno"); else onDone("Word"); }, 800);
    } else setWqIdx(ni);
  }
  function answerYN(ans) {
    const correct=ENG_YESNO.qs[ynaIdx].a===ans;
    const na=[...ynaAns,{correct}]; setYnaAns(na);
    if(na.length>=5){ const c=na.filter(x=>x.correct).length; if(c>=4) setPart("fill"); else onDone("Word"); }
    else setYnaIdx(i=>i+1);
  }
  function submitFill() {
    const c=ENG_FILL.filter((s,i)=>fills[i]===s.blank).length;
    setFillDone(true);
    setTimeout(()=>onDone(c>=4?"Paragraph":"Word"),1500);
  }

  const partOrder = ["letterSel","letterMap","wordSel","wordMap","yesno","fill"];
  const partIdx   = partOrder.indexOf(part);

  return (
    <div style={{maxWidth:700,margin:"16px auto",padding:12}}>
      <div style={S.card}>
        <div style={{display:"flex",gap:3,marginBottom:14}}>
          {["Letters","Words","Yes/No","Fill"].map((p,i)=>(
            <div key={p} style={{flex:1,height:5,borderRadius:4,background:partIdx>=i*2?C.inf:C.bdr}}>
              <div style={{fontSize:9,color:partIdx>=i*2?C.inf:C.mut,marginTop:6,textAlign:"center"}}>{p}</div>
            </div>
          ))}
        </div>

        {part==="letterSel"&&(
          <div>
            <h3 style={{margin:"0 0 6px",fontSize:15,color:C.inf}}>Part 1: Letters — Select 5 to Test</h3>
            <div style={{fontSize:12,color:C.t2,marginBottom:12,background:C.ilt,borderRadius:8,padding:"8px 12px"}}>
              Show the letter card. Child chooses any 5 small letters to match.
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12}}>
              {letterPool.map(lp=>{
                const sel=selLetters.find(x=>x.s===lp.s);
                return (
                  <button key={lp.s}
                    onClick={()=>setSelLetters(sl=>sel?sl.filter(x=>x.s!==lp.s):[...sl,lp].slice(0,5))}
                    style={{width:54,height:64,fontSize:30,fontWeight:800,borderRadius:10,
                      border:`2px solid ${sel?C.inf:C.bdr}`,background:sel?C.ilt:"#fff",cursor:"pointer",
                      display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:1}}>
                    <span>{lp.s}</span>
                    <span style={{fontSize:10,color:C.mut}}>{lp.emoji}</span>
                  </button>
                );
              })}
            </div>
            <div style={{fontSize:11,color:C.mut,marginBottom:8}}>{selLetters.length}/5 selected</div>
            <button style={{...S.btn(C.inf),width:"100%"}} onClick={confirmLetterSel} disabled={selLetters.length<5}>
              Start Letter Matching →
            </button>
          </div>
        )}

        {part==="letterMap"&&(
          <div>
            <h3 style={{margin:"0 0 6px",fontSize:15,color:C.inf}}>Part 1: Match Letter {lqIdx+1}/{letterQueue.length}</h3>
            <div style={{background:C.ilt,borderRadius:8,padding:"8px 12px",marginBottom:14,fontSize:12,color:C.t2}}>
              Tap the CAPITAL letter that matches the small letter shown below.
            </div>
            <div style={{display:"flex",gap:6,marginBottom:14,justifyContent:"center"}}>
              {letterQueue.map((l,i)=>(
                <div key={i} style={{width:20,height:20,borderRadius:"50%",
                  background:i<lqIdx?(letterScores[i]?.correct?C.suc:C.dan):i===lqIdx?C.inf:C.bdr,
                  display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:9,fontWeight:700}}>
                  {i<lqIdx?(letterScores[i]?.correct?"✓":"✗"):""}
                </div>
              ))}
            </div>
            <div style={{textAlign:"center",marginBottom:20}}>
              <div style={{fontSize:12,color:C.inf,fontWeight:700,marginBottom:4}}>SMALL LETTER:</div>
              <div style={{fontSize:80,fontWeight:900,color:C.dk,lineHeight:1}}>{letterQueue[lqIdx]?.s}</div>
              <div style={{fontSize:14,color:C.mut,marginTop:4}}>{letterQueue[lqIdx]?.emoji} {letterQueue[lqIdx]?.pic}</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(6,1fr)",gap:6}}>
              {capsShuffled.map(lp=>(
                <button key={lp.c} onClick={()=>pickCapital(lp)}
                  style={{height:46,fontSize:22,fontWeight:800,borderRadius:10,
                    border:`2px solid ${C.bdr}`,background:"#fff",cursor:"pointer",color:C.txt}}>
                  {lp.c}
                </button>
              ))}
            </div>
            <div style={{fontSize:11,color:C.mut,textAlign:"center",marginTop:10}}>
              ✓ {letterScores.filter(x=>x.correct).length}/{letterScores.length} correct so far
            </div>
          </div>
        )}

        {part==="wordSel"&&(
          <div>
            <h3 style={{margin:"0 0 6px",fontSize:15,color:C.inf}}>Part 2: Words — Select 5 to Test</h3>
            <div style={{fontSize:12,color:C.t2,marginBottom:12,background:C.ilt,borderRadius:8,padding:"8px 12px"}}>
              Show the word card. Child chooses any 5 words to match to pictures.
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12}}>
              {wordPool.map(wp=>{
                const sel=selWords.find(x=>x.word===wp.word);
                return (
                  <button key={wp.word}
                    onClick={()=>setSelWords(sw=>sel?sw.filter(x=>x.word!==wp.word):[...sw,wp].slice(0,5))}
                    style={{padding:"8px 14px",fontSize:15,fontWeight:700,borderRadius:10,
                      border:`2px solid ${sel?C.inf:C.bdr}`,background:sel?C.ilt:"#fff",cursor:"pointer",color:C.txt}}>
                    {wp.word}
                  </button>
                );
              })}
            </div>
            <div style={{fontSize:11,color:C.mut,marginBottom:8}}>{selWords.length}/5 selected</div>
            <button style={{...S.btn(C.inf),width:"100%"}} onClick={confirmWordSel} disabled={selWords.length<5}>
              Start Word Matching →
            </button>
          </div>
        )}

        {part==="wordMap"&&(
          <div>
            <h3 style={{margin:"0 0 6px",fontSize:15,color:C.inf}}>Part 2: Match Word {wqIdx+1}/{wordQueue.length}</h3>
            <div style={{background:C.ilt,borderRadius:8,padding:"8px 12px",marginBottom:14,fontSize:12,color:C.t2}}>
              Tap the PICTURE that matches the word shown below.
            </div>
            <div style={{display:"flex",gap:6,marginBottom:14,justifyContent:"center"}}>
              {wordQueue.map((_,i)=>(
                <div key={i} style={{width:20,height:20,borderRadius:"50%",
                  background:i<wqIdx?(wordScores[i]?.correct?C.suc:C.dan):i===wqIdx?C.inf:C.bdr,
                  color:"#fff",fontSize:9,fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center"}}>
                  {i<wqIdx?(wordScores[i]?.correct?"✓":"✗"):""}
                </div>
              ))}
            </div>
            <div style={{textAlign:"center",marginBottom:20}}>
              <div style={{fontSize:12,color:C.inf,fontWeight:700,marginBottom:4}}>WORD:</div>
              <div style={{fontSize:52,fontWeight:900,color:C.dk}}>{wordQueue[wqIdx]?.word}</div>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
              {picsShuffled.slice(0,8).map(wp=>(
                <button key={wp.word} onClick={()=>pickPicture(wp)}
                  style={{height:64,fontSize:32,borderRadius:12,border:`2px solid ${C.bdr}`,
                    background:"#fff",cursor:"pointer",display:"flex",flexDirection:"column",
                    alignItems:"center",justifyContent:"center",gap:2}}>
                  <span>{wp.emoji}</span>
                  <span style={{fontSize:9,color:C.mut}}>{wp.word}</span>
                </button>
              ))}
            </div>
            <div style={{fontSize:11,color:C.mut,textAlign:"center",marginTop:10}}>
              ✓ {wordScores.filter(x=>x.correct).length}/{wordScores.length} correct so far
            </div>
          </div>
        )}

        {part==="yesno"&&(
          <div>
            <h3 style={{margin:"0 0 6px",fontSize:15,color:C.inf}}>Part 3: Yes / No Questions</h3>
            <div style={{background:C.ilt,borderRadius:10,padding:"12px 16px",marginBottom:12,fontSize:13}}>
              <div style={{fontWeight:700,marginBottom:4}}>📚 Scene:</div>
              <div style={{lineHeight:1.6,color:C.t2}}>{ENG_YESNO.scene}</div>
            </div>
            {ynaIdx<5?(
              <>
                <div style={{background:"#f0f9ff",borderRadius:10,padding:"14px 18px",marginBottom:12}}>
                  <div style={{fontSize:11,color:C.inf,fontWeight:700,marginBottom:4}}>QUESTION {ynaIdx+1}/5</div>
                  <div style={{fontSize:18,fontWeight:600}}>{ENG_YESNO.qs[ynaIdx].q}</div>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12}}>
                  <button style={{...S.btn(C.suc),padding:"16px",fontSize:20,borderRadius:12}} onClick={()=>answerYN("Yes")}>👍 Yes</button>
                  <button style={{...S.btn(C.dan),padding:"16px",fontSize:20,borderRadius:12}} onClick={()=>answerYN("No")}>👎 No</button>
                </div>
                <div style={{marginTop:10,fontSize:11,color:C.mut,textAlign:"center"}}>
                  Correct: {ynaAns.filter(x=>x.correct).length}/{ynaAns.length} • Need 4/5
                </div>
              </>
            ):(
              <div style={{textAlign:"center",padding:20}}>
                <div style={{fontSize:32,marginBottom:8}}>{ynaAns.filter(x=>x.correct).length>=4?"✅":"❌"}</div>
                <div style={{fontWeight:700}}>{ynaAns.filter(x=>x.correct).length}/5 correct</div>
              </div>
            )}
          </div>
        )}

        {part==="fill"&&(
          <div>
            <h3 style={{margin:"0 0 6px",fontSize:15,color:C.inf}}>Part 4: Fill in the Blanks</h3>
            <div style={{fontSize:12,color:C.t2,marginBottom:12,background:C.ilt,borderRadius:8,padding:"8px 12px"}}>
              5 sentences. Choose the correct word from the dropdown. Need 4/5 correct.
            </div>
            {ENG_FILL.map((item,i)=>{
              const chosen=fills[i], isRight=fillDone&&chosen===item.blank, isWrong=fillDone&&chosen!==item.blank;
              return (
                <div key={i} style={{marginBottom:12,padding:"12px 16px",borderRadius:10,
                  border:`1px solid ${isRight?C.suc:isWrong?C.dan:C.bdr}`,background:isRight?C.slt:isWrong?C.dlt:"#fff"}}>
                  <div style={{fontSize:15,fontWeight:500,marginBottom:8}}>
                    {item.s.replace("___",`[${chosen||"___"}]`)}
                    {fillDone&&<span style={{fontSize:12,marginLeft:8,color:isRight?C.suc:C.dan}}>{isRight?"✓":"✗ → "+item.blank}</span>}
                  </div>
                  {!fillDone&&(
                    <select value={chosen||""} onChange={e=>setFills(f=>({...f,[i]:e.target.value}))}
                      style={{...S.inp,width:"auto",minWidth:160,fontSize:14}}>
                      <option value="">-- choose word --</option>
                      {item.opts.map(o=><option key={o} value={o}>{o}</option>)}
                    </select>
                  )}
                </div>
              );
            })}
            {!fillDone&&(
              <button style={{...S.btn(C.inf),width:"100%",marginTop:8}} onClick={submitFill}
                disabled={Object.keys(fills).length<5}>
                Submit Answers →
              </button>
            )}
            {fillDone&&(
              <div style={{textAlign:"center",padding:12,fontWeight:700,fontSize:15}}>
                {ENG_FILL.filter((s,i)=>fills[i]===s.blank).length}/5 correct — saving...
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// LISTENING ASSESSMENT
// ═══════════════════════════════════════════════════════
function ListeningAssmt({ onDone, meta={} }) {
  const [partIdx,setPartIdx]=useState(0);
  const [qIdx,setQIdx]=useState(0);
  const [ans,setAns]=useState([]);
  const parts=[LISTENING.p1,LISTENING.p2,LISTENING.p3];
  const partLabels=["Part 1: Greetings","Part 2: Personal Questions","Part 3: Extended Speaking"];
  const curPart=parts[partIdx];
  const curQ=curPart[qIdx];
  function handleAnswer(raw) {
    const accepted=raw.trim().length>0;
    const na=[...ans,{correct:accepted}]; setAns(na);
    const ni=qIdx+1;
    if(ni>=curPart.length){
      const cor=na.slice(-curPart.length).filter(x=>x.correct).length;
      const pass=cor>=Math.ceil(curPart.length*.5);
      if(pass&&partIdx<2){setPartIdx(p=>p+1);setQIdx(0);}
      else{const lvls=["Beginner","Greeting","Word","Sentence/Paragraph"];onDone(pass?lvls[partIdx+1]:lvls[partIdx]);}
    }else setQIdx(ni);
  }
  return (
    <div style={{maxWidth:520,margin:"20px auto",padding:12}}>
      <div style={S.card}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
          <h3 style={{margin:0,fontSize:15}}>🎧 {partLabels[partIdx]}</h3>
          <Badge l={`Q${qIdx+1}/${curPart.length}`}/>
        </div>
        <div style={{height:5,background:C.bdr,borderRadius:4,marginBottom:14}}>
          <div style={{height:"100%",width:`${(qIdx/curPart.length)*100}%`,background:C.pri,borderRadius:4}}/>
        </div>
        <div style={{background:C.lt,borderRadius:10,padding:"14px 18px",marginBottom:12}}>
          <div style={{fontSize:11,color:C.pri,fontWeight:700,marginBottom:4}}>TEACHER SAYS:</div>
          <div style={{fontSize:20,fontWeight:600,marginBottom:4}}>{curQ.prompt}</div>
          <div style={{fontSize:12,color:C.mut,fontStyle:"italic"}}>{curQ.hint}</div>
        </div>
        <div style={{fontSize:12,color:C.t2,marginBottom:10,background:C.bg,borderRadius:8,padding:"6px 10px"}}>
          Child responds naturally. Any reasonable response is accepted.
        </div>
        <MicBtn label={curQ.prompt} onAnswer={handleAnswer} type="listening"
          expected={curQ.exp[0]} meta={{...meta,domain:"listening"}} lang="en-US" preferHausa={false}/>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// HAUSA LITERACY — Select-5 ONLY for harafi + kalmomi
// ═══════════════════════════════════════════════════════
function HausaLit({ sample, onDone, meta={} }) {
  const stages=["harafi","kalmomi","sakin","labari","comp"];
  const lvlMap={harafi:"Beginner",kalmomi:"Letter",sakin:"Word",labari:"Paragraph",comp:"Story"};
  const [stage,setStage]=useState("harafi");
  const [sel,setSel]=useState([]);
  const [mode,setMode]=useState("select");
  const [qi,setQi]=useState(0);
  const [anss,setAnss]=useState([]);
  const isSelectStage=stage==="harafi"||stage==="kalmomi";
  const selItems=stage==="harafi"?sample.harafi:sample.kalmomi;

  function handleAnswer(raw,res){
    const na=[...anss,{correct:res.correct}]; setAnss(na);
    const ni=qi+1; const limit=stage==="comp"?2:5;
    if(ni>=limit){
      const cor=na.filter(x=>x.correct).length;
      const pass=stage==="comp"?cor>=2:cor>=4;
      const si=stages.indexOf(stage);
      if(pass&&stage!=="comp"){setStage(stages[si+1]);setMode("select");setSel([]);setAnss([]);setQi(0);}
      else onDone(pass?"Comprehension":lvlMap[stage]);
    }else setQi(ni);
  }
  function handleReading(result){
    if(result==="pass"){
      if(stage==="sakin"){setStage("labari");setMode("reading");}
      else if(stage==="labari"){setStage("comp");setMode("assess");setQi(0);setAnss([]);}
      else onDone("Comprehension");
    }else onDone(lvlMap[stage]);
  }

  function startAssess() {
    if(sel.length<5) return;
    setMode("assess"); setQi(0); setAnss([]);
  }

  return (
    <div style={{maxWidth:560,margin:"20px auto",padding:12}}>
      <div style={S.card}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
          <h3 style={{margin:0,fontSize:15}}>📖 Hausa Literacy</h3>
          <Badge l={stage.toUpperCase()}/>
        </div>
        <div style={{display:"flex",gap:2,marginBottom:14}}>
          {stages.map((s,i)=><div key={s} style={{flex:1,height:4,borderRadius:4,background:i<=stages.indexOf(stage)?C.pri:C.bdr}}/>)}
        </div>

        {mode==="select"&&isSelectStage&&(
          <>
            <div style={{fontSize:12,color:C.t2,marginBottom:8,background:C.bg,borderRadius:8,padding:"8px 12px"}}>
              Show the card. Child selects any 5 {stage==="harafi"?"letters":"words"} to read.
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12}}>
              {selItems.map((it,i)=>{
                const isSel=sel.includes(it);
                return(
                  <button key={i} onClick={()=>setSel(s=>isSel?s.filter(x=>x!==it):[...s,it].slice(0,5))}
                    style={{padding:stage==="harafi"?"10px 18px":"8px 14px",
                      fontSize:stage==="harafi"?28:17,fontWeight:700,borderRadius:10,
                      border:`2px solid ${isSel?C.pri:C.bdr}`,background:isSel?C.lt:"#fff",
                      cursor:"pointer",color:isSel?C.pri:C.txt}}>
                    {it}
                  </button>
                );
              })}
            </div>
            <div style={{fontSize:11,color:C.mut,marginBottom:8}}>{sel.length}/5 selected</div>
            <button style={{...S.btn(),width:"100%"}} onClick={startAssess} disabled={sel.length<5}>
              Start →
            </button>
          </>
        )}

        {mode==="assess"&&isSelectStage&&(
          <>
            <div style={{background:C.lt,borderRadius:10,padding:"18px 20px",marginBottom:14,textAlign:"center"}}>
              <div style={{fontSize:11,color:C.pri,fontWeight:700,marginBottom:4}}>ITEM {qi+1}/5</div>
              <div style={{fontSize:stage==="harafi"?64:34,fontWeight:800,color:C.dk}}>{sel[qi]}</div>
              <div style={{fontSize:11,color:C.mut,marginTop:4}}>Ask: "What {stage==="harafi"?"letter":"word"} is this?"</div>
            </div>
            <MicBtn label={sel[qi]} onAnswer={handleAnswer} type={stage==="harafi"?"letter":"word"}
              expected={sel[qi]} meta={{...meta,domain:"hausa",stage}} preferHausa={true}/>
            <div style={{fontSize:11,color:C.mut,textAlign:"center",marginTop:8}}>
              ✓ {anss.filter(a=>a.correct).length}/{anss.length} • Need 4/5
            </div>
          </>
        )}

        {stage==="sakin"&&(mode==="select"||mode==="reading")&&(
          <ContinuousReading text={sample.sakin.join(" ")} label="Sakin Layi (Sentences)" onDone={handleReading}/>
        )}
        {stage==="labari"&&(mode==="select"||mode==="reading")&&(
          <ContinuousReading text={sample.labari} label="Labari (Story)" onDone={handleReading}/>
        )}

        {stage==="comp"&&(
          <>
            <div style={{background:C.lt,borderRadius:10,padding:"14px 18px",marginBottom:14}}>
              <div style={{fontSize:11,color:C.pri,fontWeight:700,marginBottom:4}}>Q{qi+1}/2</div>
              <div style={{fontSize:17,fontWeight:600}}>{sample.comp[qi].q}</div>
            </div>
            <MicBtn label={sample.comp[qi].q} onAnswer={handleAnswer} type="comprehension"
              expected={sample.comp[qi].a} meta={{...meta,domain:"hausa",stage:"comp"}} preferHausa={true}/>
          </>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// NUMERACY — Select-5 ONLY for l1 and l2
// ═══════════════════════════════════════════════════════
function NumeracyAssmt({ sample, onDone, meta={} }) {
  const stages=["l1","l2","l3","l4"];
  const lvlMap={l1:"Beginner",l2:"1-Digit",l3:"2-Digit",l4:"Subtraction"};
  const [stage,setStage]=useState("l1");
  const [sel,setSel]=useState([]);
  const [mode,setMode]=useState("select");
  const [qi,setQi]=useState(0);
  const [anss,setAnss]=useState([]);
  const isSelectStage=stage==="l1"||stage==="l2";
  const items=sample[stage];

  function handleAnswer(raw,res){
    const na=[...anss,{correct:res.correct}]; setAnss(na);
    const ni=qi+1; const limit=isSelectStage?5:2;
    if(ni>=limit){
      const cor=na.filter(x=>x.correct).length; const pass=isSelectStage?cor>=4:cor>=2;
      const si=stages.indexOf(stage);
      if(pass&&stage!=="l4"){
        const ns=stages[si+1]; setStage(ns);
        setMode(ns==="l1"||ns==="l2"?"select":"assess");
        setSel([]); setAnss([]); setQi(0);
      }else onDone(pass?"Division":lvlMap[stage]);
    }else setQi(ni);
  }

  function startAssess() {
    if(sel.length<5) return;
    setMode("assess"); setQi(0); setAnss([]);
  }

  return (
    <div style={{maxWidth:520,margin:"20px auto",padding:12}}>
      <div style={S.card}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
          <h3 style={{margin:0,fontSize:15}}>🔢 Numeracy</h3>
          <Badge l={{l1:"1-Digit",l2:"2-Digit",l3:"Subtraction",l4:"Division"}[stage]} c={C.inf} b={C.ilt}/>
        </div>
        <div style={{display:"flex",gap:2,marginBottom:14}}>
          {stages.map((s,i)=><div key={s} style={{flex:1,height:4,borderRadius:4,background:i<=stages.indexOf(stage)?C.inf:C.bdr}}/>)}
        </div>

        {mode==="select"&&isSelectStage&&(
          <>
            <div style={{fontSize:12,color:C.t2,marginBottom:8,background:C.ilt,borderRadius:8,padding:"8px 12px"}}>
              Show the number card. Child selects any 5 {stage==="l1"?"single-digit":"two-digit"} numbers.
            </div>
            <div style={{display:"flex",flexWrap:"wrap",gap:8,marginBottom:12}}>
              {items.map((it,i)=>{
                const isSel=sel.includes(it);
                return(
                  <button key={i} onClick={()=>setSel(s=>isSel?s.filter(x=>x!==it):[...s,it].slice(0,5))}
                    style={{padding:"10px 18px",fontSize:stage==="l1"?32:24,fontWeight:800,borderRadius:10,
                      border:`2px solid ${isSel?C.inf:C.bdr}`,background:isSel?C.ilt:"#fff",
                      cursor:"pointer",color:isSel?C.inf:C.txt,minWidth:stage==="l1"?60:80}}>
                    {it}
                  </button>
                );
              })}
            </div>
            <div style={{fontSize:11,color:C.mut,marginBottom:8}}>{sel.length}/5 selected</div>
            <button style={{...S.btn(C.inf),width:"100%"}} onClick={startAssess} disabled={sel.length<5}>
              Start Reading →
            </button>
          </>
        )}

        {mode==="assess"&&isSelectStage&&(
          <>
            <div style={{background:C.ilt,borderRadius:10,padding:"18px 20px",marginBottom:14,textAlign:"center"}}>
              <div style={{fontSize:11,color:C.inf,fontWeight:700,marginBottom:4}}>NUMBER {qi+1}/5</div>
              <div style={{fontSize:stage==="l1"?72:52,fontWeight:900,color:C.inf}}>{sel[qi]}</div>
              <div style={{fontSize:11,color:C.mut,marginTop:4}}>Ask: "What number is this?"</div>
            </div>
            <MicBtn label={sel[qi]} onAnswer={handleAnswer} type={stage==="l1"?"digit":"2digit"}
              expected={sel[qi]} meta={{...meta,domain:"numeracy",stage}} lang="en-US" preferHausa={false}/>
            <div style={{fontSize:11,color:C.mut,textAlign:"center",marginTop:8}}>
              ✓ {anss.filter(a=>a.correct).length}/{anss.length} • Need 4/5
            </div>
          </>
        )}

        {mode==="assess"&&!isSelectStage&&(
          <>
            <div style={{background:C.ilt,borderRadius:10,padding:"20px 24px",marginBottom:14,textAlign:"center"}}>
              <div style={{fontSize:11,color:C.inf,fontWeight:700,marginBottom:6}}>
                PROBLEM {qi+1}/2 — {stage==="l3"?"Subtraction":"Division"}
              </div>
              <div style={{fontSize:40,fontWeight:900,color:C.inf,letterSpacing:3}}>{items[qi].q}</div>
              <div style={{fontSize:11,color:C.mut,marginTop:4}}>Both problems must be correct to advance</div>
            </div>
            <MicBtn label={items[qi].q} onAnswer={handleAnswer} type="calc"
              expected={items[qi].a} meta={{...meta,domain:"numeracy",stage}} lang="en-US" preferHausa={false}/>
          </>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ASSESSMENT ORCHESTRATOR
// ═══════════════════════════════════════════════════════
function AssessmentPage({ user }) {
  const [phase,setPhase]=useState("intro");
  const [type,setType]=useState("hausa");
  const litSamples=getLitSamples();
  const numSamples=getNumSamples();
  const [litS]=useState(()=>rnd(litSamples));
  const [numS]=useState(()=>rnd(numSamples));
  const [pupil,setPupil]=useState({
    name:user?.name||"",school:user?.school||"",
    gender:user?.gender||"M",age:user?.age||"",grade:user?.grade||""
  });
  const [res,setRes]=useState({listening:null,literacy:null,numeracy:null,english:null});
  const meta = { pupilId:user?.id||"guest", pupilName:pupil.name||"Guest" };

  function finish(extra={}) {
    const r={...res,...extra};
    const grp=l=>(["Beginner","Letter"].includes(l)?"BL":["Word","Paragraph"].includes(l)?"WP":"S");
    const rec={id:uid(),userId:user?.id||"guest",name:pupil.name||"Guest",
      school:pupil.school||"",gender:pupil.gender,age:pupil.age,grade:pupil.grade,
      location:user?.location||"",listeningLevel:r.listening||"Beginner",
      literacyLevel:r.literacy||"Beginner",numeracyLevel:r.numeracy||"Beginner",
      englishLevel:r.english||"",group:grp(r.literacy||"Beginner"),timestamp:Date.now()};
    sR([...gR(),rec]); setRes(rec); setPhase("done");
  }

  if (phase==="intro") return (
    <div style={{maxWidth:500,margin:"24px auto",padding:12}}>
      <div style={S.card}>
        <h2 style={{marginTop:0,fontSize:18}}>📝 Start Assessment</h2>
        <div style={{background:C.alt,borderRadius:8,padding:"9px 14px",marginBottom:12,fontSize:12,color:"#92400e"}}>
          Find a quiet space. Assess one child at a time. Call these "tasks" not a test.
        </div>
        <div style={{background:C.bg,borderRadius:8,padding:12,marginBottom:12}}>
          <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>Pupil Information</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            <div style={{gridColumn:"1/-1"}}>
              <label style={S.lbl}>Full Name</label>
              <input style={S.inp} value={pupil.name} onChange={e=>setPupil(p=>({...p,name:e.target.value}))} placeholder="Pupil name"/>
            </div>
            <div><label style={S.lbl}>School</label><input style={S.inp} value={pupil.school} onChange={e=>setPupil(p=>({...p,school:e.target.value}))} placeholder="School"/></div>
            <div><label style={S.lbl}>Gender</label>
              <select style={S.inp} value={pupil.gender} onChange={e=>setPupil(p=>({...p,gender:e.target.value}))}>
                <option value="M">Male</option><option value="F">Female</option>
              </select>
            </div>
            <div><label style={S.lbl}>Age</label><input style={S.inp} type="number" value={pupil.age} onChange={e=>setPupil(p=>({...p,age:e.target.value}))} placeholder="9"/></div>
            <div><label style={S.lbl}>Grade</label><input style={S.inp} value={pupil.grade} onChange={e=>setPupil(p=>({...p,grade:e.target.value}))} placeholder="P3"/></div>
          </div>
        </div>
        <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>Assessment Type:</div>
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
          {[["hausa","📖 Hausa Literacy",C.pri],["english","🇬🇧 English Reading",C.inf],["numeracy","🔢 Numeracy",C.acc],["listening","🎧 Listening",C.pur]].map(([t,l,col])=>(
            <button key={t} onClick={()=>setType(t)}
              style={{padding:"10px",borderRadius:10,border:`2px solid ${type===t?col:C.bdr}`,
                background:type===t?col+"22":"#fff",fontWeight:600,fontSize:13,cursor:"pointer",
                color:type===t?col:C.txt}}>{l}</button>
          ))}
        </div>
        <button style={{...S.btn(),width:"100%",padding:"12px",fontSize:15}} onClick={()=>setPhase("assess")}>Begin →</button>
      </div>
    </div>
  );

  if (phase==="assess") {
    if (type==="hausa")     return <HausaLit sample={litS} onDone={lv=>{setRes(r=>({...r,literacy:lv}));setPhase("partial");}} meta={meta}/>;
    if (type==="english")   return <EngReading onDone={lv=>{setRes(r=>({...r,english:lv}));setPhase("partial");}} meta={meta}/>;
    if (type==="numeracy")  return <NumeracyAssmt sample={numS} onDone={lv=>{finish({numeracy:lv});}} meta={meta}/>;
    if (type==="listening") return <ListeningAssmt onDone={lv=>{setRes(r=>({...r,listening:lv}));setPhase("partial");}} meta={meta}/>;
  }

  if (phase==="partial") {
    const justDone={hausa:res.literacy,english:res.english,listening:res.listening}[type];
    return(
      <div style={{maxWidth:480,margin:"32px auto",padding:12}}>
        <div style={{...S.card,textAlign:"center"}}>
          <div style={{fontSize:36,marginBottom:8}}>✅</div>
          <h3>{type.charAt(0).toUpperCase()+type.slice(1)} Assessment Done</h3>
          <div style={{background:C.lt,borderRadius:10,padding:"12px",margin:"12px 0",fontSize:18,fontWeight:700,color:C.pri}}>Level: {justDone}</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
            <button style={{...S.btn(C.inf),width:"100%"}} onClick={()=>{setType("numeracy");setPhase("assess");}}>Continue: Numeracy →</button>
            <button style={{...S.btn(C.suc),width:"100%"}} onClick={()=>finish()}>Save & Finish</button>
          </div>
        </div>
      </div>
    );
  }

  if (phase==="done"&&res.timestamp) {
    const gc=res.group==="BL"?[C.dan,C.dlt]:res.group==="WP"?[C.acc,C.alt]:[C.suc,C.slt];
    return(
      <div style={{maxWidth:480,margin:"32px auto",padding:12}}>
        <div style={S.card}>
          <div style={{textAlign:"center",marginBottom:16}}>
            <div style={{fontSize:42,marginBottom:6}}>🎉</div>
            <h2 style={{margin:"0 0 4px"}}>Assessment Complete!</h2>
            <p style={{color:C.mut,fontSize:12}}>{res.name} • {new Date(res.timestamp).toLocaleDateString()}</p>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8,marginBottom:12}}>
            {[["🎧",res.listeningLevel],["📖",res.literacyLevel],["🔢",res.numeracyLevel]].map(([ic,v])=>(
              <div key={ic} style={S.met}><div style={{fontSize:18,marginBottom:2}}>{ic}</div><div style={{fontWeight:700,fontSize:12}}>{v}</div></div>
            ))}
          </div>
          <div style={{background:gc[1],border:`1px solid ${gc[0]}`,borderRadius:12,padding:"14px 18px",textAlign:"center",marginBottom:12}}>
            <div style={{fontSize:11,color:gc[0],fontWeight:700,marginBottom:4}}>TaRL GROUP</div>
            <div style={{fontSize:34,fontWeight:800,color:gc[0]}}>{res.group}</div>
            <div style={{fontSize:12,color:gc[0]}}>{res.group==="BL"?"Below Level":res.group==="WP"?"Working towards Proficiency":"Story / Advanced"}</div>
          </div>
          <div style={{fontSize:12,color:C.t2,background:C.bg,borderRadius:8,padding:"10px 14px"}}>
            <strong>Recommendation:</strong> {res.group==="BL"?"Focus on letter recognition and phonics.":res.group==="WP"?"Practice reading sentences and short stories.":"Engage with comprehension and writing tasks."}
          </div>
          <button style={{...S.btn(),width:"100%",marginTop:12}} onClick={()=>setPhase("intro")}>Start Another Assessment</button>
        </div>
      </div>
    );
  }
  return null;
}

// ═══════════════════════════════════════════════════════
// DASHBOARD — fixed useEffect deps
// ═══════════════════════════════════════════════════════
function Dashboard({ user }) {
  const [results,setResults]=useState([]);
  const [tab,setTab]=useState("overview");
  const [predicting,setPredicting]=useState(null);
  const [preds,setPreds]=useState({});
  const scoreLit=l=>({Beginner:1,Letter:2,Word:3,Paragraph:4,Story:5,Comprehension:6}[l]||0);

  const userRole   = user?.role   || "";
  const userSchool = user?.school || "";

  useEffect(()=>{
    const r=gR();
    const f=["teacher","headteacher"].includes(userRole) ? r.filter(x=>x.school===userSchool) : r;
    setResults(f);
  },[userRole, userSchool]);

  const bias=useMemo(()=>{
    if(results.length<3)return[];
    const all=results.map(r=>scoreLit(r.literacyLevel));
    const oa=all.reduce((a,b)=>a+b,0)/all.length;
    const groups={};
    results.forEach(r=>{
      [{k:`Gender: ${r.gender}`,v:r.gender},{k:`Location: ${r.location}`,v:r.location}]
        .filter(x=>x.v)
        .forEach(({k})=>{if(!groups[k])groups[k]=[];groups[k].push(scoreLit(r.literacyLevel));});
    });
    return Object.entries(groups).filter(([,s])=>s.length>=2).map(([g,scores])=>{
      const avg=scores.reduce((a,b)=>a+b,0)/scores.length;
      const gap=((oa-avg)/oa)*100;
      return{group:g,avg:avg.toFixed(1),oa:oa.toFixed(1),gap:gap.toFixed(0),flagged:gap>=25};
    }).filter(x=>x.flagged);
  },[results]);

  function dropRisk(userId){
    const s=results.filter(r=>r.userId===userId).sort((a,b)=>a.timestamp-b.timestamp);
    const last=s.at(-1); if(!last)return 0;
    const days=(Date.now()-last.timestamp)/86400000;
    const trend=s.length>=2?scoreLit(s.at(-1).literacyLevel)-scoreLit(s[0].literacyLevel):0;
    let rsk=0;
    if(days>14)rsk+=40; else if(days>7)rsk+=20;
    if(trend<0)rsk+=30; else if(trend===0)rsk+=15;
    if(s.length<2)rsk+=15;
    return Math.min(rsk,100);
  }

  async function predict(userId){
    const sessions=results.filter(r=>r.userId===userId).sort((a,b)=>a.timestamp-b.timestamp);
    if(sessions.length<2){ return; }
    setPredicting(userId);
    const scores=sessions.map(s=>scoreLit(s.literacyLevel));
    const last=scores.at(-1),prev=scores.at(-2),trend=last-prev;
    const lvls=["","Beginner","Letter","Word","Paragraph","Story","Comprehension"];
    const predLit=lvls[Math.min(Math.max(last+(trend>0?1:trend<0?-1:0),1),6)];
    const trendLabel=trend>0?"improving":trend<0?"declining":"stable";
    const rec=trend>0?"Continue — progressing well!":trend<0?"Increase one-on-one support.":"Maintain with varied practice.";
    try{
      const r=await fetch("https://api.anthropic.com/v1/messages",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({model:"claude-sonnet-4-20250514",max_tokens:200,
          messages:[{role:"user",content:`TaRL learner sessions: ${JSON.stringify(sessions.map(s=>({date:new Date(s.timestamp).toLocaleDateString(),lit:s.literacyLevel,num:s.numeracyLevel})))}. Predict next level. JSON: {"predictedLit":"level","predictedNum":"level","trend":"improving/stable/declining","recommendation":"1 sentence"}`}]
        })
      });
      if(r.ok){
        const d=await r.json();
        const t=d.content?.map(b=>b.text||"").join("");
        const p=JSON.parse(t.replace(/```json|```/g,"").trim());
        setPreds(pp=>({...pp,[userId]:p})); setPredicting(null); return;
      }
    }catch(e){console.warn("predict:",e.message);}
    setPreds(pp=>({...pp,[userId]:{predictedLit:predLit,predictedNum:"",trend:trendLabel,recommendation:rec}}));
    setPredicting(null);
  }

  const grp={BL:results.filter(r=>r.group==="BL"),WP:results.filter(r=>r.group==="WP"),S:results.filter(r=>r.group==="S")};
  const uUsers=[...new Map(results.map(r=>[r.userId,r])).values()];

  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8}}>
        <h2 style={{margin:0}}>📊 Dashboard</h2>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {["overview","learners","groups","bias","predict"].map(t=>(
            <button key={t} style={{...S.btnO,background:tab===t?C.lt:undefined,color:tab===t?C.pri:undefined,borderColor:tab===t?C.pri:undefined,fontSize:12,padding:"6px 12px"}} onClick={()=>setTab(t)}>
              {t.charAt(0).toUpperCase()+t.slice(1)}
            </button>
          ))}
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(110px,1fr))",gap:8,marginBottom:14}}>
        {[["👥","Total",results.length,C.pri],["🔴","BL",grp.BL.length,C.dan],["🟡","WP",grp.WP.length,C.acc],["🟢","Story",grp.S.length,C.suc],["⚠️","Bias",bias.length,bias.length>0?C.dan:C.mut]].map(([ic,l,v,col])=>(
          <div key={l} style={S.met}><div style={{fontSize:16,marginBottom:2}}>{ic}</div><div style={{fontSize:24,fontWeight:800,color:col}}>{v}</div><div style={{fontSize:10,color:C.mut}}>{l}</div></div>
        ))}
      </div>

      {tab==="overview"&&(<div style={S.card}><h3 style={{marginTop:0}}>Recent Assessments</h3>
        {results.length===0?<p style={{color:C.mut,fontSize:13}}>No assessments yet.</p>:(
          <div style={{overflowX:"auto"}}>
            <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
              <thead><tr style={{background:C.bg}}>
                {["Name","School","Literacy","Numeracy","Group","Date"].map(h=><th key={h} style={{padding:"7px 10px",textAlign:"left",color:C.mut,fontWeight:600}}>{h}</th>)}
              </tr></thead>
              <tbody>{results.slice(-20).reverse().map(r=>(
                <tr key={r.id} style={{borderTop:`1px solid ${C.bdr}`}}>
                  <td style={{padding:"7px 10px",fontWeight:500}}>{r.name}</td>
                  <td style={{padding:"7px 10px",color:C.mut}}>{r.school||"—"}</td>
                  <td style={{padding:"7px 10px"}}>{r.literacyLevel}</td>
                  <td style={{padding:"7px 10px"}}>{r.numeracyLevel}</td>
                  <td style={{padding:"7px 10px"}}><Badge l={r.group} c={r.group==="BL"?C.dan:r.group==="WP"?"#92400e":C.suc} b={r.group==="BL"?C.dlt:r.group==="WP"?C.alt:C.slt}/></td>
                  <td style={{padding:"7px 10px",color:C.mut}}>{new Date(r.timestamp).toLocaleDateString()}</td>
                </tr>
              ))}</tbody>
            </table>
          </div>
        )}
      </div>)}

      {tab==="learners"&&(<div style={S.card}><h3 style={{marginTop:0}}>Learner Risk Profiles</h3>
        {uUsers.length===0?<p style={{color:C.mut,fontSize:13}}>No learners yet.</p>:uUsers.map(u=>{
          const r2=dropRisk(u.userId);
          return(<div key={u.userId} style={{border:`1px solid ${C.bdr}`,borderRadius:10,padding:"10px 14px",marginBottom:8,display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
            <div>
              <div style={{fontWeight:700}}>{u.name}</div>
              <div style={{fontSize:11,color:C.mut}}>{u.school}</div>
              <div style={{fontSize:12,marginTop:2}}>Lit: {u.literacyLevel} | Num: {u.numeracyLevel} <Badge l={u.group}/></div>
            </div>
            <div style={{textAlign:"center"}}>
              <div style={{fontSize:10,color:C.mut}}>Dropout Risk</div>
              <div style={{fontWeight:800,fontSize:20,color:r2>60?C.dan:r2>30?C.acc:C.suc}}>{r2}%</div>
            </div>
          </div>);
        })}
      </div>)}

      {tab==="groups"&&(<div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:10}}>
        {[["BL","Below Level",C.dan,C.dlt],["WP","At Level",C.acc,C.alt],["S","Advanced",C.suc,C.slt]].map(([g,n,col,bg])=>(
          <div key={g} style={{...S.card,borderTop:`4px solid ${col}`}}>
            <div style={{fontWeight:800,fontSize:20,color:col}}>{g}</div>
            <div style={{fontSize:11,color:C.mut,marginBottom:8}}>{n} — {grp[g].length}</div>
            {grp[g].slice(-6).map(r=><div key={r.id} style={{display:"flex",justifyContent:"space-between",borderTop:`1px solid ${C.bdr}`,padding:"4px 0",fontSize:11}}><span>{r.name}</span><span style={{color:C.mut}}>{r.literacyLevel}</span></div>)}
          </div>
        ))}
      </div>)}

      {tab==="bias"&&(<div style={S.card}><h3 style={{marginTop:0}}>⚖️ Bias Detection</h3>
        <p style={{fontSize:12,color:C.t2,marginBottom:10}}>Groups scoring ≥25% below overall. Requires ≥3 assessments.</p>
        {bias.length===0?<div style={{background:C.slt,borderRadius:8,padding:"10px 14px",color:C.suc,fontSize:13}}>✅ No significant bias detected.</div>
          :bias.map(b=>(<div key={b.group} style={{background:C.dlt,border:`1px solid ${C.dan}`,borderRadius:8,padding:"10px 14px",marginBottom:8}}>
            <div style={{fontWeight:700,color:C.dan}}>⚠️ {b.group}</div>
            <div style={{fontSize:12,color:C.dan}}>Avg: {b.avg} vs overall {b.oa} — {b.gap}% below</div>
            <div style={{fontSize:11,color:C.mut,marginTop:4}}>Recommend targeted intervention.</div>
          </div>))}
      </div>)}

      {tab==="predict"&&(<div style={S.card}><h3 style={{marginTop:0}}>🔮 Progress Prediction</h3>
        {uUsers.length===0?<p style={{color:C.mut}}>No learners yet.</p>:uUsers.map(u=>{
          const sessions=results.filter(r=>r.userId===u.userId);
          const pred=preds[u.userId];
          return(<div key={u.userId} style={{border:`1px solid ${C.bdr}`,borderRadius:10,padding:"12px 14px",marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:8}}>
              <div>
                <div style={{fontWeight:700}}>{u.name}</div>
                <div style={{fontSize:11,color:C.mut}}>{sessions.length} session(s) • Last: {u.literacyLevel}</div>
                {pred&&(<div style={{fontSize:12,marginTop:6,background:C.lt,borderRadius:8,padding:"8px 12px"}}>
                  <div>📈 Predicted Lit: <strong>{pred.predictedLit}</strong> | Num: <strong>{pred.predictedNum||"—"}</strong></div>
                  <div>Trend: <Badge l={pred.trend} c={pred.trend==="improving"?C.suc:pred.trend==="declining"?C.dan:C.mut} b={pred.trend==="improving"?C.slt:pred.trend==="declining"?C.dlt:C.bg}/></div>
                  <div style={{marginTop:4,fontSize:11,color:C.t2}}>💡 {pred.recommendation}</div>
                </div>)}
              </div>
              <button style={{...S.btn(C.inf),fontSize:12,padding:"6px 12px"}}
                onClick={()=>predict(u.userId)}
                disabled={predicting===u.userId||sessions.length<2}>
                {predicting===u.userId?<Spin/>:"Predict"}
              </button>
            </div>
          </div>);
        })}
      </div>)}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// MESSAGING
// ═══════════════════════════════════════════════════════
function Messaging({ user }) {
  const [tab,setTab]=useState("inbox");
  const [compose,setCompose]=useState(false);
  const [nm,setNm]=useState({to:"",subject:"",body:""});
  const [na,setNa]=useState({title:"",body:"",audience:"myschool"});
  const [msgs,setMsgs]=useState(gMsg());
  const [anns,setAnns]=useState(gAnn());
  const allUsers=gU().filter(u=>u.id!==user.id);
  const inbox=msgs.filter(m=>m.to===user.id);
  const sent=msgs.filter(m=>m.from===user.id);
  const canAnn=["superadmin","admin","headteacher","teacher"].includes(user.role);
  const myAnns=anns.filter(a=>{
    if(a.audience==="all")return true;
    if(a.audience==="myschool")return a.fromSchool===user.school||user.role==="superadmin";
    if(a.audience==="mypupils")return a.fromId===user.id;
    return false;
  });
  function send(){
    const m={id:uid(),from:user.id,fromName:user.name,to:nm.to,subject:nm.subject,body:nm.body,ts:Date.now(),read:false};
    const all=[...gMsg(),m]; sMsg(all); setMsgs(all); setCompose(false); setNm({to:"",subject:"",body:""});
  }
  function sendAnn(){
    const a={id:uid(),fromId:user.id,fromName:user.name,fromRole:user.role,fromSchool:user.school,title:na.title,body:na.body,audience:na.audience,ts:Date.now()};
    const all=[...gAnn(),a]; sAnn(all); setAnns(all); setNa({title:"",body:"",audience:"myschool"});
  }
  function markRead(id){const all=gMsg().map(m=>m.id===id?{...m,read:true}:m);sMsg(all);setMsgs(all);}
  return(
    <div style={{maxWidth:700,margin:"0 auto",padding:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8}}>
        <h2 style={{margin:0}}>💬 Messages</h2>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {["inbox","sent","announcements"].map(t=>(<button key={t}
            style={{...S.btnO,background:tab===t?C.lt:undefined,color:tab===t?C.pri:undefined,borderColor:tab===t?C.pri:undefined,fontSize:12}} onClick={()=>setTab(t)}>
            {t.charAt(0).toUpperCase()+t.slice(1)}
            {t==="inbox"&&inbox.filter(m=>!m.read).length>0&&<span style={{marginLeft:4,background:C.dan,color:"#fff",borderRadius:"50%",fontSize:10,padding:"1px 5px"}}>{inbox.filter(m=>!m.read).length}</span>}
          </button>))}
          <button style={{...S.btn(),fontSize:12,padding:"6px 12px"}} onClick={()=>setCompose(c=>!c)}>
            {compose?"✕ Close":"✉ New Message"}
          </button>
        </div>
      </div>

      {compose&&(<div style={{...S.card,marginBottom:12,border:`1px solid ${C.pri}`,background:C.lt}}>
        <h3 style={{marginTop:0,fontSize:15}}>New Message</h3>
        <label style={S.lbl}>To</label>
        <select style={{...S.inp,marginBottom:8}} value={nm.to} onChange={e=>setNm(m=>({...m,to:e.target.value}))}>
          <option value="">-- Select recipient --</option>
          {allUsers.map(u=><option key={u.id} value={u.id}>{u.name} ({RL[u.role]})</option>)}
        </select>
        <label style={S.lbl}>Subject</label>
        <input style={{...S.inp,marginBottom:8}} value={nm.subject} onChange={e=>setNm(m=>({...m,subject:e.target.value}))} placeholder="(optional)"/>
        <label style={S.lbl}>Message</label>
        <textarea style={{...S.inp,height:90,resize:"vertical",marginBottom:10}} value={nm.body} onChange={e=>setNm(m=>({...m,body:e.target.value}))} placeholder="Type your message..."/>
        <button style={S.btn()} onClick={send} disabled={!nm.to||!nm.body.trim()}>Send Message</button>
      </div>)}

      {tab==="inbox"&&(<div style={S.card}><h3 style={{marginTop:0}}>Inbox ({inbox.length})</h3>
        {inbox.length===0?<p style={{color:C.mut,fontSize:13}}>No messages.</p>:inbox.slice().reverse().map(m=>(
          <div key={m.id} onClick={()=>markRead(m.id)} style={{borderBottom:`1px solid ${C.bdr}`,padding:"10px 0",cursor:"pointer",background:m.read?"transparent":C.lt,borderRadius:8,paddingLeft:m.read?0:8,marginBottom:4}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontWeight:m.read?400:700,fontSize:13}}>{m.fromName}</span><span style={{fontSize:11,color:C.mut}}>{new Date(m.ts).toLocaleDateString()}</span></div>
            <div style={{fontSize:12,color:C.t2,fontStyle:"italic",marginBottom:2}}>{m.subject}</div>
            <div style={{fontSize:12,color:C.mut}}>{m.body.slice(0,120)}{m.body.length>120?"...":""}</div>
          </div>
        ))}
      </div>)}

      {tab==="sent"&&(<div style={S.card}><h3 style={{marginTop:0}}>Sent</h3>
        {sent.length===0?<p style={{color:C.mut,fontSize:13}}>No sent messages.</p>:sent.slice().reverse().map(m=>(
          <div key={m.id} style={{borderBottom:`1px solid ${C.bdr}`,padding:"10px 0"}}>
            <div style={{display:"flex",justifyContent:"space-between"}}><span style={{fontWeight:600,fontSize:13}}>To: {allUsers.find(u=>u.id===m.to)?.name||m.to}</span><span style={{fontSize:11,color:C.mut}}>{new Date(m.ts).toLocaleDateString()}</span></div>
            <div style={{fontSize:12,color:C.t2,fontStyle:"italic"}}>{m.subject}</div>
            <div style={{fontSize:12,color:C.mut,marginTop:2}}>{m.body.slice(0,100)}...</div>
          </div>
        ))}
      </div>)}

      {tab==="announcements"&&(<>
        {canAnn&&(<div style={{...S.card,marginBottom:12,border:`1px solid ${C.pri}`}}>
          <h3 style={{marginTop:0,fontSize:15}}>📢 Post Announcement</h3>
          <label style={S.lbl}>Title</label><input style={{...S.inp,marginBottom:8}} value={na.title} onChange={e=>setNa(a=>({...a,title:e.target.value}))} placeholder="Title"/>
          <label style={S.lbl}>Message</label><textarea style={{...S.inp,height:80,resize:"vertical",marginBottom:8}} value={na.body} onChange={e=>setNa(a=>({...a,body:e.target.value}))} placeholder="Announcement..."/>
          <label style={S.lbl}>Audience</label>
          <select style={{...S.inp,marginBottom:10}} value={na.audience} onChange={e=>setNa(a=>({...a,audience:e.target.value}))}>
            {(user.role==="superadmin"||user.role==="admin")&&<option value="all">All Users</option>}
            <option value="myschool">My School</option>
            {user.role==="teacher"&&<option value="mypupils">My Pupils Only</option>}
          </select>
          <button style={S.btn()} onClick={sendAnn} disabled={!na.body.trim()}>Post</button>
        </div>)}
        <div style={S.card}><h3 style={{marginTop:0}}>Announcements ({myAnns.length})</h3>
          {myAnns.length===0?<p style={{color:C.mut,fontSize:13}}>No announcements.</p>:myAnns.slice().reverse().map(a=>(
            <div key={a.id} style={{borderBottom:`1px solid ${C.bdr}`,padding:"12px 0"}}>
              <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap"}}><span style={{fontWeight:700,fontSize:14}}>{a.title}</span><span style={{fontSize:11,color:C.mut}}>{new Date(a.ts).toLocaleDateString()}</span></div>
              <div style={{fontSize:11,color:C.t2,marginBottom:4}}>By {a.fromName} ({RL[a.fromRole]}) → <Badge l={a.audience} c={C.inf} b={C.ilt}/></div>
              <div style={{fontSize:13,lineHeight:1.6,whiteSpace:"pre-wrap"}}>{a.body}</div>
            </div>
          ))}
        </div>
      </>)}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// AI CHAT
// ═══════════════════════════════════════════════════════
function ChatBot({ user }) {
  const [msgs,setMsgs]=useState([{role:"assistant",content:`👋 Sannu! I'm TaRL v5 Assistant.\n\nNew in v5:\n• 🎙 Vosk WASM Hausa speech (offline) + Chrome fallback\n• Select-5 only for letters, words, 1-digit, 2-digit\n• Full sample management for admins\n• Certport-style letter↔capital & word↔picture (one at a time)\n• Answer review & model training\n\nAsk anything about TaRL methodology or system features.`}]);
  const [inp,setInp]=useState("");
  const [loading,setLoading]=useState(false);
  const [trainMode,setTrainMode]=useState(false);
  const [tq,setTq]=useState(""); const [ta,setTa]=useState("");
  const bottomRef=useRef(null);
  useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:"smooth"});},[msgs]);

  async function send(text){
    const msg=(text||inp).trim(); if(!msg||loading)return;
    const um={role:"user",content:msg};
    setMsgs(m=>[...m,um]); setInp(""); setLoading(true);
    const history=msgs.slice(-6).map(m=>({role:m.role,content:m.content}));
    const reply=await AI.smart(msg,history);
    setMsgs(m=>[...m,{role:"assistant",content:reply}]); setLoading(false);
  }
  function addTrain(){
    if(!tq.trim()||!ta.trim())return;
    AI.addTrain(tq,ta); AI.reload();
    setTq(""); setTa(""); setTrainMode(false);
    setMsgs(m=>[...m,{role:"assistant",content:`✅ Training added! I'll now answer questions about "${tq}" using your custom response.`}]);
  }

  const quickQs=["What is TaRL?","Explain Select-5 v5 rule","How does Vosk speech work?","How to add a custom sample?","How to review pupil answers?","Explain BL/WP/S groups","Assessment do's and don'ts"];
  return(
    <div style={{maxWidth:660,margin:"0 auto",padding:12,display:"flex",flexDirection:"column",height:"calc(100vh - 70px)"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
        <div>
          <h2 style={{margin:0,fontSize:16}}>🤖 TaRL AI Assistant v5</h2>
          <div style={{fontSize:11,color:C.mut}}>Offline-first • {gTr().length} custom examples</div>
        </div>
        {["superadmin","admin"].includes(user?.role)&&(
          <button style={{...S.btn(C.pur),fontSize:11,padding:"5px 10px"}} onClick={()=>setTrainMode(t=>!t)}>
            {trainMode?"✕ Cancel":"🧠 Train AI"}
          </button>
        )}
      </div>
      {trainMode&&(<div style={{...S.card,marginBottom:8,border:`1px solid ${C.pur}`,background:C.plt}}>
        <div style={{fontWeight:700,fontSize:13,marginBottom:8}}>Add Training Data</div>
        <label style={S.lbl}>Question / trigger phrase</label>
        <input style={{...S.inp,marginBottom:6}} value={tq} onChange={e=>setTq(e.target.value)} placeholder="e.g. how many pupils are in BL group"/>
        <label style={S.lbl}>Answer to give</label>
        <textarea style={{...S.inp,height:70,resize:"vertical",marginBottom:8}} value={ta} onChange={e=>setTa(e.target.value)} placeholder="The correct answer..."/>
        <button style={S.btn(C.pur)} onClick={addTrain} disabled={!tq.trim()||!ta.trim()}>Add Training</button>
      </div>)}
      <div style={{flex:1,overflowY:"auto",border:`1px solid ${C.bdr}`,borderRadius:12,padding:12,background:C.card,marginBottom:8}}>
        {msgs.map((m,i)=>(<div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start",marginBottom:10}}>
          <div style={{maxWidth:"82%",padding:"9px 13px",borderRadius:12,fontSize:13,lineHeight:1.7,background:m.role==="user"?C.pri:C.bg,color:m.role==="user"?"#fff":C.txt,borderBottomRightRadius:m.role==="user"?3:12,borderBottomLeftRadius:m.role==="assistant"?3:12,whiteSpace:"pre-wrap"}}>{m.content}</div>
        </div>))}
        {loading&&(<div style={{display:"flex",gap:4,padding:"9px 13px",borderRadius:12,background:C.bg,width:"fit-content"}}>
          {[0,1,2].map(i=><div key={i} style={{width:6,height:6,borderRadius:"50%",background:C.mut,animation:`bounce .8s ${i*.2}s infinite`}}/>)}
        </div>)}
        <div ref={bottomRef}/>
      </div>
      <div style={{display:"flex",gap:8,marginBottom:6}}>
        <input style={{...S.inp,flex:1}} value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&send()} placeholder="Ask anything about TaRL v5..."/>
        <button style={S.btn()} onClick={()=>send()} disabled={loading||!inp.trim()}>Send</button>
      </div>
      <div style={{display:"flex",flexWrap:"wrap",gap:4}}>
        {quickQs.map(q=><button key={q} style={{...S.btnO,fontSize:10,padding:"3px 8px"}} onClick={()=>send(q)}>{q}</button>)}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// SAMPLE MANAGER — uses useConfirm instead of window.confirm
// ═══════════════════════════════════════════════════════
function SampleManager({ user }) {
  const [confirmDialog, askConfirm] = useConfirm();
  const [samples,setSamples]=useState(gSam());
  const [showForm,setShowForm]=useState(false);
  const [editId,setEditId]=useState(null);
  const [filterType,setFilterType]=useState("all");
  const [filterStatus,setFilterStatus]=useState("active");
  const [msgText,setMsgText]=useState("");

  const emptyForm={
    type:"literacy",name:"",description:"",
    harafi:"",kalmomi:"",sakin:"",labari:"",comp0q:"",comp0a:"",comp1q:"",comp1a:"",
    l1:"",l2:"",l3_0q:"",l3_0a:"",l3_1q:"",l3_1a:"",l4_0q:"",l4_0a:"",l4_1q:"",l4_1a:"",
    engLetterCount:"8",engWords:"cat,dog,bag,book,pen,tree,fish,cup,bed,fan,car,hat",
    engYNScene:"",engYNQ0:"",engYNA0:"Yes",engYNQ1:"",engYNA1:"Yes",engYNQ2:"",engYNA2:"No",engYNQ3:"",engYNA3:"Yes",engYNQ4:"",engYNA4:"Yes",
    lisP1_0:"",lisP1_0e:"",lisP1_1:"",lisP1_1e:"",
    lisP2_0:"",lisP2_0e:"",lisP2_1:"",lisP2_1e:"",lisP2_2:"",lisP2_2e:"",
    lisP3_0:"",lisP3_0e:"",lisP3_1:"",lisP3_1e:"",lisP3_2:"",lisP3_2e:""
  };
  const [f,setF]=useState({...emptyForm});
  const fld=k=>e=>setF(p=>({...p,[k]:typeof e==="string"?e:e.target.value}));
  function flash(m){setMsgText(m);setTimeout(()=>setMsgText(""),3000);}

  function buildSample() {
    const base={id:editId||uid(),type:f.type,name:f.name,description:f.description,status:"active",createdAt:Date.now(),createdBy:user.id};
    if(f.type==="literacy") return{...base,harafi:f.harafi.split(",").map(x=>x.trim()).filter(Boolean),kalmomi:f.kalmomi.split(",").map(x=>x.trim()).filter(Boolean),sakin:f.sakin.split("\n").map(x=>x.trim()).filter(Boolean),labari:f.labari,comp:[{q:f.comp0q,a:f.comp0a},{q:f.comp1q,a:f.comp1a}]};
    if(f.type==="numeracy") return{...base,l1:f.l1.split(",").map(x=>x.trim()).filter(Boolean),l2:f.l2.split(",").map(x=>x.trim()).filter(Boolean),l3:[{q:f.l3_0q,a:f.l3_0a},{q:f.l3_1q,a:f.l3_1a}],l4:[{q:f.l4_0q,a:f.l4_0a},{q:f.l4_1q,a:f.l4_1a}]};
    if(f.type==="english") return{...base,letterCount:parseInt(f.engLetterCount)||8,words:f.engWords.split(",").map(x=>x.trim()).filter(Boolean),yesnoScene:f.engYNScene,yesnoQs:[0,1,2,3,4].map(i=>({q:f[`engYNQ${i}`],a:f[`engYNA${i}`]}))};
    if(f.type==="listening") return{...base,p1:[0,1].map(i=>({prompt:f[`lisP1_${i}`],exp:f[`lisP1_${i}e`].split(",").map(x=>x.trim()).filter(Boolean)})),p2:[0,1,2].map(i=>({prompt:f[`lisP2_${i}`],exp:f[`lisP2_${i}e`].split(",").map(x=>x.trim()).filter(Boolean)})),p3:[0,1,2].map(i=>({prompt:f[`lisP3_${i}`],exp:f[`lisP3_${i}e`].split(",").map(x=>x.trim()).filter(Boolean)}))};
    return base;
  }

  function validateForm() {
    if(!f.name.trim()) return "Sample name is required.";
    if(f.type==="literacy"){
      if(!f.harafi||f.harafi.split(",").filter(Boolean).length<5) return "Need at least 5 letters.";
      if(!f.kalmomi||f.kalmomi.split(",").filter(Boolean).length<5) return "Need at least 5 words.";
      if(!f.sakin||f.sakin.split("\n").filter(Boolean).length<2) return "Need at least 2 sentences.";
      if(!f.labari) return "Story text is required.";
      if(!f.comp0q||!f.comp0a||!f.comp1q||!f.comp1a) return "Both comprehension Q&As required.";
    }
    if(f.type==="numeracy"){
      if(!f.l1||f.l1.split(",").filter(Boolean).length<5) return "Need at least 5 single-digit numbers.";
      if(!f.l2||f.l2.split(",").filter(Boolean).length<5) return "Need at least 5 two-digit numbers.";
      if(!f.l3_0q||!f.l3_0a||!f.l3_1q||!f.l3_1a) return "Both subtraction problems required.";
      if(!f.l4_0q||!f.l4_0a||!f.l4_1q||!f.l4_1a) return "Both division problems required.";
    }
    return null;
  }

  function saveSample(){
    const err=validateForm(); if(err){flash("⚠ "+err);return;}
    const s=buildSample();
    const all=editId?gSam().map(x=>x.id===editId?s:x):[...gSam(),s];
    sSam(all); setSamples(all); setShowForm(false); setEditId(null); setF({...emptyForm});
    flash(editId?"✓ Sample updated.":"✓ Sample created.");
  }

  async function deleteSample(id){
    const ok=await askConfirm("Delete this sample permanently?");
    if(!ok)return;
    const all=gSam().filter(s=>s.id!==id); sSam(all); setSamples(all); flash("Deleted.");
  }

  function toggleArchive(id){
    const all=gSam().map(s=>s.id===id?{...s,status:s.status==="archived"?"active":"archived"}:s);
    sSam(all); setSamples(all); flash("Status updated.");
  }

  function editSample(s){
    const ef={...emptyForm,type:s.type,name:s.name||"",description:s.description||""};
    if(s.type==="literacy"){ef.harafi=(s.harafi||[]).join(",");ef.kalmomi=(s.kalmomi||[]).join(",");ef.sakin=(s.sakin||[]).join("\n");ef.labari=s.labari||"";ef.comp0q=s.comp?.[0]?.q||"";ef.comp0a=s.comp?.[0]?.a||"";ef.comp1q=s.comp?.[1]?.q||"";ef.comp1a=s.comp?.[1]?.a||"";}
    if(s.type==="numeracy"){ef.l1=(s.l1||[]).join(",");ef.l2=(s.l2||[]).join(",");ef.l3_0q=s.l3?.[0]?.q||"";ef.l3_0a=s.l3?.[0]?.a||"";ef.l3_1q=s.l3?.[1]?.q||"";ef.l3_1a=s.l3?.[1]?.a||"";ef.l4_0q=s.l4?.[0]?.q||"";ef.l4_0a=s.l4?.[0]?.a||"";ef.l4_1q=s.l4?.[1]?.q||"";ef.l4_1a=s.l4?.[1]?.a||"";}
    setF(ef); setEditId(s.id); setShowForm(true); window.scrollTo(0,0);
  }

  const allDisplayed=[
    ...LIT_BUILTIN.map(s=>({...s,type:"literacy",status:"active",builtin:true})),
    ...NUM_BUILTIN.map(s=>({...s,type:"numeracy",status:"active",builtin:true})),
    ...samples
  ].filter(s=>(filterType==="all"||s.type===filterType)&&(filterStatus==="all"||s.status===filterStatus||(filterStatus==="active"&&s.builtin)));
  const typeColors={literacy:[C.pri,C.lt],numeracy:[C.inf,C.ilt],english:[C.pur,C.plt],listening:[C.pur,C.plt]};

  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:12}}>
      {confirmDialog}
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8}}>
        <h2 style={{margin:0}}>📋 Sample Management</h2>
        <button style={{...S.btn(),fontSize:13}} onClick={()=>{setShowForm(s=>!s);setEditId(null);setF({...emptyForm});}}>
          {showForm?"✕ Close Form":"+ New Sample"}
        </button>
      </div>
      {msgText&&<div style={{background:msgText.startsWith("⚠")?C.alt:C.slt,borderRadius:8,padding:"9px 14px",marginBottom:10,color:msgText.startsWith("⚠")?"#92400e":C.suc,fontSize:13}}>{msgText}</div>}

      {showForm&&(
        <div style={{...S.card,marginBottom:16,border:`1px solid ${C.pri}`,background:"#f0fdf4"}}>
          <h3 style={{marginTop:0,fontSize:15,color:C.pri}}>{editId?"✏️ Edit Sample":"➕ New Assessment Sample"}</h3>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:14}}>
            {[["literacy","📖 Hausa Literacy"],["numeracy","🔢 Numeracy"],["english","🇬🇧 English"],["listening","🎧 Listening"]].map(([t,l])=>(
              <button key={t} onClick={()=>setF(p=>({...p,type:t}))} style={{padding:"8px",borderRadius:8,border:`2px solid ${f.type===t?C.pri:C.bdr}`,background:f.type===t?C.lt:"#fff",fontWeight:600,fontSize:12,cursor:"pointer",color:f.type===t?C.pri:C.txt}}>{l}</button>
            ))}
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}}>
            <div style={{gridColumn:"1/-1"}}><label style={S.lbl}>Sample Name *</label><input style={S.inp} value={f.name} onChange={fld("name")} placeholder="e.g. Sample 4 — Rural Communities"/></div>
            <div style={{gridColumn:"1/-1"}}><label style={S.lbl}>Description</label><input style={S.inp} value={f.description} onChange={fld("description")} placeholder="Short description"/></div>
          </div>
          {f.type==="literacy"&&(<div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}><label style={{...S.lbl,color:C.pri}}>Harafi (Letters, comma-separated, min 5)</label><input style={S.inp} value={f.harafi} onChange={fld("harafi")} placeholder="k, b, t, z, s, d, m, h, n, l"/></div>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}><label style={{...S.lbl,color:C.pri}}>Kalmomi (Words, comma-separated, min 5)</label><input style={S.inp} value={f.kalmomi} onChange={fld("kalmomi")} placeholder="jaka, kifi, alewa, taga, nama"/></div>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}><label style={{...S.lbl,color:C.pri}}>Sakin Layi (Sentences, one per line)</label><textarea style={{...S.inp,height:80,resize:"vertical"}} value={f.sakin} onChange={fld("sakin")} placeholder={"Yara suna wasa.\nBa kullum akan yi wasa ba."}/></div>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}><label style={{...S.lbl,color:C.pri}}>Labari (Story)</label><textarea style={{...S.inp,height:100,resize:"vertical"}} value={f.labari} onChange={fld("labari")} placeholder="Wata rana Gizo ya tafi kasuwa..."/></div>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}>
              <label style={{...S.lbl,color:C.pri}}>Comprehension Questions (2)</label>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:8}}>
                <div><label style={S.lbl}>Q1</label><input style={S.inp} value={f.comp0q} onChange={fld("comp0q")}/></div>
                <div><label style={S.lbl}>Answer 1</label><input style={S.inp} value={f.comp0a} onChange={fld("comp0a")}/></div>
                <div><label style={S.lbl}>Q2</label><input style={S.inp} value={f.comp1q} onChange={fld("comp1q")}/></div>
                <div><label style={S.lbl}>Answer 2</label><input style={S.inp} value={f.comp1a} onChange={fld("comp1a")}/></div>
              </div>
            </div>
          </div>)}
          {f.type==="numeracy"&&(<div style={{display:"flex",flexDirection:"column",gap:12}}>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}><label style={{...S.lbl,color:C.inf}}>1-Digit Numbers (comma-separated, min 5)</label><input style={S.inp} value={f.l1} onChange={fld("l1")} placeholder="1, 4, 3, 7, 6, 9, 5, 2"/></div>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}><label style={{...S.lbl,color:C.inf}}>2-Digit Numbers (comma-separated, min 5)</label><input style={S.inp} value={f.l2} onChange={fld("l2")} placeholder="51, 60, 37, 65, 26"/></div>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}>
              <label style={{...S.lbl,color:C.inf}}>Subtraction Problems (shown directly, no selection)</label>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:8}}>
                <div><label style={S.lbl}>Problem 1</label><input style={S.inp} value={f.l3_0q} onChange={fld("l3_0q")} placeholder="82 - 64"/></div>
                <div><label style={S.lbl}>Answer</label><input style={S.inp} value={f.l3_0a} onChange={fld("l3_0a")} placeholder="18"/></div>
                <div><label style={S.lbl}>Problem 2</label><input style={S.inp} value={f.l3_1q} onChange={fld("l3_1q")} placeholder="51 - 28"/></div>
                <div><label style={S.lbl}>Answer</label><input style={S.inp} value={f.l3_1a} onChange={fld("l3_1a")} placeholder="23"/></div>
              </div>
            </div>
            <div style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}>
              <label style={{...S.lbl,color:C.inf}}>Division Problems (shown directly, no selection)</label>
              <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:8}}>
                <div><label style={S.lbl}>Problem 1</label><input style={S.inp} value={f.l4_0q} onChange={fld("l4_0q")} placeholder="89 ÷ 7"/></div>
                <div><label style={S.lbl}>Answer</label><input style={S.inp} value={f.l4_0a} onChange={fld("l4_0a")} placeholder="12 r5"/></div>
                <div><label style={S.lbl}>Problem 2</label><input style={S.inp} value={f.l4_1q} onChange={fld("l4_1q")} placeholder="82 ÷ 6"/></div>
                <div><label style={S.lbl}>Answer</label><input style={S.inp} value={f.l4_1a} onChange={fld("l4_1a")} placeholder="13 r4"/></div>
              </div>
            </div>
          </div>)}
          {f.type==="listening"&&(<div style={{display:"flex",flexDirection:"column",gap:12}}>
            {[["p1","Part 1: Greetings",[0,1]],["p2","Part 2: Personal Questions",[0,1,2]],["p3","Part 3: Extended Speaking",[0,1,2]]].map(([pt,label,idxs])=>(
              <div key={pt} style={{background:"#fff",borderRadius:8,padding:"10px 12px",border:`1px solid ${C.bdr}`}}>
                <label style={{...S.lbl,color:C.pur}}>{label}</label>
                {idxs.map(i=>{
                  const capPt=pt.charAt(0).toUpperCase()+pt.slice(1);
                  return(<div key={i} style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:8,marginBottom:6}}>
                    <input style={S.inp} value={f[`lis${capPt}_${i}`]||""} onChange={fld(`lis${capPt}_${i}`)} placeholder={`Question ${i+1}`}/>
                    <input style={S.inp} value={f[`lis${capPt}_${i}e`]||""} onChange={fld(`lis${capPt}_${i}e`)} placeholder="Expected keywords (comma-separated)"/>
                  </div>);
                })}
              </div>
            ))}
          </div>)}
          <div style={{display:"flex",gap:8,marginTop:14}}>
            <button style={S.btn()} onClick={saveSample}>💾 {editId?"Update":"Save"}</button>
            <button style={S.btnO} onClick={()=>{setShowForm(false);setEditId(null);setF({...emptyForm});}}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{display:"flex",gap:6,marginBottom:12,flexWrap:"wrap"}}>
        {[["all","All Types"],["literacy","📖 Literacy"],["numeracy","🔢 Numeracy"],["english","🇬🇧 English"],["listening","🎧 Listening"]].map(([v,l])=>(
          <button key={v} style={{...S.btnO,background:filterType===v?C.lt:undefined,color:filterType===v?C.pri:undefined,borderColor:filterType===v?C.pri:undefined,fontSize:12}} onClick={()=>setFilterType(v)}>{l}</button>
        ))}
        <button style={{...S.btnO,marginLeft:"auto",fontSize:12,background:filterStatus==="archived"?C.alt:undefined}} onClick={()=>setFilterStatus(s=>s==="archived"?"active":"archived")}>
          {filterStatus==="archived"?"Show Active":"Show Archived"}
        </button>
      </div>

      <div style={S.card}>
        <h3 style={{marginTop:0}}>Samples ({allDisplayed.length})</h3>
        <div style={{display:"flex",flexDirection:"column",gap:8}}>
          {allDisplayed.map(s=>{
            const [tc,tb]=typeColors[s.type]||[C.pri,C.lt];
            return(
              <div key={s.id} style={{border:`1px solid ${C.bdr}`,borderRadius:10,padding:"12px 14px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",flexWrap:"wrap",gap:8,background:s.status==="archived"?"#fafafa":"#fff",opacity:s.status==="archived"?.7:1}}>
                <div style={{flex:1}}>
                  <div style={{display:"flex",gap:6,alignItems:"center",flexWrap:"wrap",marginBottom:4}}>
                    <Badge l={s.type.toUpperCase()} c={tc} b={tb}/>
                    {s.builtin&&<Badge l="BUILT-IN" c={C.mut} b={C.bg}/>}
                    {s.status==="archived"&&<Badge l="ARCHIVED" c="#92400e" b={C.alt}/>}
                    <span style={{fontWeight:700,fontSize:14}}>{s.name||`Sample #${s.sNo||s.id.slice(-4)}`}</span>
                  </div>
                  {s.description&&<div style={{fontSize:12,color:C.t2,marginBottom:4}}>{s.description}</div>}
                  {s.type==="literacy"&&<div style={{fontSize:11,color:C.mut}}>Letters: {(s.harafi||[]).slice(0,5).join(", ")}... • Words: {(s.kalmomi||[]).slice(0,4).join(", ")}...</div>}
                  {s.type==="numeracy"&&<div style={{fontSize:11,color:C.mut}}>1-digit: {(s.l1||[]).slice(0,5).join(", ")} • 2-digit: {(s.l2||[]).slice(0,4).join(", ")}</div>}
                </div>
                {!s.builtin&&(
                  <div style={{display:"flex",gap:4}}>
                    <button style={{...S.btn(C.inf),fontSize:11,padding:"4px 9px"}} onClick={()=>editSample(s)}>Edit</button>
                    <button style={{...S.btn(s.status==="archived"?C.suc:C.acc,"#fff"),fontSize:11,padding:"4px 9px"}} onClick={()=>toggleArchive(s.id)}>
                      {s.status==="archived"?"Restore":"Archive"}
                    </button>
                    <button style={{...S.btn(C.dan),fontSize:11,padding:"4px 9px"}} onClick={()=>deleteSample(s.id)}>Delete</button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ANSWER RECORDS — uses useConfirm, fixed unused deleteRecord
// ═══════════════════════════════════════════════════════
function AnswerRecords({ user }) {
  const [records,setRecords]=useState(gAns());
  const [approved,setApproved]=useState(gAppr());
  const [filter,setFilter]=useState({domain:"all",correct:"all",search:""});
  const [msgText,setMsgText]=useState("");
  function flash(m){setMsgText(m);setTimeout(()=>setMsgText(""),3000);}

  function approveVariant(rec) {
    const variant={id:uid(),question:rec.question,type:rec.type,expected:rec.expected,
      variant:rec.answer,approvedBy:user.id,approvedAt:Date.now()};
    const all=[...gAppr(),variant]; sAppr(all); setApproved(all);
    flash(`✓ "${rec.answer}" approved as valid answer for "${rec.question}"`);
    AI.addTrain(`${rec.question} answer ${rec.answer}`,`"${rec.answer}" is a valid answer for "${rec.question}" (type: ${rec.type}). Correct concept: ${rec.expected}.`);
  }

  const filtered=records.filter(r=>{
    if(filter.domain!=="all"&&r.domain!==filter.domain)return false;
    if(filter.correct==="correct"&&!r.correct)return false;
    if(filter.correct==="wrong"&&r.correct)return false;
    if(filter.search&&
      !r.question?.toLowerCase().includes(filter.search.toLowerCase())&&
      !r.answer?.toLowerCase().includes(filter.search.toLowerCase())&&
      !r.pupilName?.toLowerCase().includes(filter.search.toLowerCase()))return false;
    return true;
  }).slice().reverse().slice(0,200);

  const isAlreadyApproved=(rec)=>approved.some(a=>a.question===rec.question&&a.type===rec.type&&a.variant.toLowerCase()===rec.answer?.toLowerCase());

  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:12}}>
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8}}>
        <div>
          <h2 style={{margin:0}}>🔍 Answer Records & Model Training</h2>
          <div style={{fontSize:12,color:C.mut,marginTop:2}}>{records.length} total answers • {approved.length} approved variants</div>
        </div>
      </div>
      {msgText&&<div style={{background:C.slt,borderRadius:8,padding:"9px 14px",marginBottom:10,color:C.suc,fontSize:13}}>{msgText}</div>}

      {approved.length>0&&(
        <div style={{...S.card,marginBottom:14,background:"#f0fdf4",border:`1px solid ${C.suc}`}}>
          <h3 style={{marginTop:0,fontSize:14,color:C.suc}}>✅ Approved Variants ({approved.length})</h3>
          <div style={{display:"flex",flexWrap:"wrap",gap:6}}>
            {approved.slice(-20).map(a=>(
              <div key={a.id} style={{background:C.slt,borderRadius:8,padding:"4px 10px",fontSize:12}}>
                <span style={{fontWeight:700}}>{a.variant}</span> <span style={{color:C.mut}}>→ "{a.question.slice(0,30)}"</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{display:"flex",gap:8,marginBottom:12,flexWrap:"wrap"}}>
        <input style={{...S.inp,maxWidth:200,fontSize:13}} value={filter.search} onChange={e=>setFilter(f=>({...f,search:e.target.value}))} placeholder="Search..."/>
        <select style={{...S.inp,width:"auto",fontSize:13}} value={filter.domain} onChange={e=>setFilter(f=>({...f,domain:e.target.value}))}>
          <option value="all">All Domains</option>
          <option value="hausa">Hausa Literacy</option>
          <option value="numeracy">Numeracy</option>
          <option value="english">English Reading</option>
          <option value="listening">Listening</option>
        </select>
        <select style={{...S.inp,width:"auto",fontSize:13}} value={filter.correct} onChange={e=>setFilter(f=>({...f,correct:e.target.value}))}>
          <option value="all">All Results</option>
          <option value="correct">Correct Only</option>
          <option value="wrong">Wrong Only</option>
        </select>
      </div>

      <div style={S.card}>
        <div style={{fontSize:12,color:C.mut,marginBottom:10}}>
          Showing {filtered.length} records. Click <strong>Approve Variant</strong> on a wrong answer that should be correct.
        </div>
        {filtered.length===0&&<p style={{color:C.mut}}>No records match your filters.</p>}
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
            <thead>
              <tr style={{background:C.bg}}>
                {["Domain","Stage","Question","Child's Answer","Expected","Result","Pupil","Action"].map(h=>(
                  <th key={h} style={{padding:"7px 8px",textAlign:"left",color:C.mut,fontWeight:600,whiteSpace:"nowrap"}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(r=>(
                <tr key={r.id} style={{borderTop:`1px solid ${C.bdr}`,background:r.correct?"#f0fdf4":"#fff7f7"}}>
                  <td style={{padding:"6px 8px"}}><Badge l={r.domain||"?"} c={r.domain==="hausa"?C.pri:r.domain==="numeracy"?C.inf:C.pur} b={r.domain==="hausa"?C.lt:r.domain==="numeracy"?C.ilt:C.plt}/></td>
                  <td style={{padding:"6px 8px",color:C.mut,fontSize:11}}>{r.stage||"—"}</td>
                  <td style={{padding:"6px 8px",maxWidth:180,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontWeight:500}}>{r.question}</td>
                  <td style={{padding:"6px 8px",fontFamily:"monospace",background:r.correct?"#f0fdf4":C.dlt,color:r.correct?C.suc:C.dan,fontWeight:700}}>{r.answer}</td>
                  <td style={{padding:"6px 8px",color:C.mut,fontFamily:"monospace"}}>{r.expected}</td>
                  <td style={{padding:"6px 8px"}}><span style={{fontSize:14}}>{r.correct?"✅":"❌"}</span></td>
                  <td style={{padding:"6px 8px",color:C.mut,fontSize:11}}>{r.pupilName||"—"}</td>
                  <td style={{padding:"6px 8px"}}>
                    {!r.correct&&!isAlreadyApproved(r)&&(
                      <button style={{...S.btn(C.suc),fontSize:10,padding:"3px 7px",whiteSpace:"nowrap"}} onClick={()=>approveVariant(r)}>
                        ✓ Approve
                      </button>
                    )}
                    {isAlreadyApproved(r)&&<span style={{fontSize:10,color:C.suc,fontWeight:700}}>Approved ✓</span>}
                    {r.correct&&<span style={{fontSize:10,color:C.mut}}>—</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// PUPIL RECORDS — fixed useEffect deps
// ═══════════════════════════════════════════════════════
function PupilRecords({ user }) {
  const [results,setResults]=useState([]);
  const [selected,setSelected]=useState(null);
  const [search,setSearch]=useState("");

  const userRole   = user?.role   || "";
  const userSchool = user?.school || "";

  useEffect(()=>{
    const r=gR();
    if(userRole==="headteacher") setResults(r.filter(x=>x.school===userSchool));
    else setResults(r);
  },[userRole, userSchool]);

  const filtered=results.filter(r=>!search||r.name?.toLowerCase().includes(search.toLowerCase())||r.school?.toLowerCase().includes(search.toLowerCase()));
  const uMap=new Map();
  filtered.forEach(r=>{
    if(!uMap.has(r.userId))uMap.set(r.userId,[]);
    uMap.get(r.userId).push(r);
  });
  const pupils=[...uMap.entries()].map(([pUid,sessions])=>{
    const latest=sessions.sort((a,b)=>b.timestamp-a.timestamp)[0];
    return{uid:pUid,sessions,latest,name:latest.name,school:latest.school,group:latest.group};
  });
  const selAnswers=selected?gAns().filter(a=>a.pupilId===selected):[];

  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:12}}>
      <h2 style={{marginTop:0}}>👨‍🎓 Pupil Records</h2>
      <div style={{display:"grid",gridTemplateColumns:selected?"1fr 1fr":"1fr",gap:14}}>
        <div>
          <input style={{...S.inp,marginBottom:10,fontSize:13}} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search by name or school..."/>
          <div style={S.card}>
            <div style={{fontSize:12,color:C.mut,marginBottom:8}}>{pupils.length} pupils found</div>
            {pupils.map(p=>(
              <div key={p.uid} onClick={()=>setSelected(p.uid===selected?null:p.uid)}
                style={{borderBottom:`1px solid ${C.bdr}`,padding:"10px 0",cursor:"pointer",background:selected===p.uid?C.lt:"transparent",borderRadius:8,paddingLeft:selected===p.uid?8:0,marginBottom:2}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                  <div>
                    <div style={{fontWeight:600,fontSize:13}}>{p.name}</div>
                    <div style={{fontSize:11,color:C.mut}}>{p.school} • {p.sessions.length} session(s)</div>
                    <div style={{fontSize:11,marginTop:2}}>Lit: <strong>{p.latest.literacyLevel}</strong> | Num: <strong>{p.latest.numeracyLevel}</strong></div>
                  </div>
                  <Badge l={p.group} c={p.group==="BL"?C.dan:p.group==="WP"?"#92400e":C.suc} b={p.group==="BL"?C.dlt:p.group==="WP"?C.alt:C.slt}/>
                </div>
              </div>
            ))}
            {pupils.length===0&&<p style={{color:C.mut,fontSize:13}}>No records found.</p>}
          </div>
        </div>

        {selected&&(()=>{
          const p=pupils.find(x=>x.uid===selected);
          if(!p) return null;
          return(
            <div>
              <div style={S.card}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <div>
                    <div style={{fontWeight:700,fontSize:15}}>{p.name}</div>
                    <div style={{fontSize:12,color:C.mut}}>{p.school} • {p.sessions.length} sessions</div>
                  </div>
                  <button style={{...S.btnO,fontSize:11}} onClick={()=>setSelected(null)}>✕</button>
                </div>
                <h4 style={{marginTop:0,marginBottom:8,fontSize:13}}>Assessment Sessions</h4>
                {p.sessions.sort((a,b)=>b.timestamp-a.timestamp).map(s=>(
                  <div key={s.id} style={{background:C.bg,borderRadius:8,padding:"8px 12px",marginBottom:8,fontSize:12}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                      <span style={{fontWeight:600}}>{new Date(s.timestamp).toLocaleDateString()}</span>
                      <Badge l={s.group}/>
                    </div>
                    <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:4}}>
                      <span>Literacy: <strong>{s.literacyLevel}</strong></span>
                      <span>Numeracy: <strong>{s.numeracyLevel}</strong></span>
                      <span>Listening: <strong>{s.listeningLevel}</strong></span>
                      <span>English: <strong>{s.englishLevel||"—"}</strong></span>
                    </div>
                  </div>
                ))}
                {selAnswers.length>0&&(
                  <>
                    <h4 style={{marginBottom:8,fontSize:13}}>Answer Log ({selAnswers.length})</h4>
                    <div style={{maxHeight:240,overflowY:"auto"}}>
                      {selAnswers.slice().reverse().map(a=>(
                        <div key={a.id} style={{display:"flex",gap:8,borderBottom:`1px solid ${C.bdr}`,padding:"5px 0",fontSize:11,alignItems:"center"}}>
                          <span style={{fontSize:14}}>{a.correct?"✅":"❌"}</span>
                          <div style={{flex:1}}>
                            <div style={{fontWeight:600}}>{a.question}</div>
                            <div>Answer: <span style={{fontFamily:"monospace",fontWeight:700,color:a.correct?C.suc:C.dan}}>{a.answer}</span> | Expected: <span style={{fontFamily:"monospace"}}>{a.expected}</span></div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })()}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ADMIN PAGE — uses useConfirm
// ═══════════════════════════════════════════════════════
function AdminPage({ user }) {
  const [confirmDialog, askConfirm] = useConfirm();
  const [tab,setTab]=useState("users");
  const [users,setUsers]=useState(gU());
  const [showForm,setShowForm]=useState(false);
  const [editId,setEditId]=useState(null);
  const [f,setF]=useState({username:"",password:"",name:"",email:"",role:"teacher",school:"",location:"",gender:"M"});
  const [pwForm,setPwForm]=useState({userId:"",newPw:"",confirm:""});
  const [msgText,setMsgText]=useState("");
  const canEdit=["superadmin","admin"].includes(user?.role);
  const fld=k=>e=>setF(p=>({...p,[k]:e.target.value}));
  function flash(m){setMsgText(m);setTimeout(()=>setMsgText(""),3000);}

  function saveUser(){
    if(editId){sU(gU().map(u=>u.id===editId?{...u,...f}:u));}
    else{sU([...gU(),{id:uid(),...f,createdAt:Date.now()}]);}
    setUsers(gU()); setShowForm(false); setEditId(null); flash("✓ User saved.");
  }

  async function delUser(id){
    const ok=await askConfirm("Delete this user permanently?");
    if(!ok)return;
    sU(gU().filter(u=>u.id!==id)); setUsers(gU()); flash("Deleted.");
  }

  function changePassword(){
    if(pwForm.newPw!==pwForm.confirm){flash("⚠ Passwords don't match.");return;}
    if(pwForm.newPw.length<6){flash("⚠ Min 6 characters.");return;}
    const targetId=user.role==="superadmin"?pwForm.userId:user.id;
    sU(gU().map(u=>u.id===targetId?{...u,password:pwForm.newPw}:u));
    setUsers(gU()); setPwForm({userId:"",newPw:"",confirm:""}); flash("✓ Password changed.");
  }

  const visUsers=user.role==="superadmin"?users:users.filter(u=>u.role!=="superadmin");

  return(
    <div style={{maxWidth:900,margin:"0 auto",padding:12}}>
      {confirmDialog}
      <div style={{display:"flex",justifyContent:"space-between",marginBottom:12,flexWrap:"wrap",gap:8}}>
        <h2 style={{margin:0}}>⚙️ Administration</h2>
        <div style={{display:"flex",gap:6,flexWrap:"wrap"}}>
          {(canEdit?[{id:"users",label:"👥 Users"},{id:"password",label:"🔑 Passwords"}]:[{id:"password",label:"🔑 Password"}]).map(t=>(
            <button key={t.id} style={{...S.btnO,background:tab===t.id?C.lt:undefined,color:tab===t.id?C.pri:undefined,borderColor:tab===t.id?C.pri:undefined,fontSize:12}} onClick={()=>setTab(t.id)}>{t.label}</button>
          ))}
        </div>
      </div>
      {msgText&&<div style={{background:msgText.startsWith("⚠")?C.alt:C.slt,borderRadius:8,padding:"9px 14px",marginBottom:10,color:msgText.startsWith("⚠")?"#92400e":C.suc,fontSize:13}}>{msgText}</div>}

      {tab==="users"&&canEdit&&(
        <>
          <button style={{...S.btn(),marginBottom:10,fontSize:13}} onClick={()=>{setShowForm(s=>!s);setEditId(null);setF({username:"",password:"",name:"",email:"",role:"teacher",school:"",location:"",gender:"M"});}}>+ Add User</button>
          {showForm&&(
            <div style={{...S.card,marginBottom:10,background:C.lt,border:`1px solid ${C.pri}`}}>
              <h3 style={{marginTop:0,fontSize:14}}>{editId?"Edit User":"New User"}</h3>
              <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(155px,1fr))",gap:8}}>
                {[["username","Username"],["password","Password"],["name","Full Name"],["email","Email"],["school","School"],["location","Location"]].map(([k,l])=>(
                  <div key={k}><label style={S.lbl}>{l}</label><input style={S.inp} value={f[k]||""} onChange={fld(k)} placeholder={l}/></div>
                ))}
                <div><label style={S.lbl}>Role</label>
                  <select style={S.inp} value={f.role||"teacher"} onChange={fld("role")}>
                    {(user.role==="superadmin"?["admin","headteacher","teacher","pupil"]:["headteacher","teacher","pupil"]).map(r=><option key={r} value={r}>{RL[r]}</option>)}
                  </select>
                </div>
                <div><label style={S.lbl}>Gender</label>
                  <select style={S.inp} value={f.gender||"M"} onChange={fld("gender")}><option value="M">Male</option><option value="F">Female</option></select>
                </div>
              </div>
              <div style={{display:"flex",gap:8,marginTop:10}}>
                <button style={S.btn()} onClick={saveUser}>Save</button>
                <button style={S.btnO} onClick={()=>setShowForm(false)}>Cancel</button>
              </div>
            </div>
          )}
          <div style={S.card}>
            <div style={{overflowX:"auto"}}>
              <table style={{width:"100%",borderCollapse:"collapse",fontSize:12}}>
                <thead><tr style={{background:C.bg}}>
                  {["Name","Username","Role","School","Actions"].map(h=><th key={h} style={{padding:"7px 10px",textAlign:"left",color:C.mut,fontWeight:600}}>{h}</th>)}
                </tr></thead>
                <tbody>{visUsers.map(u=>(
                  <tr key={u.id} style={{borderTop:`1px solid ${C.bdr}`}}>
                    <td style={{padding:"7px 10px",fontWeight:500}}>{u.name}</td>
                    <td style={{padding:"7px 10px",fontFamily:"monospace",fontSize:11}}>{u.username}</td>
                    <td style={{padding:"7px 10px"}}><Badge l={RL[u.role]||u.role}/></td>
                    <td style={{padding:"7px 10px",color:C.mut}}>{u.school||"—"}</td>
                    <td style={{padding:"7px 10px"}}>
                      <button style={{...S.btn(C.inf),fontSize:11,padding:"3px 8px",marginRight:4}} onClick={()=>{setEditId(u.id);setF({username:u.username,password:u.password,name:u.name,email:u.email||"",role:u.role,school:u.school||"",location:u.location||"",gender:u.gender||"M"});setShowForm(true);}}>Edit</button>
                      {u.id!==user.id&&<button style={{...S.btn(C.dan),fontSize:11,padding:"3px 8px"}} onClick={()=>delUser(u.id)}>Del</button>}
                    </td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          </div>
        </>
      )}

      {tab==="password"&&(
        <div style={S.card}>
          <h3 style={{marginTop:0}}>🔑 Change Password</h3>
          <p style={{fontSize:12,color:C.t2,marginBottom:12}}>
            {user.role==="superadmin"?"As Super Admin you can reset any user's password.":"You can only change your own password."}
          </p>
          {user.role==="superadmin"&&(
            <><label style={S.lbl}>Select User</label>
            <select style={{...S.inp,marginBottom:8}} value={pwForm.userId} onChange={e=>setPwForm(p=>({...p,userId:e.target.value}))}>
              <option value="">-- Select user --</option>
              {users.map(u=><option key={u.id} value={u.id}>{u.name} ({RL[u.role]})</option>)}
            </select></>
          )}
          <label style={S.lbl}>New Password (min 6 chars)</label>
          <input style={{...S.inp,marginBottom:8}} type="password" value={pwForm.newPw} onChange={e=>setPwForm(p=>({...p,newPw:e.target.value}))} placeholder="New password"/>
          <label style={S.lbl}>Confirm New Password</label>
          <input style={{...S.inp,marginBottom:10}} type="password" value={pwForm.confirm} onChange={e=>setPwForm(p=>({...p,confirm:e.target.value}))} placeholder="Confirm"/>
          <button style={S.btn()} onClick={changePassword} disabled={!pwForm.newPw||!pwForm.confirm}>Change Password</button>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// AUTH
// ═══════════════════════════════════════════════════════
function Auth({ onAuth }) {
  const [tab,setTab]=useState("login");
  const [f,setF]=useState({username:"",password:"",name:"",email:"",role:"teacher",school:"",location:"",gender:"M"});
  const [err,setErr]=useState("");
  const [forgot,setForgot]=useState(false);
  const [fpUser,setFpUser]=useState("");
  const [fpMsg,setFpMsg]=useState("");
  const fld=k=>e=>setF(p=>({...p,[k]:e.target.value}));

  function login(){
    setErr("");
    const u=gU().find(u=>u.username===f.username&&u.password===f.password);
    if(u){sSess(u);onAuth(u);}else setErr("Invalid username or password.");
  }
  function register(){
    setErr("");
    if(!f.username||!f.password||!f.name){setErr("Username, password and name are required.");return;}
    if(gU().find(u=>u.username===f.username)){setErr("Username already taken.");return;}
    const nu={id:uid(),...f,createdAt:Date.now()};
    sU([...gU(),nu]); sSess(nu); onAuth(nu);
  }
  function findAccount(){
    const u=gU().find(u=>u.username===fpUser||u.email===fpUser);
    if(!u){setFpMsg("No account found.");return;}
    setFpMsg(`Account found: "${u.name}" (${RL[u.role]}). Contact Super Admin to reset password.`);
  }

  if(forgot) return(
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{...S.card,width:"100%",maxWidth:400}}>
        <h2 style={{marginTop:0,fontSize:18}}>🔑 Forgot Password</h2>
        <label style={S.lbl}>Username or Email</label>
        <input style={{...S.inp,marginBottom:10}} value={fpUser} onChange={e=>setFpUser(e.target.value)} placeholder="username or email"/>
        {fpMsg&&<div style={{background:fpMsg.includes("found")&&!fpMsg.includes("No")?C.slt:C.dlt,borderRadius:8,padding:"10px 14px",marginBottom:10,fontSize:13,color:fpMsg.includes("found")&&!fpMsg.includes("No")?C.suc:C.dan,lineHeight:1.6}}>{fpMsg}</div>}
        <div style={{display:"flex",gap:8}}>
          <button style={S.btn()} onClick={findAccount} disabled={!fpUser.trim()}>Find Account</button>
          <button style={S.btnO} onClick={()=>setForgot(false)}>← Back</button>
        </div>
      </div>
    </div>
  );

  return(
    <div style={{minHeight:"100vh",background:C.bg,display:"flex",alignItems:"center",justifyContent:"center",padding:20}}>
      <div style={{...S.card,width:"100%",maxWidth:400}}>
        <div style={{textAlign:"center",marginBottom:16}}>
          <div style={{fontSize:32,marginBottom:4}}>📚</div>
          <h2 style={{fontSize:20,margin:"0 0 2px"}}>TaRL AI Assessment v5</h2>
          <p style={{color:C.mut,fontSize:12}}>Teaching at the Right Level</p>
        </div>
        <div style={{display:"flex",borderBottom:`1px solid ${C.bdr}`,marginBottom:14}}>
          {["login","register"].map(t=>(
            <button key={t} onClick={()=>setTab(t)} style={{flex:1,padding:"8px",border:"none",background:"none",fontWeight:tab===t?700:400,color:tab===t?C.pri:C.mut,borderBottom:tab===t?`2px solid ${C.pri}`:"2px solid transparent",cursor:"pointer",fontSize:13}}>
              {t==="login"?"Login":"Create Account"}
            </button>
          ))}
        </div>
        {err&&<div style={{background:C.dlt,color:C.dan,borderRadius:8,padding:"8px 12px",marginBottom:10,fontSize:13}}>{err}</div>}
        <label style={S.lbl}>Username</label>
        <input style={{...S.inp,marginBottom:8}} value={f.username} onChange={fld("username")} placeholder="Username"/>
        <label style={S.lbl}>Password</label>
        <input style={{...S.inp,marginBottom:tab==="login"?4:8}} type="password" value={f.password} onChange={fld("password")} placeholder="Password"/>
        {tab==="login"&&(
          <div style={{textAlign:"right",marginBottom:10}}>
            <button style={{background:"none",border:"none",color:C.inf,fontSize:12,cursor:"pointer"}} onClick={()=>setForgot(true)}>Forgot password?</button>
          </div>
        )}
        {tab==="register"&&(
          <>
            <label style={S.lbl}>Full Name</label>
            <input style={{...S.inp,marginBottom:8}} value={f.name} onChange={fld("name")} placeholder="Full name"/>
            <label style={S.lbl}>Role</label>
            <select style={{...S.inp,marginBottom:8}} value={f.role} onChange={fld("role")}>
              {["admin","headteacher","teacher","pupil"].map(r=><option key={r} value={r}>{RL[r]}</option>)}
            </select>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:8}}>
              <div><label style={S.lbl}>School</label><input style={S.inp} value={f.school} onChange={fld("school")} placeholder="School"/></div>
              <div><label style={S.lbl}>Location</label><input style={S.inp} value={f.location} onChange={fld("location")} placeholder="City/LGA"/></div>
            </div>
            <label style={S.lbl}>Gender</label>
            <select style={{...S.inp,marginBottom:8}} value={f.gender} onChange={fld("gender")}><option value="M">Male</option><option value="F">Female</option></select>
          </>
        )}
        <button style={{...S.btn(),width:"100%",padding:"11px",fontSize:15}} onClick={tab==="login"?login:register}>
          {tab==="login"?"Login →":"Create Account →"}
        </button>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// LANDING PAGE
// ═══════════════════════════════════════════════════════
function LandingPage({ onLogin, onGuest }) {
  const feats=[
    ["🎙","Hausa Speech Engine (v5)","Vosk WASM offline Hausa model → Chrome ASR fallback. Best accuracy for Hausa phonics."],
    ["📋","Sample Management","Super Admin & Admin: create, edit, archive/restore, and delete assessment samples."],
    ["🔍","Answer Review & Training","View all logged answers. Approve wrong-but-correct answers to train the grader instantly."],
    ["🅰","Letter Matching","Select-5 then one at a time: child taps correct capital for each small letter shown."],
    ["🖼","Word-Picture Matching","Select-5 words, then shown individually — child taps the matching picture."],
    ["✅","Select-5 Rule Fixed","Select-5 applies ONLY to letters, words, 1-digit, 2-digit. Not for sentences/subtraction/division."],
    ["🧠","AI Answer Evaluation","Claude AI accepts phonetic, regional, bilingual answers. Offline grader + approved variants."],
    ["📊","Bias Detection","Flags groups ≥25% below average. AI-powered progress prediction per learner."],
    ["💬","Messaging","Direct messages and role-targeted announcements."],
    ["🔑","Secure Role-Based Access","5 roles with enforced data access."],
  ];
  return(
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <div style={{background:`linear-gradient(135deg,${C.dk},${C.pri})`,padding:"60px 20px 50px",textAlign:"center",color:"#fff"}}>
        <div style={{fontSize:48,marginBottom:8}}>📚</div>
        <h1 style={{fontSize:30,fontWeight:800,margin:"0 0 10px",color:"#fff"}}>TaRL AI Assessment System</h1>
        <div style={{display:"inline-block",background:"rgba(255,255,255,.15)",borderRadius:20,padding:"3px 14px",fontSize:13,marginBottom:10}}>Version 5 — ESLint Clean Build</div>
        <p style={{fontSize:15,opacity:.85,margin:"0 auto 6px",maxWidth:520}}>Teaching at the Right Level — offline-first, AI-powered</p>
        <p style={{fontSize:13,opacity:.7,margin:"0 auto 26px",maxWidth:460}}>Hausa & English literacy, numeracy, and listening assessment for Northern Nigeria</p>
        <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
          <button style={{...S.btn("#fff",C.pri),fontSize:15,padding:"11px 28px",borderRadius:10}} onClick={onLogin}>🔑 Login / Register</button>
          <button style={{padding:"11px 28px",borderRadius:10,border:"2px solid rgba(255,255,255,.5)",background:"transparent",color:"#fff",fontWeight:600,fontSize:15,cursor:"pointer"}} onClick={onGuest}>👤 Guest Assessment</button>
        </div>
      </div>

      {/* DEFAULT CREDENTIALS — clearly noted for dev/demo, remove before production */}
      <div style={{background:C.alt,border:`1px solid ${C.acc}`,borderRadius:12,margin:"18px auto",maxWidth:700,padding:"14px 20px"}}>
        <div style={{fontWeight:700,color:"#92400e",marginBottom:8,fontSize:13}}>🔑 Default Login Credentials (remove before production)</div>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(165px,1fr))",gap:8}}>
          {[["Super Admin","superadmin","TaRL@2024!"],["Admin","admin","Admin@123"],["Head Teacher","headteacher","Head@123"],["Teacher","teacher","Teacher@123"],["Pupil","pupil","Pupil@123"]].map(([r,u,p])=>(
            <div key={r} style={{background:"#fff",borderRadius:8,padding:"8px 12px"}}>
              <div style={{fontWeight:700,color:C.dk,fontSize:12}}>{r}</div>
              <div style={{color:C.mut,fontFamily:"monospace",fontSize:11}}>{u} / {p}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{maxWidth:900,margin:"0 auto",padding:"24px 20px"}}>
        <h2 style={{textAlign:"center",marginBottom:20,fontSize:22}}>v5 Features</h2>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:12}}>
          {feats.map(([icon,title,desc])=>(
            <div key={title} style={{...S.card,display:"flex",gap:12}}>
              <div style={{fontSize:22,flexShrink:0}}>{icon}</div>
              <div><div style={{fontWeight:700,fontSize:13,marginBottom:3}}>{title}</div><div style={{fontSize:12,color:C.t2,lineHeight:1.6}}>{desc}</div></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════
export default function App() {
  const [view,setView]=useState("landing");
  const [user,setUser]=useState(()=>{ initUsers(); return gSess(); });
  const [tab,setTab]=useState("assessment");
  useEffect(()=>{ if(user) setView("app"); },[user]);

  const canManageSamples=["superadmin","admin","headteacher"].includes(user?.role);
  const canViewRecords  =["superadmin","admin","headteacher"].includes(user?.role);

  const tabs=[
    {id:"assessment",label:"📝 Assessment",  show:true},
    {id:"dashboard", label:"📊 Dashboard",   show:["superadmin","admin","headteacher","teacher"].includes(user?.role)},
    {id:"samples",   label:"📋 Samples",     show:canManageSamples},
    {id:"records",   label:"🔍 Records",     show:canViewRecords},
    {id:"pupils",    label:"👨‍🎓 Pupils",     show:canViewRecords},
    {id:"admin",     label:"⚙️ Admin",        show:["superadmin","admin"].includes(user?.role)},
    {id:"messages",  label:"💬 Messages",    show:!!user},
    {id:"chat",      label:"🤖 AI Chat",     show:true},
  ].filter(t=>t.show);

  const globlCss=`
    @keyframes spin  { to { transform: rotate(360deg); } }
    @keyframes bounce{ 0%,80%,100%{ transform:translateY(0); } 40%{ transform:translateY(-6px); } }
    @keyframes fadeIn{ from{ opacity:0; transform:translateY(6px); } to{ opacity:1; transform:translateY(0); } }
  `;

  if(view==="landing") return(<><style>{globlCss}</style><LandingPage onLogin={()=>setView("auth")} onGuest={()=>setView("guest")}/></>);
  if(view==="auth")    return(<><style>{globlCss}</style><Auth onAuth={u=>{sSess(u);setUser(u);setView("app");}}/></>);
  if(view==="guest")   return(
    <><style>{globlCss}</style>
    <div>
      <div style={{background:C.alt,padding:"8px 16px",fontSize:12,display:"flex",justifyContent:"space-between",alignItems:"center"}}>
        <span>🔓 Guest Mode — results not saved</span>
        <button style={S.btnO} onClick={()=>setView("landing")}>← Home</button>
      </div>
      <AssessmentPage user={null}/>
    </div></>
  );

  return(
    <div style={{background:C.bg,minHeight:"100vh"}}>
      <style>{globlCss}</style>
      <nav style={{background:C.dk,padding:"0 12px",display:"flex",alignItems:"center",gap:2,height:48,position:"sticky",top:0,zIndex:100,flexWrap:"wrap"}}>
        <span style={{color:"#fff",fontWeight:800,fontSize:13,marginRight:8,whiteSpace:"nowrap"}}>📚 TaRL v5</span>
        <div style={{display:"flex",gap:2,flexWrap:"wrap",flex:1}}>
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)}
              style={{padding:"5px 9px",borderRadius:6,border:"none",background:tab===t.id?"rgba(255,255,255,.2)":"transparent",color:tab===t.id?"#fff":"rgba(255,255,255,.65)",fontWeight:tab===t.id?700:400,fontSize:11,cursor:"pointer",whiteSpace:"nowrap"}}>
              {t.label}
            </button>
          ))}
        </div>
        <div style={{display:"flex",alignItems:"center",gap:6,flexShrink:0}}>
          <span style={{color:"rgba(255,255,255,.7)",fontSize:11}}>{user?.name}</span>
          <span style={{background:"rgba(255,255,255,.18)",borderRadius:99,padding:"2px 8px",fontSize:11,fontWeight:700,color:"#fff"}}>{RL[user?.role]||"?"}</span>
          <button style={{...S.btn("rgba(255,255,255,.18)"),fontSize:11,padding:"4px 9px"}} onClick={()=>{clSess();setUser(null);setView("landing");}}>Logout</button>
        </div>
      </nav>
      <div style={{paddingBottom:40}}>
        {tab==="assessment" && <AssessmentPage user={user}/>}
        {tab==="dashboard"  && <Dashboard user={user}/>}
        {tab==="samples"    && <SampleManager user={user}/>}
        {tab==="records"    && <AnswerRecords user={user}/>}
        {tab==="pupils"     && <PupilRecords user={user}/>}
        {tab==="admin"      && <AdminPage user={user}/>}
        {tab==="messages"   && <Messaging user={user}/>}
        {tab==="chat"       && <ChatBot user={user}/>}
      </div>
    </div>
  );
}
