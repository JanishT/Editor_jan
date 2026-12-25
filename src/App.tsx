import { useEffect, useRef, useState } from "react";
// ====== EDIT THESE ======
const EMAIL = "janishtzx@gmail.com";
const COFFEE_URL = "https://buymeacoffee.com/janish"; // replace after you create your page
const MY_PHOTO = "/assets/profile/profile.png"; // replace with your photo (e.g. "/janish.jpg" inside /public)

type Project = {
  title: string;
  category: string;
  description: string;
  result: string;
  thumb: string; // replace with your own thumbnail later
  drive?: string; // Google Drive "/preview" link
  youtubeId?: string; // if you upload to YouTube, put only the video ID here
tools: ToolId[];
};

const projects: Project[] = [
 {
  title: "Nexuslite",
  category: "Real Estate Video Marketing",
  description: "Crafted attention-grabbing real estate edits with engaging, aspirational content highlights, dynamic beat cuts, and smooth transitions. Designed creative visual outlines to showcase property highlights and strategically present contact details, ensuring the content reaches the right audience and encourages potential client enquiries.",
  result: "Built for: audience engagement, brand trust & property enquiries",
  thumb: "/assets/coverimgs/IRR-real estate.jpg",
 drive: "https://drive.google.com/file/d/1r5HB_8Y65ARSHhhi1xV_wz80jUjyHTdo/preview",
  tools: ["premiere", "aftereffects"],
},
 {
  title: "Nexuslite",
  category: "Real estate",
  description: "Smooth cinematic walkthroughs, premium color grading, and elegant motion graphics that highlight property value and strengthen brand identity. Carefully curated AI-generated animated visuals, engaging beat-synchronized cuts, and strategically highlighted keywords bring key messages to life, creating dynamic and compelling content that captures attention and attracts potential investors in Dubai’s real estate market.",
  result: "Built for: property interest & qualified leads",
  thumb: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=600&q=80",
  drive: "https://drive.google.com/file/d/1EPWvWTQrlM0MY_BJLYToDk_H-k1lJmnP/preview",
  tools: ["premiere", "aftereffects"],
},
{
  title: "Al Majarra – Book Introduction",
  category: "Book Branding",
  description: "A creative book introduction video crafted to build recognition for Al Majarra by Arabicuni – Spoken Arabic Academy. Featuring premium color grading, immersive sound effects, smooth and hopeful transitions, fluid storytelling, and playful troll-style edits to create an engaging and memorable book presentation.",
  result: "Created to introduce the book, strengthen its identity, and build brand awareness for Arabicuni – Spoken Arabic Academy.",
  thumb: "/assets/coverimgs/Al-Majarra_book intro.jpeg",
drive: "https://drive.google.com/file/d/1StmfoD7Sgc-5OKJH97P_t8E3AfXcbXDj/preview",
  tools: ["premiere", "aftereffects"],
},
  {
    title: "Medical Ad",
    category: "Advertisement",
    description: "Professional Arabic voiceovers, engaging medical-focused storytelling, and clear sound design to communicate healthcare services, build institutional credibility, and establish trust with Arabic-speaking audiences.",
    result: "Built for: Arabic medical language learning & awareness",
    thumb: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80",
    drive: "https://drive.google.com/file/d/1wrigfkdE-xMGkic1eMZK98KGUzS674cF/preview",
    tools: ["premiere", "aftereffects"],
  },
  {
    title: "Arabuni Medical",
    category: "Advertisement",
    description: "A professionally crafted medical promotional video combining informative storytelling, clear visuals, and engaging Arabic voiceovers to highlight Arabic Uni’s healthcare education, strengthen institutional credibility, and build audience trust.",
    result: "Built for: educational credibility & institutional brand awareness",
    thumb: "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=600&q=80",
    drive: "https://drive.google.com/file/d/1YrfEeIn_15B69zpXin55P6Hwn_A6iKBB/preview",
    tools: ["premiere", "aftereffects"],
  
  },
    {
    title: "Rone Garage",
    category: "Automotive",
    description: "High-energy cuts synced with powerful engine beats, showcasing Dubai’s automotive excellence, premium craftsmanship, and workshop expertise.",
    result: "Built for: brand trust & service enquirie",
    thumb: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=600&q=80",
    drive: "https://drive.google.com/file/d/13YXLSIiF4dhAQNFq4zsbeD5enfqcnu4b/preview",
      tools: ["premiere", "aftereffects"],
  },
];


type ToolId = "premiere" | "aftereffects" | "capcut" | "claude" | "gemini" | "flow";

const TOOL_NAMES: Record<ToolId, string> = {
  premiere: "Premiere Pro",
  aftereffects: "After Effects",
  capcut: "CapCut",
  claude: "Claude",
  gemini: "Gemini",
  flow: "Google Flow",
};

const PORTFOLIO_FOLDER_URL =
  "https://drive.google.com/drive/folders/15aAsuN1vt6S4jkhroczUVuWqg6LqUqih";

const strengths = [
  "Trend-aware edits that follow what your audience is watching now",
  "Visuals matched to your customers, not just your taste",
  "Trending beats and sound design for reels that get replayed",
  "Cuts made to bring enquiries, sales and followers",
];

function embedUrl(p: Project) {
  return p.youtubeId
    ? `https://www.youtube.com/embed/${p.youtubeId}?autoplay=1&rel=0`
    : p.drive!;
}

