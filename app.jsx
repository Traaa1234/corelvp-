// ─────────── APP ───────────
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": "warm",
  "headline": "Floors that outlast the chaos.",
  "sub": "Single-SKU waterproof SPC plank — pre-attached IXPE pad, 25-year residential warranty, palletized for contractors who reorder by the truckload.",
  "italics": true
}/*EDITMODE-END*/;

const HEADLINE_OPTIONS = [
  "Floors that outlast the chaos.",
  "One SKU. Every floor. Done.",
  "Specified. Stocked. Shipped.",
  "Built to spec, priced for the bid.",
];

const SUB_OPTIONS = [
  "Single-SKU waterproof SPC plank — pre-attached IXPE pad, 25-year residential warranty, palletized for contractors who reorder by the truckload.",
  "4 mm of stone-plastic core and a 1 mm acoustic pad. Floats over almost anything. $1.97 a square foot, lot-matched, freight included over $2,500.",
  "We sell one floor: a 4 mm SPC plank in Coastal Grey. Stocked deep, priced flat, palletized for the crew that needs it Monday.",
];

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [cart, setCart] = React.useState([]);
  const addToCart = (item) => setCart(c => [...c, item]);

  // sync palette to root
  React.useEffect(() => {
    document.body.setAttribute('data-palette', t.palette);
  }, [t.palette]);

  const [confirm, setConfirm] = React.useState(null);

  const onPlace = (data) => setConfirm(data);

  return (
    <>
      <Nav cartCount={cart.length} onSampleClick={() => addToCart('sample')} />
      <Hero headline={t.headline} sub={t.sub} />
      <PressBar />
      <ProductDetail addToCart={addToCart} />
      <Gallery />
      <FeatureGrid />
      <Cutaway />
      <Compare />
      <Reviews />
      <FAQ />
      <OrderWidget onPlace={onPlace} />
      <Footer />

      {confirm && (
        <div onClick={() => setConfirm(null)} style={{
          position:"fixed", inset:0, background:"rgba(20,18,16,0.6)", zIndex:100,
          display:"grid", placeItems:"center", padding:24,
        }}>
          <div onClick={e => e.stopPropagation()} style={{
            background:"var(--paper)", color:"var(--ink)", maxWidth:560, width:"100%",
            padding:48, borderRadius:2, position:"relative",
          }}>
            <button onClick={() => setConfirm(null)} style={{
              position:"absolute", top:16, right:16, background:"transparent", border:"none",
              cursor:"pointer", color:"var(--ink-2)",
            }} aria-label="close"><Ico.X s={18}/></button>
            <div className="eyebrow" style={{marginBottom:16}}>Quote request received</div>
            <h3 className="serif" style={{fontSize:40, fontWeight:400, letterSpacing:"-0.02em", margin:0, lineHeight:1.05}}>
              Thanks{confirm.name ? `, ${confirm.name.split(' ')[0]}` : ""}.
            </h3>
            <p style={{marginTop:20, fontSize:15, color:"var(--ink-2)", lineHeight:1.6}}>
              We'll reply within one business day with lot-matched pricing on <strong>{confirm.area} sq ft</strong> ({(confirm.area / 28 | 0) + 1} cases) and a freight quote to <strong>{confirm.zip || "your ZIP"}</strong>.
            </p>
            <p style={{marginTop:16, fontSize:14, color:"var(--ink-3)"}}>
              Material estimate: <strong style={{color:"var(--ink)"}}>${confirm.total.toLocaleString(undefined,{minimumFractionDigits:2})}</strong> · freight TBD on quote.
            </p>
          </div>
        </div>
      )}

      <TweaksPanel title="Tweaks">
        <TweakSection label="Palette" />
        <TweakRadio label="Tone" value={t.palette} options={[
          {value:"warm", label:"Warm"},
          {value:"cool", label:"Cool"},
          {value:"dark", label:"Dark"},
        ]} onChange={v => setTweak('palette', v)} />
        <TweakSection label="Hero copy" />
        <TweakSelect label="Headline" value={t.headline} options={HEADLINE_OPTIONS.map(o => ({value:o, label:o}))} onChange={v => setTweak('headline', v)} />
        <TweakSelect label="Subhead" value={t.sub} options={SUB_OPTIONS.map((o,i) => ({value:o, label: `Option ${i+1}: ${o.slice(0, 40)}…`}))} onChange={v => setTweak('sub', v)} />
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
