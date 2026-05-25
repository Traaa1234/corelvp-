// ───────── INTERIOR GALLERY ─────────
function Gallery() {
  const cats = ["All", "Living", "Kitchen", "Bath", "Basement", "Commercial"];
  const [filter, setFilter] = React.useState("All");

  const rooms = [
    { id:1, cat:"Living", label:"Modern living room — Coastal Grey · 420 sq ft", h: 480, tone:"wood-grey" },
    { id:2, cat:"Kitchen", label:"Open kitchen — Coastal Grey · 280 sq ft", h: 360, tone:"wood-grey" },
    { id:3, cat:"Commercial", label:"Co-working floor — 4,200 sq ft installed in 11 days", h: 520, tone:"wood-grey" },
    { id:4, cat:"Bath", label:"Primary bath — waterproof seam test", h: 380, tone:"wood-grey" },
    { id:5, cat:"Basement", label:"Finished basement — over concrete, no underlay", h: 440, tone:"wood-grey" },
    { id:6, cat:"Living", label:"Loft renovation — radiant heat compatible", h: 320, tone:"wood-grey" },
    { id:7, cat:"Kitchen", label:"Galley kitchen — under-cabinet float", h: 500, tone:"wood-grey" },
    { id:8, cat:"Commercial", label:"Retail showroom — high traffic test", h: 360, tone:"wood-grey" },
    { id:9, cat:"Basement", label:"Mudroom over slab", h: 400, tone:"wood-grey" },
  ];
  const visible = filter === "All" ? rooms : rooms.filter(r => r.cat === filter);

  return (
    <section id="gallery" className="section-pad">
      <div className="wrap">
        <div className="section-label">
          <span className="section-num">04 / Installed</span>
          <span className="hairline" style={{flex:1, height:1, background:"var(--hairline)"}}></span>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"end", marginBottom:48}}>
          <h2 className="serif h-section" style={{fontSize:"clamp(40px, 5.5vw, 80px)", margin:0, textWrap:"balance"}}>
            One floor.<br/>
            <em style={{fontStyle:"italic", color:"var(--accent)"}}>Every room.</em>
          </h2>
          <p style={{fontSize:17, color:"var(--ink-2)", maxWidth:"42ch", lineHeight:1.55}}>
            Drawn from real installs — residential, commercial, and the kind of mixed-use jobs where a single SKU specced across the whole project keeps your reorder simple.
          </p>
        </div>

        <div style={{display:"flex", gap:8, marginBottom:32, flexWrap:"wrap"}}>
          {cats.map(c => (
            <button key={c} className={`chip ${filter===c ? 'active' : ''}`} onClick={() => setFilter(c)}>
              {c}
              {filter===c && <span className="mono" style={{marginLeft:8, opacity:0.6, fontSize:11}}>{c==="All" ? rooms.length : rooms.filter(r=>r.cat===c).length}</span>}
            </button>
          ))}
        </div>

        <div style={{columnCount:3, columnGap:16}} className="masonry">
          {visible.map(r => (
            <div key={r.id} className="card" style={{breakInside:"avoid", marginBottom:16}}>
              <div className={`ph ${r.tone}`} style={{height: r.h, borderRadius:2}}>
                <span className="ph-label">{r.label}</span>
              </div>
              <div style={{display:"flex", justifyContent:"space-between", marginTop:10, fontSize:12, color:"var(--ink-3)"}}>
                <span className="mono" style={{letterSpacing:"0.08em", textTransform:"uppercase"}}>{r.cat}</span>
                <span className="mono">SPC9003</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) { .masonry { column-count: 2 !important; } }
        @media (max-width: 600px) { .masonry { column-count: 1 !important; } }
      `}</style>
    </section>
  );
}

// ───────── FEATURE GRID ─────────
function FeatureGrid() {
  const feats = [
    { ico:"Drop",   t:"100% waterproof", d:"Stone-plastic core absorbs nothing. Mop, hose, leave it standing — the seams shrug it off." },
    { ico:"Shield", t:"Commercial-grade wear", d:"0.3 mm UV-coated wear layer rated AC4 / Class 33 — built to spec for retail, hospitality and rentals." },
    { ico:"Puzzle", t:"Click-lock, float, done", d:"Angle-tap install over concrete, tile, plywood or old vinyl. No glue, no nails, no waste." },
    { ico:"Paw",    t:"Pet & high-traffic proof", d:"Scratch-resistant top film. Tested against dog nails, dropped pans, rolling chairs." },
    { ico:"Wave",   t:"Quiet underfoot", d:"Pre-attached 1 mm IXPE acoustic pad dampens footfall — no separate underlay to spec or ship." },
    { ico:"Leaf",   t:"E0 low-emission", d:"Formaldehyde class E0 with third-party report on request. Safe for kids, pets, sealed-up rentals." },
  ];

  return (
    <section id="why" className="section-pad" style={{background:"var(--paper)"}}>
      <div className="wrap">
        <div className="section-label">
          <span className="section-num">05 / Why this works</span>
          <span style={{flex:1, height:1, background:"var(--hairline)"}}></span>
        </div>

        <h2 className="serif h-section" style={{fontSize:"clamp(40px, 5.5vw, 80px)", margin:"0 0 64px", maxWidth:"18ch", textWrap:"balance"}}>
          Six reasons the spec sheet reads short.
        </h2>

        <div style={{display:"grid", gridTemplateColumns:"repeat(3, 1fr)", gap:0, borderTop:"1px solid var(--hairline)"}} className="feat-grid">
          {feats.map((f, i) => {
            const I = Ico[f.ico];
            return (
              <div key={i} style={{
                padding:"40px 32px 40px 0",
                borderBottom:"1px solid var(--hairline)",
                borderRight: (i % 3 !== 2) ? "1px solid var(--hairline)" : "none",
                paddingLeft: (i % 3 !== 0) ? 32 : 0,
              }}>
                <I s={28} />
                <h3 className="serif h-card" style={{fontSize:24, margin:"24px 0 12px"}}>{f.t}</h3>
                <p style={{fontSize:14.5, color:"var(--ink-2)", margin:0, lineHeight:1.6}}>{f.d}</p>
                <div className="mono" style={{fontSize:10.5, color:"var(--ink-3)", marginTop:24, letterSpacing:"0.12em"}}>0{i+1}</div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) { .feat-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .feat-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

// ───────── CUTAWAY ─────────
function Cutaway() {
  const layers = [
    { t:"UV coating", d:"Cured polyurethane top — scuff & stain barrier", h: 6,  color:"#E8E2D6" },
    { t:"Wear layer · 0.3 mm", d:"Transparent PVC film — AC4 abrasion class", h: 18, color:"#C9C4BA" },
    { t:"Print film", d:"Photographic woodgrain — Coastal Grey", h: 14, color:"#8E8B85" },
    { t:"SPC rigid core · 3.0 mm", d:"Limestone + PVC composite — dimensionally stable, 100% waterproof", h: 72, color:"#5C5A56" },
    { t:"IXPE pad · 1.0 mm", d:"Pre-attached acoustic underlayment — IIC 67", h: 28, color:"#A8A39A" },
  ];
  const [hover, setHover] = React.useState(3);

  return (
    <section className="section-pad" style={{borderTop:"1px solid var(--hairline)"}}>
      <div className="wrap">
        <div className="section-label">
          <span className="section-num">06 / Cross-section</span>
          <span style={{flex:1, height:1, background:"var(--hairline)"}}></span>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:80, alignItems:"start"}} className="cut-grid">
          <div>
            <h2 className="serif h-section" style={{fontSize:"clamp(40px, 5vw, 72px)", margin:0, textWrap:"balance"}}>
              What's under your foot, in five layers.
            </h2>
            <p style={{fontSize:17, color:"var(--ink-2)", marginTop:24, maxWidth:"44ch", lineHeight:1.6}}>
              Hover any layer in the diagram to read its job. Total stack is 4.0 mm — thin enough to float under door swings, rigid enough to bridge subfloor sins up to 2.5 mm per metre.
            </p>

            <div style={{marginTop:40}}>
              {layers.map((l, i) => (
                <div key={i}
                  onMouseEnter={() => setHover(i)}
                  style={{
                    padding:"16px 0", borderTop:"1px solid var(--hairline)", cursor:"pointer",
                    display:"grid", gridTemplateColumns:"auto 1fr auto", gap:16, alignItems:"center",
                    opacity: hover===i ? 1 : 0.55, transition:"opacity .2s",
                  }}>
                  <div style={{width:28, height:14, background:l.color, border:"1px solid var(--hairline)"}}></div>
                  <div>
                    <div style={{fontSize:14, fontWeight:500}}>{l.t}</div>
                    <div style={{fontSize:12.5, color:"var(--ink-3)", marginTop:2}}>{l.d}</div>
                  </div>
                  <div className="mono" style={{fontSize:10.5, color:"var(--ink-3)", letterSpacing:"0.12em"}}>0{i+1}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{position:"sticky", top:120}}>
            <div style={{display:"flex", flexDirection:"column", border:"1px solid var(--hairline)", borderRadius:2, overflow:"hidden", background:"var(--paper)"}}>
              {layers.map((l, i) => (
                <div key={i}
                  onMouseEnter={() => setHover(i)}
                  style={{
                    height: l.h * 4,
                    background: l.color,
                    position:"relative",
                    cursor:"pointer",
                    transition:"all .25s",
                    transform: hover===i ? "scaleX(1.02)" : "scaleX(1)",
                    boxShadow: hover===i ? "inset 0 0 0 2px var(--ink)" : "none",
                  }}>
                  <div className="mono" style={{
                    position:"absolute", left: hover===i ? -8 : -4, top:"50%", transform:"translate(-100%, -50%)",
                    fontSize:10.5, letterSpacing:"0.12em", color: hover===i ? "var(--ink)" : "var(--ink-3)",
                    transition:"all .25s", whiteSpace:"nowrap",
                  }}>
                    {l.t.split(" · ")[0].toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
            <div style={{display:"flex", justifyContent:"space-between", marginTop:16}}>
              <span className="mono" style={{fontSize:11, color:"var(--ink-3)", letterSpacing:"0.08em"}}>TOTAL · 4.0 MM</span>
              <span className="mono" style={{fontSize:11, color:"var(--ink-3)", letterSpacing:"0.08em"}}>SECTION VIEW · 1:1</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) { .cut-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }
      `}</style>
    </section>
  );
}