const email = `mailto:${EMAIL}?subject=Video%20editing%20enquiry`;
function Software() {
  return <div className="software">{(["premiere","aftereffects","capcut"] as const).map(id =>
    <span key={id}><b aria-hidden="true">{id === "premiere" ? "Pr" : id === "aftereffects" ? "Ae" :
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M21 4 3 17v2h18v-2L3 7V5h18v2L3 20" />
      </svg>}</b>{TOOL_NAMES[id]}</span>)}</div>;
}

function Header({work=false}) {
  return <header>
    <div className="nav"><a className="brand" href="/">Janish T.</a>
      {work ? <nav><a href="/">← Back home</a><a className="cta" href="/work#contact">Contact</a></nav> :
        <span className="disciplines">Video Editing · Color Grading · Sound Design</span>}
    </div>
    <div className="ruler" aria-hidden="true">{["00:00","00:15","00:30","00:45","01:00","01:15"].map(t=><span key={t}>00:{t}:00</span>)}</div>
  </header>
}

function Home() {
  return <main className="hero">
    <img className="portrait" src={MY_PHOTO} alt="Janish T., video editor" fetchPriority="high" />
    <div className="wrap">
      <Header/>
      <section className="intro">
        <h1>Janish T.<br/>Video Editor</h1>
        <p>Experienced in working with international clients, mainly in the UAE, I edit cinematic reels and ads cut to trending beats and built around your audience.</p>
        <Software/>
      </section>
      <footer>
        <dl><div><dt>Education</dt><dd>BSc Computer Science</dd></div>
          <div><dt>Currently working as</dt><dd>Freelance Video Editor</dd></div></dl>
        <nav><a href={email}>Contact me</a><a className="cta" href="/work">Explore Projects</a></nav>
      </footer>
    </div>
  </main>
}

function Player({project, close}:{project:Project; close:()=>void}) {
  const ref=useRef<HTMLDialogElement>(null);
  useEffect(()=>{
    const dialog=ref.current!;
    dialog.showModal();
    return ()=>dialog.close();
  },[]);
  return <dialog ref={ref} aria-label={project.title} onCancel={close}
      onClick={e=>{if(e.target===e.currentTarget)close()}}>
    <div className="player">
      <div className="player-head"><strong>{project.title}</strong><button aria-label="Close video" onClick={close}>×</button></div>
      <iframe src={embedUrl(project)} title={project.title} allow="autoplay; fullscreen; encrypted-media; picture-in-picture" allowFullScreen/>
      <p>{project.description}</p>
    </div>
  </dialog>
}

function Work(){
  const [active,setActive]=useState<Project|null>(null);
  return <main className="work"><div className="wrap">
    <Header work/>
    <section className="about">
      <div><div className="label">About me</div>
        <h1>See the vision, <br/>elevate your <br/>business.</h1></div>
      <div><p>I’m Janish, a creative video editor who actively edits across the latest trends. I study what’s working right now, find who your business is really speaking to, and turn your brand into visuals that fit that audience, cut to trending beats that keep people watching. Whether you run a clinic, a garage, a shop or a property business, my edits are made to help you get noticed, earn trust and bring in more customers.</p>
        <h2>Software I use</h2><Software/></div>
    </section>
    <section className="strengths"><h2>How my edits grow your business</h2>
      <ul>{strengths.map(s=><li key={s}>{s}</li>)}</ul></section>
    <section className="projects">
      <div className="project-head"><div><h2>Projects</h2>
        <p>A curated showcase of my best edits, crafted to help brands connect with their target audience and grow visually.</p></div>
        <nav><a className="cta" href={PORTFOLIO_FOLDER_URL} target="_blank" rel="noreferrer">Go to portfolio in Drive</a>
        <a href={COFFEE_URL} target="_blank" rel="noreferrer">Buy me a coffee ↗</a></nav></div>
      <div className="gallery">{projects.map(p=><article key={embedUrl(p)}>
        <button className="cover" onClick={()=>setActive(p)} aria-label={`Play ${p.title} — ${p.category}`}>
          <img alt="" loading="lazy" src={p.thumb}/><span>{p.category}</span><i aria-hidden="true">▶</i>
        </button><h3>{p.title}</h3><p>{p.description}</p>
        <div className="tools">Tools {p.tools.map(id=><b key={id} title={TOOL_NAMES[id]}>{id==='premiere'?'Pr':id==='aftereffects'?'Ae':TOOL_NAMES[id]}</b>)}</div>
      </article>)}</div>
    </section>
    <footer id="contact"><div><h2>Let’s grow your business with video.</h2>
      <p>Tell me about your brand and who you want to reach. I’ll reply with ideas for edits that fit your audience.</p></div>
      <a className="cta" href={email}>Email {EMAIL}</a></footer>
    {active&&<Player project={active} close={()=>setActive(null)}/>}
  </div></main>
}

export default function App(){
  const route=()=>location.pathname.replace(/\/+$/,"")==="/work"||/^#\/?work$/.test(location.hash);
  const [work,setWork]=useState(route);
  useEffect(()=>{
    const change=()=>setWork(route());
    window.addEventListener("hashchange",change);
    return ()=>window.removeEventListener("hashchange",change);
  },[]);
  return work?<Work/>:<Home/>;
}
