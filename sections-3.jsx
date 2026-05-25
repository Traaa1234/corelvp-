// ───────── REVIEWS ─────────
function Reviews() {
  const reviews = [
    { n:"Marco Reyes", r:"GC · Austin TX", body:"Floated 2,400 sq ft over old VCT in a rental conversion. Three crew, two days. Punch list was zero seam call-backs at the walkthrough.", stars:5, sqft:"2,400" },
    { n:"Annika Brand", r:"Interior designer · Brooklyn NY", body:"Specced across a full brownstone — kitchen, hallway, basement gym. The grey reads warm under tungsten, cool under daylight. Clients didn't ask for hardwood once.", stars:5, sqft:"1,180" },
    { n:"Property Mgmt Ltd.", r:"Operator · 14-unit walkup", body:"Same SKU, 14 units, three turnovers in a year. We can patch a damaged plank without re-ordering a dye lot. That alone earns its keep.", stars:5, sqft:"6,300" },
    { n:"Devi Anand", r:"Homeowner · Sacramento CA", body:"DIY'd the basement on a wet slab. Used the pre-attached pad, no extra underlay. Six months in, two flood scares, zero swelling at seams.", stars:5, sqft:"720" },
    { n:"Northbound Cafe", r:"Hospitality · Portland OR", body:"Daily mop, drag chairs, dropped portafilters — it just looks like a floor doing its job. No swelling at the espresso machine drain.", stars:5, sqft:"950" },
    { n:"Sam Okafor", r:"GC · Atlanta GA", body:"Quote was honest, pallet showed up palletized correctly, lot-matched. That's 90% of the job for me. The 0.3 mil wear is plenty for residential turns.", stars:5, sqft:"3,800" },
  ];

  return (
    <section className="section-pad">
      <div className="wrap">
        <div className="section-label">
          <span className="section-num">08 / Field notes</span>
          <span style={{flex:1, height:1, background:"var(--hairline)"}}></span>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"end", marginBottom:48}}>
          <h2 className="serif h-section" style={{fontSize:"clamp(40px, 5vw, 72px)", margin:0}}>
            <em style={{fontStyle:"italic"}}>From the crews</em><br/>
            putting it down.
          </h2>
          <div style={{textAlign:"right"}}>
            <div className="serif" style={{fontSize:56, fontWeight:400, letterSpacing:"-0.02em", lineHeight:1}}>4.8</div>
            <div className="mono" style={{fontSize:11, color:"var(--ink-3)", marginTop:4, letterSpacing:"0.08em"}}>2,400+ VERIFIED INSTALLS</div>
          </div>
        </div>

        <div className="scroller">
          {reviews.map((r, i) => (
            <div key={i} style={{
              width:380, flex:"0 0 380px", border:"1px solid var(--hairline)",
              padding:"32px 28px", display:"flex", flexDirection:"column", gap:20, borderRadius:2,
              background: i % 3 === 0 ? "var(--paper)" : "transparent",
            }}>
              <div style={{display:"flex", gap:2, color:"var(--accent)"}}>
                {Array.from({length:r.stars}).map((_,k)=> <Ico.Star key={k} s={14} />)}
              </div>
              <p className="serif" style={{fontSize:20, lineHeight:1.35, margin:0, fontWeight:400, textWrap:"pretty"}}>
                "{r.body}"
              </p>
              <div style={{marginTop:"auto", paddingTop:16, borderTop:"1px solid var(--hairline)", display:"flex", justifyContent:"space-between", alignItems:"baseline"}}>
                <div>
                  <div style={{fontSize:13, fontWeight:600}}>{r.n}</div>
                  <div className="mono" style={{fontSize:10.5, color:"var(--ink-3)", letterSpacing:"0.08em", marginTop:2, textTransform:"uppercase"}}>{r.r}</div>
                </div>
                <div className="mono" style={{fontSize:11, color:"var(--ink-3)", letterSpacing:"0.08em"}}>{r.sqft} sqft</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ───────── FAQ ─────────
function FAQ() {
  const qs = [
    { q:"Can I install over existing tile or vinyl?", a:"Yes — as long as the substrate is flat, clean and the height variance is under 2.5 mm per metre. The 4 mm stack will float over old VCT, ceramic, plywood and most existing LVT." },
    { q:"Is it radiant-heat compatible?", a:"Yes, up to 27 °C (80 °F) surface temperature. Ramp the system slowly on first use; the SPC core is dimensionally stable, but extreme rapid heating can stress the click joints." },
    { q:"Acclimation time?", a:"48 hours in the install space at 18–28 °C is standard. Stack cases flat, off the wall." },
    { q:"What's the return / lot-match policy on volume orders?", a:"15% over-order is industry standard for cut waste — we'll quote that into the pallet. Unopened cases return within 30 days for a 10% restock. All shipments are lot-matched per PO." },
    { q:"Can my crew install it?", a:"Yes. Angle-tap click-lock is faster than laminate; most experienced trim crews are productive on the first plank. We send a one-page installer cheat sheet with every pallet." },
    { q:"Maintenance?", a:"Dry sweep or microfiber, damp mop with pH-neutral cleaner. No wax, no buffing, no refinishing. Replace single damaged planks by un-clicking from the nearest wall." },
    { q:"Warranty fine print?", a:"25-year residential wear-through, 15-year light commercial. Excludes mechanical damage, chemical etching, and installs outside spec. Full doc on request before PO." },
    { q:"Lead time on a pallet?", a:"Stocked goods ship same-week from the US warehouse. Volume orders (5+ pallets) typically lead 3–5 business days. Drop-ship to job site available with notice." },
    { q:"Is the 0.3 mm wear layer enough for commercial?", a:"Rated AC4 / Class 33 — covers light commercial: offices, boutique retail, hospitality lobbies. For heavy industrial we'd spec a thicker wear layer; ask and we'll point you at it." },
  ];
  const [open, setOpen] = React.useState(0);

  return (
    <section id="faq" className="section-pad" style={{background:"var(--paper)"}}>
      <div className="wrap">
        <div style={{display:"grid", gridTemplateColumns:"1fr 1.6fr", gap:80}} className="faq-grid">
          <div>
            <div className="section-num" style={{marginBottom:24}}>09 / Questions</div>
            <h2 className="serif h-section" style={{fontSize:"clamp(36px, 4.5vw, 64px)", margin:0, textWrap:"balance"}}>
              The answers your<br/>spec writer needs.
            </h2>
            <p style={{fontSize:15, color:"var(--ink-2)", marginTop:24, maxWidth:"32ch"}}>
              Need something more specific? Email <a href="mailto:trade@corelvp.com" style={{color:"var(--ink)", textDecoration:"underline", textDecorationColor:"var(--accent)"}}>trade@corelvp.com</a> — a human replies same business day.
            </p>
          </div>

          <div>
            {qs.map((item, i) => (
              <div key={i} className={`faq-item ${open===i ? 'open' : ''}`}>
                <div className="faq-q" onClick={() => setOpen(open===i ? -1 : i)}>
                  <div style={{display:"flex", gap:20, alignItems:"baseline"}}>
                    <span className="mono" style={{fontSize:11, color:"var(--ink-3)", letterSpacing:"0.08em"}}>{String(i+1).padStart(2,'0')}</span>
                    <span className="serif" style={{fontSize:21, fontWeight:400, letterSpacing:"-0.01em"}}>{item.q}</span>
                  </div>
                  <div className="faq-toggle"><Ico.Plus /></div>
                </div>
                <div className="faq-a">
                  <p style={{margin:"0 0 0 40px", fontSize:15, lineHeight:1.6, maxWidth:"60ch"}}>{item.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) { .faq-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }
      `}</style>
    </section>
  );
}

// ───────── ORDER / CALCULATOR ─────────
function OrderWidget({ onPlace }) {
  const [length, setLength] = React.useState(20);
  const [width, setWidth]   = React.useState(16);
  const [waste, setWaste]   = React.useState(10);

  const area = +(length * width).toFixed(0);
  const withWaste = +(area * (1 + waste/100)).toFixed(0);
  const cases = Math.ceil(withWaste / 28);
  const total = +(withWaste * 1.97).toFixed(2);
  const pallets = Math.ceil(cases / 40);
  const ship = total > 2500 ? 0 : (total > 0 ? 285 : 0);

  const [form, setForm] = React.useState({ name:"", company:"", email:"", zip:"", notes:"" });
  const set = (k) => (e) => setForm(f => ({...f, [k]: e.target.value}));

  return (
    <section id="order" className="section-pad" style={{borderTop:"1px solid var(--hairline)"}}>
      <div className="wrap">
        <div className="section-label">
          <span className="section-num">10 / Quote a job</span>
          <span style={{flex:1, height:1, background:"var(--hairline)"}}></span>
        </div>

        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:80}} className="order-grid">
          <div>
            <h2 className="serif h-section" style={{fontSize:"clamp(40px, 5vw, 76px)", margin:0, textWrap:"balance"}}>
              Two numbers. <em style={{fontStyle:"italic", color:"var(--accent)"}}>One pallet.</em>
            </h2>
            <p style={{fontSize:17, color:"var(--ink-2)", marginTop:24, maxWidth:"42ch", lineHeight:1.55}}>
              Type the rough room footprint. We'll add 10% waste, round up to full cases, and quote shipping. PO confirmation within one business day; pallet leaves the warehouse same week.
            </p>

            {/* Calculator */}
            <div style={{marginTop:48, border:"1px solid var(--hairline)", padding:32, background:"var(--paper)", borderRadius:2}}>
              <div className="eyebrow" style={{marginBottom:24}}>Square-foot calculator</div>
              <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:24}}>
                <div>
                  <label className="field-label">Length (ft)</label>
                  <input className="input" type="number" value={length} min="1" onChange={e => setLength(+e.target.value || 0)} />
                </div>
                <div>
                  <label className="field-label">Width (ft)</label>
                  <input className="input" type="number" value={width} min="1" onChange={e => setWidth(+e.target.value || 0)} />
                </div>
                <div>
                  <label className="field-label">Waste %</label>
                  <input className="input" type="number" value={waste} min="0" max="25" onChange={e => setWaste(+e.target.value || 0)} />
                </div>
              </div>

              <div style={{display:"grid", gridTemplateColumns:"repeat(4, 1fr)", gap:16, marginTop:32, paddingTop:24, borderTop:"1px solid var(--hairline)"}}>
                {[
                  ["Area",      `${area} sq ft`],
                  ["With waste",`${withWaste} sq ft`],
                  ["Cases",     `${cases} × 28 sf`],
                  ["Pallets",   pallets > 0 ? `${pallets}` : "—"],
                ].map(([k,v], i) => (
                  <div key={i}>
                    <div className="mono" style={{fontSize:10.5, color:"var(--ink-3)", letterSpacing:"0.12em", textTransform:"uppercase"}}>{k}</div>
                    <div className="serif" style={{fontSize:22, fontWeight:400, marginTop:6, letterSpacing:"-0.01em"}}>{v}</div>
                  </div>
                ))}
              </div>

              <div style={{display:"flex", justifyContent:"space-between", alignItems:"baseline", marginTop:32, paddingTop:24, borderTop:"1px solid var(--hairline)"}}>
                <div>
                  <div className="mono" style={{fontSize:10.5, color:"var(--ink-3)", letterSpacing:"0.12em"}}>MATERIAL · $1.97 / sf</div>
                  <div className="mono" style={{fontSize:10.5, color:"var(--ink-3)", letterSpacing:"0.12em", marginTop:4}}>
                    SHIPPING · {ship === 0 && total > 0 ? "free (over $2,500)" : `$${ship}`}
                  </div>
                </div>
                <div style={{textAlign:"right"}}>
                  <div className="mono" style={{fontSize:10.5, color:"var(--ink-3)", letterSpacing:"0.12em"}}>ESTIMATED TOTAL</div>
                  <div className="serif" style={{fontSize:48, fontWeight:400, letterSpacing:"-0.02em", lineHeight:1, marginTop:6}}>
                    ${(total + ship).toLocaleString(undefined,{minimumFractionDigits:2})}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div>
            <div className="eyebrow" style={{marginBottom:24}}>Contact</div>
            <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:24}}>
              <div><label className="field-label">Name</label><input className="input" placeholder="" value={form.name} onChange={set("name")}/></div>
              <div><label className="field-label">Company</label><input className="input" placeholder="" value={form.company} onChange={set("company")}/></div>
              <div><label className="field-label">Email</label><input className="input" placeholder="" value={form.email} onChange={set("email")}/></div>
              <div><label className="field-label">Ship-to ZIP</label><input className="input" placeholder="" value={form.zip} onChange={set("zip")}/></div>
              <div style={{gridColumn:"1 / -1"}}><label className="field-label">Notes (lift gate, dock, timing…)</label><textarea className="input" rows="3" style={{resize:"vertical"}} value={form.notes} onChange={set("notes")}/></div>
            </div>

            <div style={{marginTop:40}}>
              <button className="btn btn-primary" style={{width:"100%"}}
                      onClick={() => onPlace({ area: withWaste, total: total + ship, ...form })}>
                Send quote request <Ico.Arrow s={16} />
              </button>
              <p className="mono" style={{fontSize:10.5, color:"var(--ink-3)", marginTop:16, letterSpacing:"0.08em", textAlign:"center"}}>
                NO PAYMENT NOW · QUOTE REPLY WITHIN 1 BUSINESS DAY
              </p>
            </div>

            <div style={{marginTop:48, paddingTop:32, borderTop:"1px solid var(--hairline)"}}>
              <div className="eyebrow" style={{marginBottom:16}}>Volume desk</div>
              <p style={{fontSize:15, color:"var(--ink-2)", lineHeight:1.6, marginTop:0}}>
                Quoting more than 10 pallets, a multi-site rollout, or a state-bid spec? Skip the form — <a href="mailto:volume@corelvp.com" style={{color:"var(--ink)", textDecoration:"underline", textDecorationColor:"var(--accent)"}}>volume@corelvp.com</a> or call <span style={{whiteSpace:"nowrap", fontVariantNumeric:"tabular-nums"}}>(415) 555-0179</span>.
              </p>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) { .order-grid { grid-template-columns: 1fr !important; gap: 48px !important; } }
      `}</style>
    </section>
  );
}

// ───────── FOOTER ─────────
function Footer() {
  return (
    <footer style={{background:"var(--ink)", color:"var(--bone)", paddingTop:96, paddingBottom:40}}>
      <div className="wrap">
        {/* Newsletter */}
        <div style={{display:"grid", gridTemplateColumns:"1.4fr 1fr", gap:80, paddingBottom:80, borderBottom:"1px solid rgba(244,240,232,0.15)"}} className="news-grid">
          <h3 className="serif" style={{fontSize:"clamp(36px, 4vw, 60px)", margin:0, fontWeight:300, letterSpacing:"-0.02em", lineHeight:1, textWrap:"balance"}}>
            $50 off your first pallet.<br/>
            <em style={{fontStyle:"italic", color:"var(--accent)"}}>One email a month, ever.</em>
          </h3>
          <div style={{alignSelf:"end"}}>
            <div style={{display:"flex", borderBottom:"1px solid rgba(244,240,232,0.3)", paddingBottom:8}}>
              <input className="input" placeholder="your@company.com" style={{color:"var(--bone)", borderBottom:"none", padding:"8px 0"}}/>
              <button className="btn btn-quiet" style={{color:"var(--bone)", padding:"0 8px", height:"auto"}}>Subscribe <Ico.Arrow s={14}/></button>
            </div>
            <p className="mono" style={{fontSize:10.5, color:"rgba(244,240,232,0.6)", marginTop:16, letterSpacing:"0.08em"}}>
              NEW DROPS · SPEC SHEET UPDATES · CONTRACTOR-ONLY PRICING. ZERO MARKETING NOISE.
            </p>
          </div>
        </div>

        {/* Columns */}
        <div style={{display:"grid", gridTemplateColumns:"1.4fr repeat(4, 1fr)", gap:48, padding:"64px 0"}} className="foot-grid">
          <div>
            <Wordmark size={22} color="var(--bone)" />
            <p style={{fontSize:13, lineHeight:1.6, color:"rgba(244,240,232,0.7)", marginTop:24, maxWidth:"32ch"}}>
              Single-SKU SPC flooring for contractors who'd rather order one pallet than spec a catalog.
            </p>
          </div>
          {[
            ["Shop", ["Coastal Grey · SPC9003","Order sample","Quote a pallet","Volume desk"]],
            ["Resources", ["Install guide (PDF)","Care & maintenance","Warranty doc","Spec sheet"]],
            ["Company", ["About","Sustainability","Press","Contact"]],
            ["Legal", ["Warranty terms","Returns","Privacy","Accessibility"]],
          ].map(([h, items], i) => (
            <div key={i}>
              <div className="mono" style={{fontSize:10.5, letterSpacing:"0.12em", color:"rgba(244,240,232,0.5)", textTransform:"uppercase", marginBottom:20}}>{h}</div>
              <ul style={{listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:10}}>
                {items.map((it, j) => (
                  <li key={j}><a href="#" style={{color:"var(--bone)", textDecoration:"none", fontSize:14, opacity:0.85}}>{it}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:32, borderTop:"1px solid rgba(244,240,232,0.15)", flexWrap:"wrap", gap:24}}>
          <div className="mono" style={{fontSize:10.5, letterSpacing:"0.12em", color:"rgba(244,240,232,0.5)"}}>
            © 2026 CORELVP · DESIGNED & STOCKED IN THE USA
          </div>
          <div style={{display:"flex", gap:16, alignItems:"center"}}>
            {["FloorScore *", "GreenGuard *", "CARB Phase 2 *", "E0 emission"].map((c, i) => (
              <span key={i} className="mono" style={{fontSize:10.5, letterSpacing:"0.08em", color:"rgba(244,240,232,0.6)", border:"1px solid rgba(244,240,232,0.2)", padding:"6px 10px", borderRadius:2}}>{c}</span>
            ))}
          </div>
        </div>
        <div className="mono" style={{fontSize:10, color:"rgba(244,240,232,0.4)", marginTop:16, letterSpacing:"0.08em"}}>
          * CERTIFICATIONS PENDING REVIEW — DOCUMENTS AVAILABLE ON REQUEST
        </div>
      </div>

      <style>{`
        @media (max-width: 920px) {
          .news-grid { grid-template-columns: 1fr !important; gap: 32px !important; }
          .foot-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </footer>
  );
}

Object.assign(window, { Reviews, FAQ, OrderWidget, Footer });
