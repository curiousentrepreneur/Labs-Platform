import { useMemo, useState } from "react";
import { Archive, Cpu, Folder, Lock, Search, Sparkles, Star, Zap } from "lucide-react";
import { VaultCard } from "./components/VaultCard";

const demoItems = [
  {
    id: "A-001",
    type: "CODE",
    title: "Secure channel bootstrap",
    time: "14:42",
    content: "def establish_channel(peer):\\n    vault.verify(peer)\\n    return encrypted_pipe()",
    featured: true
  },
  {
    id: "A-002",
    type: "LINK",
    title: "docs.python.org",
    time: "14:36",
    content: "Python sqlite3 reference"
  },
  {
    id: "A-003",
    type: "FILE",
    title: "Atlas-Roadmap.pdf",
    time: "14:21",
    content: "2.4 MB · Desktop"
  },
  {
    id: "A-004",
    type: "NOTE",
    title: "Quick Space",
    time: "13:59",
    content: "Ctrl + Space launcher for instant clipboard recall."
  }
];

export default function App() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(demoItems[0]);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return demoItems.filter((item) =>
      [item.type, item.title, item.content].join(" ").toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <main className="vault">
      <aside className="rail">
        <div className="seal">◆</div>
        <div className="brand">
          <h1>LABS</h1>
          <p>Platform 3.0</p>
        </div>

        <nav>
          <button className="active"><Archive size={17}/> Chronicle</button>
          <button><Cpu size={17}/> Devices</button>
          <button><Folder size={17}/> Files</button>
          <button><Sparkles size={17}/> AI</button>
          <button><Lock size={17}/> Vault</button>
        </nav>

        <section className="plan-card">
          <small>Current plan</small>
          <strong>Free</strong>
          <p>Premium-ready feature layer.</p>
          <button className="brass wide">Upgrade mock</button>
        </section>

        <section className="keyplate">
          <small>Vault key</small>
          <strong>7F:19:AC:04</strong>
          <div className="ticks"><b/><b/><b/><b/><b/></div>
        </section>
      </aside>

      <section className="desk">
        <header className="masthead">
          <div>
            <small>Project Atlas</small>
            <h2>Chronicle</h2>
          </div>
          <div className="hero-stats">
            <div><span>{demoItems.length}</span><p>records</p></div>
            <div><span>2</span><p>devices</p></div>
            <div><span>1</span><p>week</p></div>
          </div>
        </header>

        <section className="command-strip">
          <div className="search">
            <Search size={18}/>
            <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="Search registry..." />
          </div>
          <button className="brass"><Zap size={16}/> Quick Space</button>
          <button>Export</button>
        </section>

        <section className="collections">
          {["All","Code","Links","Files","Notes","AI"].map((c,i)=><button key={c} className={i===0?"chip active":"chip"}>{c}</button>)}
        </section>

        <section className="ledger">
          {filtered.map((item) => (
            <VaultCard
              key={item.id}
              item={item}
              selected={selected.id === item.id}
              onSelect={() => setSelected(item)}
            />
          ))}
        </section>
      </section>

      <aside className="inspector">
        <section className="dial">
          <div className="needle" />
          <div className="dial-core">ATLAS</div>
        </section>

        <section className="inspection">
          <small>Selected record</small>
          <h3>{selected.id}</h3>
          <p>{selected.content}</p>
        </section>

        <section className="toolbox">
          <button className="brass">Copy record</button>
          <button><Star size={16}/> Favorite</button>
          <button>Pin</button>
          <button>Send to device</button>
        </section>

        <section className="pitch">
          <small>North star</small>
          <h3>Zero friction sync.</h3>
          <p>Install. Pair. Copy. Done.</p>
        </section>
      </aside>
    </main>
  );
}
