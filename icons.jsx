// Hand-rolled minimal line icons — sized via parent font-size/stroke
const Ico = {
  Drop: ({s=24}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3c3.5 4 6 7 6 10.5A6 6 0 0 1 6 13.5C6 10 8.5 7 12 3z"/></svg>
  ),
  Shield: ({s=24}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M9 12l2 2 4-4"/></svg>
  ),
  Puzzle: ({s=24}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8h4V6a2 2 0 0 1 4 0v2h4v4h2a2 2 0 0 1 0 4h-2v4H4v-4H2a2 2 0 0 1 0-4h2V8z"/></svg>
  ),
  Paw: ({s=24}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="9" r="2"/><circle cx="18" cy="9" r="2"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="5" r="2"/><path d="M12 13c-3.5 0-6 2.5-6 5 0 1.5 1 2.5 2.5 2.5 1 0 1.5-.5 3.5-.5s2.5.5 3.5.5C17 20.5 18 19.5 18 18c0-2.5-2.5-5-6-5z"/></svg>
  ),
  Wave: ({s=24}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M3 17c2-3 4-3 6 0s4 3 6 0 4-3 6 0" opacity=".5"/></svg>
  ),
  Leaf: ({s=24}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 19c0-7 6-13 14-13 0 8-6 14-13 14-1 0-1-1-1-1z"/><path d="M5 19l8-8"/></svg>
  ),
  Cart: ({s=20}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4h2l2.5 11h11l2-8H6"/><circle cx="9" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg>
  ),
  Star: ({s=14, fill="currentColor"}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill={fill} stroke="none"><path d="M12 2l2.9 6.9 7.4.6-5.6 4.9 1.7 7.3L12 17.8 5.6 21.7l1.7-7.3L1.7 9.5l7.4-.6L12 2z"/></svg>
  ),
  Arrow: ({s=18, dir="right"}) => {
    const r = { right: 0, left: 180, up: -90, down: 90 }[dir];
    return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" style={{transform:`rotate(${r}deg)`}}><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg>;
  },
  Plus: ({s=14}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
  ),
  Check: ({s=16}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12l5 5L20 6"/></svg>
  ),
  Minus: ({s=14}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 12h14"/></svg>
  ),
  X: ({s=16}) => (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 5l14 14M19 5l-14 14"/></svg>
  ),
};

// CoreLVP wordmark — letters with a horizontal plank-line motif under "CORE"
const Wordmark = ({color="currentColor", size=22}) => (
  <div style={{display:"flex", alignItems:"baseline", gap:6, color, fontFamily:"Fraunces, serif", fontWeight:500, fontSize:size, letterSpacing:"-0.01em", lineHeight:1}}>
    <span style={{position:"relative"}}>
      Core
      <span style={{position:"absolute", left:0, right:"-2px", bottom:"-4px", height:"2px", background:"currentColor", opacity:.9}}></span>
      <span style={{position:"absolute", left:"30%", right:"-2px", bottom:"-8px", height:"1px", background:"currentColor", opacity:.5}}></span>
    </span>
    <span style={{fontWeight:400, fontFamily:"'JetBrains Mono', monospace", fontSize: size*0.55, letterSpacing:"0.04em"}}>LVP</span>
  </div>
);

Object.assign(window, { Ico, Wordmark });