// ───────── COMPARISON TABLE ─────────
function Compare() {
  const cols = ["CoreLVP SPC", "Engineered hardwood", "Laminate", "Porcelain tile"];
  const rows = [
    ["Waterproof", ["full", "no", "no", "full"]],
    ["Scratch resistance", ["high", "mid", "mid", "high"]],
    ["Price / sq ft", ["$1.97", "$5–12", "$2–4", "$3–8"]],
    ["DIY install", ["yes — click-lock", "no — pro", "yes", "no — pro"]],
    ["Warranty", ["25/15 yr", "25 yr", "15 yr", "lifetime"]],
    ["Underfoot comfort", ["soft (IXPE)", "firm", "firm", "cold/hard"]],
    ["Pet & spill friendly", ["yes", "no", "limited", "yes"]],
    ["Cuts with utility knife", ["yes", "no", "no", "no"]],
  ];

  const Glyph = ({k}) => {
    if (k === "yes" || k === "full") return <Ico.Check s={16} />;
    if (k === "no") return <Ico.X s={14} />;
    return <span style={{fontSize:13}}>{k}</span>;
  };

  return (
    <section className="section-pad" style={{background:"var(--paper)"}}>
      <div className="wrap">
        <div className="section-label">
          <span className="section-num">07 / Vs. the alternatives</span>
          <span style={{flex:1, height:1, background:"var(--hairline)"}}></span>
        </div>

        <h2 className="serif h-section" style={{fontSize:"clamp(40px, 5vw, 72px)", margin:"0 0 56px", maxWidth:"22ch"}}>
          How CoreLVP stacks against everything else on the bid sheet.
        </h2>

        <div className="spec-row head">
          <div>Specification</div>
          {cols.map((c,i) => (
            <div key={i} style={{fontWeight: i===0 ? 600 : 400, color: i===0 ? "var(--ink)" : "var(--ink-3)"}}>{c}</div>
          ))}
        </div>
        {rows.map(([label, vals], i) => (
          <div key={i} className="spec-row">
            <div style={{color:"var(--ink-2)", fontWeight:500}}>{label}</div>
            {vals.map((v, j) => (
              <div key={j} style={{ fontWeight: j===0 ? 600 : 400, color: j===0 ? "var(--ink)" : "var(--ink-2)", display:"flex", alignItems:"center", gap:8 }}>
                <span style={{display:"inline-flex", color: j===0 ? "var(--sage)" : (v === "no" ? "var(--ink-3)" : "var(--ink-2)")}}>
                  <Glyph k={v} />
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

Object.assign(window, { Gallery, FeatureGrid, Cutaway, Compare });
