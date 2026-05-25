// ───────── NAV ─────────
function Nav({ cartCount, onSampleClick }) {
  const [solid, setSolid] = React.useState(false);
  React.useEffect(() => {
    const fn = () => setSolid(window.scrollY > 60);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  return (
    <nav className={`nav ${solid ? 'solid' : 'translucent'}`}>
      <div className="wrap">
        <div className="nav-inner">
          <a href="#top" aria-label="CoreLVP home">
            <Wordmark size={20} />
          </a>
          <div className="nav-links">
            <a href="#product">Product</a>
            <a href="#why">Why SPC</a>
            <a href="#gallery">Inspiration</a>
            <a href="#order">Volume orders</a>
            <a href="#faq">FAQ</a>
          </div>
          <div className="nav-right">
            <button className="btn btn-quiet" aria-label="cart" style={{display:"flex", alignItems:"center", gap:8}}>
              <Ico.Cart s={18} />
              <span style={{fontSize:13, opacity:0.7}}>{cartCount}</span>
            </button>
            <button className="btn btn-primary" onClick={onSampleClick} style={{height:42, padding:"0 18px", fontSize:13}}>
              Request a sample
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

// ───────── HERO ─────────
function Hero({ headline, sub }) {
  return (
    <section id="top" style={{ position:"relative", overflow:"hidden" }}>
      <div className="wood-grey" style={{ position:"absolute", inset:0, opacity:1 }}>
        <div style={{position:"absolute", inset:0, background:"linear-gradient(180deg, rgba(20,18,16,0.55), rgba(20,18,16,0.85))"}} />
      </div>

      <div className="wrap" style={{position:"relative", paddingTop:160, paddingBottom:120, color:"#F4F0E8", minHeight:"94vh", display:"flex", flexDirection:"column", justifyContent:"flex-end"}}>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", fontFamily:"'JetBrains Mono', monospace", fontSize:11, letterSpacing:"0.14em", textTransform:"uppercase", opacity:0.8, marginBottom:48}}>
          <span>SKU SPC9003 · Coastal Grey</span>
          <span>4.0 mm · 0.3 mm wear · 1.0 mm IXPE</span>
        </div>

        <h1 className="serif h-display" style={{ fontSize:"clamp(56px, 9vw, 144px)", margin:0, maxWidth:"14ch", textWrap:"balance" }}>
          {headline}
        </h1>

        <p style={{maxWidth:"54ch", fontSize:"clamp(16px, 1.4vw, 19px)", lineHeight:1.55, opacity:0.85, marginTop:32}}>
          {sub}
        </p>

        <div style={{display:"flex", gap:16, marginTop:40, flexWrap:"wrap"}}>
          <a href="#order" className="btn btn-primary" style={{background:"#F4F0E8", color:"#1C1A18"}}>
            Quote a pallet <Ico.Arrow s={16} />
          </a>
          <a href="#product" className="btn btn-ghost" style={{color:"#F4F0E8", borderColor:"rgba(244,240,232,0.3)"}}>
            See full spec
          </a>
        </div>

        <div style={{position:"absolute", right:56, bottom:120, textAlign:"right", maxWidth:280, display:"none"}}></div>
      </div>

      {/* Trust strip */}
      <div style={{position:"relative", borderTop:"1px solid rgba(244,240,232,0.15)", color:"#F4F0E8", background:"rgba(20,18,16,0.55)", backdropFilter:"blur(8px)"}}>
        <div className="wrap" style={{display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:0}}>
          {[
            { k:"$1.97", v:"per sq ft / volume" },
            { k:"100%", v:"waterproof core" },
            { k:"25 / 15 yr", v:"residential · commercial" },
            { k:"4.0 mm", v:"plank + 1mm IXPE pad" },
          ].map((t,i) => (
            <div key={i} style={{ padding:"28px 24px", borderLeft: i===0 ? "none" : "1px solid rgba(244,240,232,0.15)" }}>
              <div className="serif" style={{fontSize:"clamp(22px, 2.4vw, 30px)", fontWeight:400, letterSpacing:"-0.02em"}}>{t.k}</div>
              <div className="mono" style={{fontSize:10.5, letterSpacing:"0.12em", textTransform:"uppercase", opacity:0.7, marginTop:6}}>{t.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────── PRESS BAR ─────────
function PressBar() {
  const press = ["Architectural Digest", "Dwell", "HGTV", "This Old House", "Apartment Therapy"];
  return (
    <section style={{padding:"56px 0", borderBottom:"1px solid var(--hairline)"}}>
      <div className="wrap">
        <div className="eyebrow" style={{textAlign:"center", marginBottom:28}}>As specified in</div>
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", flexWrap:"wrap", gap:32, opacity:0.7}}>
          {press.map((p,i) => (
            <span key={i} className="serif" style={{fontSize:"clamp(15px, 1.6vw, 21px)", fontWeight:400, letterSpacing:"-0.01em", fontStyle: i%2 ? "italic" : "normal"}}>{p}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────── PRODUCT DETAIL (single SKU + color variants) ─────────
function ProductDetail({ addToCart }) {
  const swatches = [
    { id:"SPC9003", name:"Coastal Grey", status:"In stock", tone:"wood-grey" },
    { id:"SPC9012", name:"Smoked Oak",   status:"Coming soon", tone:"wood-warm" },
    { id:"SPC9024", name:"Burnt Walnut", status:"Coming soon", tone:"wood-dark" },
  ];
  const [active, setActive] = React.useState(0);
  const variant = swatches[active];

  return (
    <section id="product" className="section-pad" style={{background:"var(--paper)"}}>
      <div className="wrap">
        <div style={{display:"grid", gridTemplateColumns:"1.05fr 1fr", gap:80, alignItems:"start"}} className="prod-grid">
          {/* Image */}
          <div>
            <div className={`ph ${variant.tone}`} style={{aspectRatio:"4/5", borderRadius:2}}>
              <span className="ph-label">Lifestyle · {variant.name} installed · supplied by client</span>
            </div>
            <div style={{display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:8, marginTop:8}}>
              {[0,1,2,3].map(i => (
                <div key={i} className={`ph ${variant.tone}`} style={{aspectRatio:"1/1", borderRadius:2, opacity: i===0 ? 1 : 0.5}}>
                  <span className="ph-label" style={{fontSize:9}}>shot {i+1}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Spec */}
          <div style={{position:"sticky", top:120}}>
            <div className="eyebrow">Single SKU · stocked deep</div>
            <h2 className="serif h-display" style={{fontSize:"clamp(48px, 6vw, 84px)", margin:"12px 0 0", textWrap:"balance"}}>
              {variant.name}.
            </h2>
            <p style={{fontSize:17, color:"var(--ink-2)", maxWidth:"50ch", marginTop:20, lineHeight:1.55}}>
              A photographic grey wood-look plank on a stone-plastic core, pre-attached IXPE underlayment, click-lock install over almost any subfloor. Built to spec for commercial-grade abuse and high-traffic resi.
            </p>

            {/* Color picker */}
            <div style={{marginTop:40}}>
              <div className="eyebrow" style={{marginBottom:14}}>Finish · {variant.id}</div>
              <div style={{display:"flex", gap:12}}>
                {swatches.map((s, i) => (
                  <button key={s.id} onClick={() => setActive(i)} aria-label={s.name}
                    style={{
                      width:64, height:84, padding:0, border: active===i ? "1px solid var(--ink)" : "1px solid var(--hairline)",
                      borderRadius:2, overflow:"hidden", cursor:"pointer", background:"transparent", position:"relative",
                      outline: active===i ? "3px solid var(--bone-2)" : "none", outlineOffset: 2,
                    }}>
                    <div className={s.tone} style={{position:"absolute", inset:0}} />
                    {s.status !== "In stock" && (
                      <div style={{position:"absolute", inset:0, background:"rgba(244,240,232,0.6)"}} />
                    )}
                  </button>
                ))}
              </div>
              <div className="mono" style={{fontSize:11, color:"var(--ink-3)", marginTop:10, letterSpacing:"0.08em"}}>
                {variant.status.toUpperCase()} · {variant.id}
              </div>
            </div>

            {/* Spec sheet */}
            <div style={{marginTop:40, borderTop:"1px solid var(--hairline)"}}>
              {[
                ["Total thickness", "4.0 mm (3.0 mm SPC core + 1.0 mm IXPE pad)"],
                ["Wear layer", "0.3 mm UV-coated commercial grade"],
                ["Plank size", "1220 × 180 mm · 4V micro-bevel"],
                ["Install", "Angle-tap click-lock · floats over concrete, tile, plywood"],
                ["Class rating", "AC4 · Class 33 commercial / 23 domestic"],
                ["Warranty", "25-yr residential · 15-yr light commercial"],
                ["Emissions", "E0 / Low-VOC formaldehyde — third-party report on request"],
                ["Coverage", "20 planks per case · 2.6 m² · ≈28 sq ft"],
              ].map(([k,v], i) => (
                <div key={i} style={{display:"grid", gridTemplateColumns:"180px 1fr", padding:"14px 0", borderBottom:"1px solid var(--hairline)", fontSize:14, alignItems:"start"}}>
                  <div className="mono" style={{fontSize:11, color:"var(--ink-3)", letterSpacing:"0.08em", textTransform:"uppercase"}}>{k}</div>
                  <div style={{color:"var(--ink)"}}>{v}</div>
                </div>
              ))}
            </div>

            {/* Buy */}
            <div style={{marginTop:32, display:"flex", justifyContent:"space-between", alignItems:"flex-end", gap:24, flexWrap:"wrap"}}>
              <div>
                <div className="serif" style={{fontSize:48, fontWeight:400, letterSpacing:"-0.02em", lineHeight:1}}>
                  $1.97<span style={{fontSize:16, fontFamily:"'JetBrains Mono', monospace", color:"var(--ink-3)", marginLeft:6}}>/sq ft</span>
                </div>
                <div className="mono" style={{fontSize:11, color:"var(--ink-3)", marginTop:8, letterSpacing:"0.08em", textTransform:"uppercase"}}>
                  Volume break at 2,000 sq ft · pallet 1,120 sq ft
                </div>
              </div>
              <div style={{display:"flex", gap:12}}>
                <button className="btn btn-ghost" onClick={() => addToCart('sample')}>Order sample · $5</button>
                <a href="#order" className="btn btn-primary">Quote pallet <Ico.Arrow s={16} /></a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) {
          .prod-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}

Object.assign(window, { Nav, Hero, PressBar, ProductDetail });
