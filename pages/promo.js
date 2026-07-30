import { useEffect, useRef, useState, useCallback } from "react";
import Head from "next/head";

const BLINKIT_FAVICON = "data:image/png;base64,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";

const TOTAL = 45;

// ── Viewport scale hook: scales promo to fit any screen, desktop proportions preserved ──
function useViewportScale() {
  const [scale, setScale] = useState(1);
  const [isPortrait, setIsPortrait] = useState(false);
  useEffect(() => {
    const DESIGN_W = 1440; // design width
    const DESIGN_H = 900;  // design height
    function update() {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const portrait = vh > vw;
      setIsPortrait(portrait);
      if (vw >= DESIGN_W) {
        setScale(1); // desktop: no scaling needed
        return;
      }
      // Scale to fit viewport width, maintaining design ratio
      const scaleByW = vw / DESIGN_W;
      const scaleByH = vh / DESIGN_H;
      setScale(Math.min(scaleByW, scaleByH));
    }
    update();
    window.addEventListener("resize", update);
    window.addEventListener("orientationchange", update);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);
  return { scale, isPortrait };
}

function PortraitHint() {
  return (
    <div style={{
      position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)",
      background:"rgba(0,0,0,0.7)", borderRadius:40, padding:"10px 20px",
      display:"flex", alignItems:"center", gap:10, zIndex:999,
      fontFamily:"-apple-system, BlinkMacSystemFont, 'Inter', sans-serif",
      pointerEvents:"none",
    }}>
      <span style={{ fontSize:20 }}>↺</span>
      <span style={{ fontSize:13, color:"rgba(255,255,255,0.8)", whiteSpace:"nowrap" }}>Rotate for best experience</span>
    </div>
  );
}
const FF = "-apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Inter', sans-serif";
const GREEN = "#0C831F";
const YELLOW = "#F8C200";
const DARK = "#1A1A1A";
const LIGHT_BG = "#EEF2F7";
const DARK_BG = "#0D1117";

// ── easing ─────────────────────────────────────────────────────────────────
const clamp = (v,lo,hi) => Math.max(lo,Math.min(hi,v));
const p  = (t,a,b) => clamp((t-a)/(b-a),0,1);
const eo = x => 1-Math.pow(1-x,3);
const ei = x => x*x*x;
const eio= x => x<0.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
const lr = (a,b,t) => a+(b-a)*t;

// ── Rolling counter: animates from 1 to 1370 (lakhs->crores) ──────────────
function RollingCounter({ t, triggerAt=28.2, dur=2.5 }) {
  const progress = eo(p(t, triggerAt, triggerAt + dur));
  const value = Math.round(lr(1, 1370, progress));
  // Format: 1-99: plain, 100-999: hundreds, 1000-99999: lakhs, 100000+: crores
  let display;
  if (value < 100)       display = value.toString();
  else if (value < 1000) display = value.toString();
  else if (value < 100000) display = (value/100).toFixed(0) + " L";
  else display = (value/100).toFixed(1) + " Cr";
  // Actually we want: show as raw count going 1 -> 1370, format nicely
  // 1370 = 13.7 Cr in rupees (13,70,00,000 / 10,00,000 = 1370 lakh, / 100 = 13.7 Cr)
  let fmt;
  if (value < 100)         fmt = value.toString();
  else if (value < 10000)  fmt = value.toLocaleString('en-IN');
  else if (value < 100000) fmt = (value/100).toFixed(0) + " Lakh";
  else                     fmt = (value/100000).toFixed(1) + " Cr";
  // cleaner: count to 1370, display as lakh until 100, then crore
  let label;
  if (value < 100)        label = value + " Lakh";
  else if (value < 1000)  label = value + " Lakh";
  else                    label = (value/100).toFixed(1) + " Cr";
  return <>{label}</>;
}

// ── Blinkit wordmark ───────────────────────────────────────────────────────
function BlinkitText({ size=40, dark=true }) {
  const c = dark ? DARK : "#fff";
  return (
    <div style={{ fontFamily:FF, fontSize:size, fontWeight:900, letterSpacing:-1.5, lineHeight:1 }}>
      <span style={{ color:c }}>blink</span><span style={{ color:GREEN }}>it</span>
    </div>
  );
}

// ── Full iPhone 15 shell -- exact replica of app's .phone CSS ──────────────
function IPhoneShell({ children, scale=1 }) {
  const W = 390, H = 844;
  return (
    <div style={{
      width: W, height: H,
      background: "#1C1C1E",
      borderRadius: 55,
      border: "2px solid #3A3A3C",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 0 0 1px #555, 0 40px 90px rgba(0,0,0,0.55)",
      flexShrink: 0,
      transform: `scale(${scale})`,
      transformOrigin: "center center",
    }}>
      {/* Left buttons */}
      <div style={{ position:"absolute", left:-5, top:108, width:4, height:32, background:"#3A3A3C", borderRadius:"3px 0 0 3px", zIndex:20,
        boxShadow:"0 50px 0 #3A3A3C, 0 94px 0 #3A3A3C" }}/>
      {/* Right button */}
      <div style={{ position:"absolute", right:-5, top:162, width:4, height:74, background:"#3A3A3C", borderRadius:"0 3px 3px 0", zIndex:20 }}/>
      {/* Screen */}
      <div style={{ background:"#fff", borderRadius:53, overflow:"hidden", display:"flex", flexDirection:"column", height:"100%" }}>
        {children}
      </div>
    </div>
  );
}

// ── Status bar (matches app exactly) ──────────────────────────────────────
function StatusBar() {
  return (
    <div style={{ background:"#fff", height:56, display:"flex", alignItems:"flex-end", justifyContent:"space-between", padding:"0 28px 10px", position:"relative", flexShrink:0 }}>
      <span style={{ fontSize:15, fontWeight:700, color:DARK }}>9:41</span>
      <div style={{ position:"absolute", top:12, left:"50%", transform:"translateX(-50%)", width:120, height:36, background:"#1C1C1E", borderRadius:20, display:"flex", alignItems:"center", justifyContent:"center", gap:10 }}>
        <div style={{ width:22, height:10, background:"#2C2C2E", borderRadius:7, border:"1.5px solid #444" }}/>
        <div style={{ width:10, height:10, background:"#2C2C2E", borderRadius:"50%", border:"1.5px solid #444" }}/>
      </div>
      <div style={{ display:"flex", alignItems:"center", gap:6 }}>
        <div style={{ display:"flex", alignItems:"flex-end", gap:2, height:12 }}>
          {[4,6,9,12].map(h=><div key={h} style={{ width:3, height:h, background:DARK, borderRadius:1 }}/>)}
        </div>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <circle cx="8" cy="10.5" r="1.4" fill={DARK}/>
          <path d="M4.8 7.5a4.5 4.5 0 016.4 0" stroke={DARK} strokeWidth="1.5" strokeLinecap="round"/>
          <path d="M2 4.8a8.5 8.5 0 0112 0" stroke={DARK} strokeWidth="1.5" strokeLinecap="round"/>
        </svg>
        <div style={{ display:"flex", alignItems:"center", gap:1 }}>
          <div style={{ width:24, height:12, border:"1.5px solid #1A1A1A", borderRadius:3, padding:"1.5px" }}>
            <div style={{ width:"100%", height:"100%", background:DARK, borderRadius:1.5 }}/>
          </div>
          <div style={{ width:2, height:5, background:DARK, borderRadius:"0 1.5px 1.5px 0" }}/>
        </div>
      </div>
    </div>
  );
}

// ── Checkout screen (full, scrollable) ────────────────────────────────────
function CheckoutScreen({ scrollY=0 }) {
  const items = [
    { e:"🥛", n:"Amul Taaza Toned Milk",        w:"1 L",   p:28, q:2 },
    { e:"🍞", n:"Britannia Whole Wheat Bread",   w:"400 g", p:40, q:1 },
    { e:"🥚", n:"Farm Fresh White Eggs",         w:"6 pcs", p:54, q:1 },
    { e:"☕", n:"Nescafe Classic Instant Coffee", w:"50 g",  p:120,q:1 },
  ];
  const total = items.reduce((s,i)=>s+i.p*i.q,0);
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", fontFamily:FF }}>
      <StatusBar/>
      <div style={{ background:"#fff", height:50, display:"flex", alignItems:"center", padding:"0 16px", borderBottom:"1px solid #EFEFEF", flexShrink:0 }}>
        <span style={{ fontSize:26, color:DARK, marginRight:8 }}>‹</span>
        <span style={{ flex:1, textAlign:"center", fontSize:17, fontWeight:600, color:DARK }}>Checkout</span>
        <span style={{ fontSize:13.5, fontWeight:600, color:GREEN }}>🛒 Share</span>
      </div>
      <div style={{ flex:1, background:"#F2F3F7", overflow:"hidden", position:"relative" }}>
        <div style={{ transform:`translateY(-${scrollY}px)`, willChange:"transform" }}>
          <div style={{ background:"#fff", margin:"8px 10px", borderRadius:16, border:"1px solid #EBEBEB" }}>
            <div style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 14px", borderBottom:"1px solid #F2F2F2" }}>
              <div style={{ width:34, height:34, background:"#EAF7EE", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:16, flexShrink:0 }}>⏱</div>
              <div>
                <div style={{ fontSize:14.5, fontWeight:700, color:DARK }}>Delivery in 8 minutes</div>
                <div style={{ fontSize:12, color:"#999" }}>Shipment of {items.length} items</div>
              </div>
            </div>
            {items.map((it,i)=>(
              <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"12px 14px", borderBottom:i<items.length-1?"1px solid #F7F7F7":"none" }}>
                <div style={{ width:66, height:66, background:"#F5F5F5", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:34, flexShrink:0 }}>{it.e}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:13, fontWeight:600, color:DARK, marginBottom:2 }}>{it.n}</div>
                  <div style={{ fontSize:11.5, color:"#999", marginBottom:4 }}>{it.w}</div>
                  <span style={{ fontSize:11.5, color:"#AAA", textDecoration:"underline dashed" }}>Move to wishlist</span>
                </div>
                <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6 }}>
                  <div style={{ display:"flex", alignItems:"center", background:GREEN, borderRadius:7, overflow:"hidden", height:30, width:84 }}>
                    <div style={{ width:28, height:30, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:18, fontWeight:700 }}>−</div>
                    <div style={{ color:"#fff", fontSize:13.5, fontWeight:700, flex:1, textAlign:"center" }}>{it.q}</div>
                    <div style={{ width:28, height:30, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:18, fontWeight:700 }}>+</div>
                  </div>
                  <div style={{ fontSize:13, fontWeight:600, color:DARK }}>₹{it.p*it.q}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ background:"#fff", margin:"0 10px 8px", borderRadius:16, border:"1px solid #EBEBEB", padding:"14px 0" }}>
            <div style={{ fontSize:15.5, fontWeight:700, color:DARK, padding:"0 14px 12px" }}>You might also like</div>
            <div style={{ display:"flex", gap:10, padding:"0 14px 4px", overflow:"hidden" }}>
              {[["🌶","Everest Chilli","₹62"],["🫙","Saffola Oil","₹145"],["🧹","Lizol Cleaner","₹119"]].map(([e,n,pr])=>(
                <div key={n} style={{ background:"#fff", border:"1px solid #E4E4E4", borderRadius:12, width:148, flexShrink:0, overflow:"hidden" }}>
                  <div style={{ background:"#F7F7F7", height:126, display:"flex", alignItems:"center", justifyContent:"center", position:"relative", fontSize:52 }}>
                    {e}
                    <button style={{ position:"absolute", bottom:8, left:"50%", transform:"translateX(-50%)", background:"#fff", border:"1.5px solid "+GREEN, borderRadius:7, color:GREEN, fontSize:13, fontWeight:700, padding:"4px 0", width:106 }}>ADD</button>
                  </div>
                  <div style={{ padding:"8px 9px 10px" }}>
                    <div style={{ fontSize:14.5, fontWeight:700, color:DARK }}>{pr}</div>
                    <div style={{ fontSize:12, fontWeight:600, color:DARK, marginTop:2 }}>{n}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background:"#fff", margin:"0 10px 8px", borderRadius:16, border:"1px solid #EBEBEB", padding:"14px" }}>
            <div style={{ fontSize:16, fontWeight:700, color:DARK, marginBottom:10 }}>Bill details</div>
            {[["📋","Items total",`₹${total}`],["🛍","Handling charge","₹2"],["🚴","Delivery charge","₹16"]].map(([ic,lb,am])=>(
              <div key={lb} style={{ display:"flex", justifyContent:"space-between", padding:"8px 0", borderBottom:"1px solid #F9F9F9" }}>
                <span style={{ fontSize:13.5, color:"#333" }}>{ic} {lb}</span>
                <span style={{ fontSize:13.5, color:"#333" }}>{am}</span>
              </div>
            ))}
            <div style={{ display:"flex", justifyContent:"space-between", paddingTop:12, borderTop:"1px solid #EFEFEF" }}>
              <span style={{ fontSize:15, fontWeight:700, color:DARK }}>Grand total</span>
              <span style={{ fontSize:15, fontWeight:700, color:DARK }}>₹{total+18}</span>
            </div>
          </div>
        </div>
      </div>
      <div style={{ background:"#fff", borderTop:"1px solid #EFEFEF", flexShrink:0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:8, padding:"9px 14px 7px", borderBottom:"1px solid #F2F2F2" }}>
          <span style={{ fontSize:18 }}>🏠</span>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:12, color:"#444" }}>Delivering to <strong>Home</strong></div>
            <div style={{ fontSize:11, color:"#888" }}>24, Sector 51, Gurugram</div>
          </div>
          <span style={{ fontSize:12.5, fontWeight:700, color:GREEN }}>Change</span>
        </div>
        <div style={{ display:"flex", alignItems:"center", padding:"8px 14px 10px", gap:10 }}>
          <div style={{ flex:1 }}>
            <div style={{ fontSize:9.5, color:"#888", fontWeight:600, textTransform:"uppercase" }}>PAY USING ▲</div>
            <div style={{ fontSize:12.5, fontWeight:600, color:DARK, marginTop:2 }}>Google Pay UPI</div>
          </div>
          <div style={{ background:GREEN, borderRadius:14, color:"#fff", display:"flex", alignItems:"center", gap:12, padding:"10px 14px" }}>
            <div><div style={{ fontSize:15, fontWeight:800 }}>₹{total+18}</div><div style={{ fontSize:9, color:"rgba(255,255,255,0.75)", textTransform:"uppercase" }}>TOTAL</div></div>
            <span style={{ fontSize:14, fontWeight:700 }}>Place Order ▶</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Nudge screen ───────────────────────────────────────────────────────────
function NudgeScreen() {
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", fontFamily:FF }}>
      <StatusBar/>
      <div style={{ background:"#fff", height:50, display:"flex", alignItems:"center", padding:"0 16px", borderBottom:"1px solid #EFEFEF", flexShrink:0 }}>
        <span style={{ fontSize:26, color:DARK, marginRight:8 }}>‹</span>
        <span style={{ flex:1, textAlign:"center", fontSize:17, fontWeight:600, color:DARK }}>Checkout</span>
      </div>
      <div style={{ flex:1, background:"#F2F3F7", position:"relative" }}>
        <div style={{ padding:8 }}>
          <div style={{ background:"#fff", borderRadius:16, border:"1px solid #EBEBEB", padding:"12px 14px" }}>
            <div style={{ fontSize:14.5, fontWeight:700, color:DARK, marginBottom:8 }}>⏱ Delivery in 8 minutes</div>
            {["🥛 Amul Taaza Milk","🍞 Britannia Bread","🥚 Farm Fresh Eggs"].map(n=>(
              <div key={n} style={{ display:"flex", alignItems:"center", gap:10, padding:"6px 0", borderBottom:"1px solid #F7F7F7" }}>
                <div style={{ width:44, height:44, background:"#F5F5F5", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", fontSize:24, flexShrink:0 }}>{n[0]}</div>
                <span style={{ fontSize:12, fontWeight:600, color:DARK }}>{n.slice(2)}</span>
              </div>
            ))}
          </div>
        </div>
        {/* Nudge overlay */}
        <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.58)", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:20 }}>
          <div style={{ width:240, background:GREEN, borderRadius:22, padding:"28px 24px", display:"flex", flexDirection:"column", alignItems:"center", textAlign:"center", boxShadow:"0 16px 48px rgba(0,0,0,0.35)", position:"relative" }}>
            <div style={{ position:"absolute", inset:0, borderRadius:22, backgroundImage:"radial-gradient(circle,rgba(255,255,255,0.08) 1px,transparent 1px)", backgroundSize:"18px 18px", pointerEvents:"none" }}/>
            <div style={{ fontSize:34, color:"#fff", marginBottom:12 }}>✦</div>
            <div style={{ fontSize:19, fontWeight:800, color:"#fff", lineHeight:1.25, marginBottom:10 }}>Your basket isn't complete.</div>
            <div style={{ fontSize:13, color:"rgba(255,255,255,0.82)", lineHeight:1.5, marginBottom:18 }}>See what you're missing before checkout.</div>
            <div style={{ background:"rgba(255,255,255,0.18)", border:"1.5px solid rgba(255,255,255,0.35)", borderRadius:30, color:"#fff", fontSize:12, fontWeight:700, padding:"8px 20px" }}>Tap anywhere to discover</div>
          </div>
          <div style={{ width:42, height:42, borderRadius:"50%", background:"rgba(30,30,30,0.75)", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:15 }}>✕</div>
        </div>
      </div>
    </div>
  );
}

// ── Sheet screen ───────────────────────────────────────────────────────────
function SheetScreen() {
  return (
    <div style={{ display:"flex", flexDirection:"column", height:"100%", fontFamily:FF }}>
      <StatusBar/>
      <div style={{ background:"#fff", height:50, display:"flex", alignItems:"center", padding:"0 16px", borderBottom:"1px solid #EFEFEF", flexShrink:0 }}>
        <span style={{ fontSize:26, color:DARK, marginRight:8 }}>‹</span>
        <span style={{ flex:1, textAlign:"center", fontSize:17, fontWeight:600, color:DARK }}>Checkout</span>
      </div>
      <div style={{ flex:1, background:"#F2F3F7", position:"relative" }}>
        <div style={{ padding:8 }}>
          <div style={{ background:"#fff", borderRadius:16, border:"1px solid #EBEBEB", padding:"12px 14px" }}>
            <div style={{ fontSize:14.5, fontWeight:700, color:DARK, marginBottom:5 }}>⏱ Delivery in 8 minutes</div>
            <div style={{ height:8 }}/>
            {["🥛","🍞","🥚"].map(e=><div key={e} style={{ height:14, background:"#F5F5F5", borderRadius:4, marginBottom:4 }}/>)}
          </div>
        </div>
        {/* Sheet overlay */}
        <div style={{ position:"absolute", inset:0, background:"rgba(0,0,0,0.45)", display:"flex", flexDirection:"column", justifyContent:"flex-end" }}>
          <div style={{ background:"#fff", borderRadius:"22px 22px 0 0" }}>
            <div style={{ width:40, height:4, background:"#D5D5D5", borderRadius:2, margin:"10px auto 0" }}/>
            <div style={{ display:"flex", alignItems:"center", gap:8, padding:"14px 16px 10px", borderBottom:"1px solid #F2F2F2" }}>
              <span style={{ fontSize:15.5, fontWeight:700, color:DARK }}>Smart Basket Picks</span>
              <span style={{ fontSize:9, fontWeight:700, background:"#E8F5E9", color:GREEN, padding:"2px 8px", borderRadius:20 }}>AI</span>
              <div style={{ marginLeft:"auto", width:28, height:28, borderRadius:"50%", background:DARK, display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:12 }}>✕</div>
            </div>
            <div style={{ padding:"10px 12px", display:"flex", flexDirection:"column", gap:8 }}>
              {[
                { e:"🧴", n:"Dove Intense Repair Shampoo", cat:"Personal Care", p:179 },
                { e:"🐕", n:"Pedigree Adult Dog Food", cat:"Pet Supplies", p:149 },
                { e:"💊", n:"Dabur Chyawanprash", cat:"Health & Wellness", p:249 },
              ].map((item,i)=>(
                <div key={i} style={{ display:"flex", gap:10, background:"#FAFAFA", border:"1px solid #EFEFEF", borderRadius:14, padding:10 }}>
                  <div style={{ width:56, height:56, background:"#F2F2F2", borderRadius:10, display:"flex", alignItems:"center", justifyContent:"center", fontSize:26, flexShrink:0 }}>{item.e}</div>
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:9, fontWeight:700, color:GREEN, textTransform:"uppercase", letterSpacing:0.4, marginBottom:2 }}>{item.cat}</div>
                    <div style={{ fontSize:11.5, fontWeight:700, color:DARK, lineHeight:1.3, marginBottom:4 }}>{item.n}</div>
                    <div style={{ fontSize:9.5, color:GREEN, background:"#E8F5E9", borderRadius:5, padding:"2px 6px", display:"inline-block" }}>👥 Matches your basket pattern</div>
                  </div>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:5, flexShrink:0 }}>
                    <div style={{ fontSize:13, fontWeight:700, color:DARK }}>₹{item.p}</div>
                    <div style={{ border:"1.5px solid "+GREEN, borderRadius:7, color:GREEN, fontSize:11, fontWeight:700, padding:"4px 10px" }}>ADD</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ padding:"8px 12px 12px", borderTop:"1px solid #F2F2F2" }}>
              <div style={{ fontSize:10, fontWeight:700, color:"#999", textTransform:"uppercase", marginBottom:8 }}>Shop by brand</div>
              <div style={{ display:"flex", gap:8 }}>
                {["Dove","Himalaya","Dabur"].map(b=>(
                  <div key={b} style={{ flex:1, border:"1.5px solid #E0E0E0", borderRadius:10, padding:"8px 0", textAlign:"center", fontSize:10, fontWeight:600, color:DARK }}>{b}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── Splash screen ──────────────────────────────────────────────────────────
function SplashScreen() {
  return (
    <div style={{ background:YELLOW, height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:10, fontFamily:FF }}>
      <div style={{ fontSize:52, fontWeight:900, letterSpacing:-2, lineHeight:1 }}>
        <span style={{ color:DARK }}>blink</span><span style={{ color:GREEN }}>it</span>
      </div>
      <div style={{ fontSize:15, fontWeight:600, color:DARK }}>India's Last Minute App</div>
      <div style={{ width:80, height:1, background:"rgba(0,0,0,0.2)", marginTop:8 }}/>
      <div style={{ fontSize:11, fontWeight:700, color:DARK, letterSpacing:2 }}>AN ETERNAL COMPANY</div>
    </div>
  );
}

// ── Success screen ─────────────────────────────────────────────────────────
function SuccessScreen() {
  return (
    <div style={{ background:"#fff", height:"100%", display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", fontFamily:FF }}>
      <div style={{ width:88, height:88, background:GREEN, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontSize:44, fontWeight:700, marginBottom:20 }}>✓</div>
      <div style={{ fontSize:11, fontWeight:700, color:GREEN, letterSpacing:1.5, textTransform:"uppercase", marginBottom:10 }}>ORDER PLACED</div>
      <div style={{ fontSize:22, fontWeight:800, color:DARK, marginBottom:16 }}>Delivering for Shiwang</div>
      <div style={{ fontSize:13, color:"#444" }}>Shiwang Tiwari,</div>
      <div style={{ fontSize:12, color:"#999" }}>24, Sector 51, Gurugram</div>
      <div style={{ marginTop:32, background:GREEN, borderRadius:14, color:"#fff", fontSize:15, fontWeight:700, padding:"14px 36px" }}>Order again</div>
    </div>
  );
}

// ── Zoom-out word ──────────────────────────────────────────────────────────
function ZoomWord({ word, color=DARK, bg=YELLOW, greenWord=null, t, startAt, endAt }) {
  const prog = eo(p(t, startAt, endAt));
  const scale = lr(5.5, 1, prog);
  const opacity = prog < 0.06 ? prog/0.06 : 1;
  return (
    <div style={{ position:"absolute", inset:0, background:bg, display:"flex", alignItems:"center", justifyContent:"center", overflow:"hidden" }}>
      <div style={{ transform:`scale(${scale})`, opacity, fontFamily:FF, fontSize:110, fontWeight:900, letterSpacing:-4, lineHeight:1, textAlign:"center", whiteSpace:"nowrap", userSelect:"none" }}>
        {greenWord
          ? <>{word.replace(greenWord,"")}<span style={{ color:GREEN }}>{greenWord}</span></>
          : <span style={{ color }}>{word}</span>
        }
      </div>
    </div>
  );
}

// ── useAnimTime ─────────────────────────────────────────────────────────────
function useAnimTime() {
  const [t, setT]  = useState(0);
  const raf        = useRef(null);
  const startRef   = useRef(null);
  const running    = useRef(false);
  // Create Audio object in JS -- not as a DOM element -- so one stable instance
  const audioRef   = useRef(null);

  useEffect(() => {
    // Create once on mount
    const audio = new Audio("/the_mountain-product-tech-310134.mp3");
    audio.preload = "auto";
    audio.volume = 0.85;
    audio.loop = false;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  const play = useCallback(() => {
    if (running.current) return;
    running.current = true;
    startRef.current = performance.now();

    // Play audio -- must be called synchronously inside click handler
    // We call this from onClick so browser grants autoplay permission
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.volume = 0.85;
      // Play synchronously -- no await, no RAF, directly in user gesture stack
      const promise = audioRef.current.play();
      if (promise) promise.catch(() => {
        // If autoplay blocked (rare), retry once after tiny delay
        setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => {});
          }
        }, 100);
      });
    }

    function tick(now) {
      const el = (now - startRef.current) / 1000;
      if (el >= TOTAL) {
        setT(TOTAL);
        running.current = false;
        if (audioRef.current) { audioRef.current.pause(); }
        return;
      }
      setT(el);
      raf.current = requestAnimationFrame(tick);
    }
    raf.current = requestAnimationFrame(tick);
  }, []);

  const reset = useCallback(() => {
    cancelAnimationFrame(raf.current);
    running.current = false;
    setT(0);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, []);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  return { t, play, reset };
}

// ── Main ────────────────────────────────────────────────────────────────────
export default function Promo() {
  const { t, play, reset } = useAnimTime();
  const [started, setStarted] = useState(false);
  const [ended,   setEnded]   = useState(false);

  useEffect(() => { if (t >= TOTAL && started) setEnded(true); }, [t, started]);

  function handleStart() { setStarted(true); setEnded(false); play(); }
  function handleReplay() {
    setEnded(false);
    setStarted(true);
    reset();
    play();
  }

  // ── Background color (STRICTLY per beat, no overlap) ─────────────────
  let bg;
  if      (t <= 4.5) bg = YELLOW;
  else if (t <= 6.5) { const q=eio(p(t,4.5,6.5)); bg=`rgb(${lr(248,238,q)|0},${lr(194,242,q)|0},${lr(0,247,q)|0})`; }
  else if (t <= 33)  bg = LIGHT_BG;
  else if (t <= 35)  { const q=eio(p(t,33,35)); bg=`rgb(${lr(238,13,q)|0},${lr(242,17,q)|0},${lr(247,23,q)|0})`; }
  else if (t <= 41)  bg = DARK_BG;
  else if (t <= 44)  { const q=eio(p(t,41,44)); bg=`rgb(${lr(13,248,q)|0},${lr(17,194,q)|0},${lr(23,0,q)|0})`; }
  else               bg = YELLOW;

  const onLight = t <= 4.5 || (t > 6.5 && t <= 33) || t > 41;
  const textMain = onLight ? DARK : "#fff";
  const textDim  = onLight ? "#555" : "rgba(255,255,255,0.55)";

  // ── Scroll for checkout pan (sec 9-12) ────────────────────────────────
  const checkoutScroll = (t>=9&&t<13) ? lr(0,260,eio(p(t,9.5,12.5))) : t>=13?260:0;

  // ── PHONE: iPhone 15 size, bleeds off edges like Splitwiser ──────────
  // Phone is 390x844. Scale to 80% of viewport height typical.
  // We position it so it slightly bleeds off left or right edge.
  const PW = 390, PH = 844;
  // Which phase is the phone in?
  // Phase A: zoom from far center (6.5-9)
  // Phase B: left side checkout, pan up (9-13)   EXIT at 13
  // Phase C: right side nudge (14-20)             EXIT at 20
  // Phase D: left side sheet (21-27)              EXIT at 27
  // Fully hidden: 0-6.5, 13-14, 20-21, 27-33, 33+

  const phaseA = t>6.5  && t<=9;
  const phaseB = t>9    && t<=13;
  const phaseC = t>14   && t<=20;
  const phaseD = t>21   && t<=27;

  const pA  = eo(p(t, 6.5, 9));     // zoom in
  const pB  = eo(p(t, 9, 10.5));    // slide left
  const pBx = ei(p(t, 12.2, 13));   // exit B
  const pC  = eo(p(t, 14, 15.5));   // slide right
  const pCx = ei(p(t, 19.2, 20));   // exit C
  const pD  = eo(p(t, 21, 22.5));   // slide left
  const pDx = ei(p(t, 26.2, 27));   // exit D

  // phone translateX: left bleeds so ~30% of phone off left edge
  // right bleeds ~30% of phone off right edge
  // We use vw units conceptually but apply as px via absolute positioning
  // Phone center-X when "left": -15% of PW (so left 30% of phone clips)
  // Phone center-X when "right": viewport_w - 0.15*PW from left = bleed right

  // We'll position via left/top with transform translate(-50%,-50%) for centering
  let phoneX, phoneY, phoneOpacity=1, phoneType="checkout", phoneScale=1;

  if (phaseA) {
    phoneX = "50%";
    phoneY = `${50 + lr(15,0,pA)}%`;
    phoneScale = lr(0.08, 1, pA);
    phoneOpacity = pA;
    phoneType = "checkout";
  } else if (phaseB) {
    // LEFT: phone center at 35% of viewport -- right edge ~48%, left ~22% clips off
    phoneX = `${lr(50, 35, pB)}%`;
    phoneY = "50%";
    phoneOpacity = pBx > 0 ? (1 - pBx) : 1;
    phoneScale = 1;
    phoneType = "checkout";
  } else if (phaseC) {
    // RIGHT: phone center at 65% of viewport -- left edge ~52%, right ~78% clips off
    phoneX = `${lr(50, 65, pC)}%`;
    phoneY = "50%";
    phoneOpacity = pCx > 0 ? (1 - pCx) : 1;
    phoneScale = 1;
    phoneType = "nudge";
  } else if (phaseD) {
    // LEFT: same as B
    phoneX = `${lr(50, 35, pD)}%`;
    phoneY = "50%";
    phoneOpacity = pDx > 0 ? (1 - pDx) : 1;
    phoneScale = 1;
    phoneType = "sheet";
  }

  const showPhone = phaseA || phaseB || phaseC || phaseD;

  // ── STRICTLY non-overlapping text beats ───────────────────────────────
  // Each beat has EXCLUSIVE time window. No two render simultaneously.
  // B7:  9.0-13.0  (phone left, text right) -- "Same basket. Every time."
  // B8: 13.0-14.0  (data stat center) -- "2.3%"
  // B9: 14.0-20.0  (phone right, text left) -- "Introducing Smart Basket."
  //     17.0-20.0  sub-beat text: "Hard to miss" replaces intro text
  // B10: 20.0-21.0 (gap, no phone)
  // B11: 21.0-27.0 (phone left, text right) -- "3 products. 1 new category."
  // B12: 27.0-28.0 (gap -- "And of course..." beat)
  // B13: 28.0-33.0 (GMV impact center)
  // B14: 33.0-38.0 (explosion)
  // B15: 38.0-41.0 (logo over explosion)
  // B16: 41.0-45.0 (end card, yellow)

  const fade  = (a,b) => eo(p(t,a,b));
  const slideR= (a,b) => ({ transform:`translateX(${lr(40,0,eo(p(t,a,b)))}px)` });
  const slideL= (a,b) => ({ transform:`translateX(${lr(-40,0,eo(p(t,a,b)))}px)` });
  const slideU= (a,b) => ({ transform:`translateY(${lr(24,0,eo(p(t,a,b)))}px)` });

  // explosion
  const expProg = eo(p(t, 35, 37.5));
  const screens5 = [
    { type:"splash",   dx:-1.55, dy:-0.25, delay:0    },
    { type:"checkout", dx:-0.75, dy:-0.08, delay:0.08 },
    { type:"nudge",    dx:0,     dy:-0.18, delay:0    },
    { type:"sheet",    dx:0.75,  dy:-0.08, delay:0.08 },
    { type:"success",  dx:1.55,  dy:-0.25, delay:0.16 },
  ];

  // end card
  const endP1 = eo(p(t,38.5,40));
  const endP2 = eo(p(t,40,41.5));

  // ── Screens ─────────────────────────────────────────────────────────
  // -- Viewport scale for small screens --
  const { scale, isPortrait } = useViewportScale();

    if (!started) return (
    <>
      <Head>
        <title>Smart Basket — Blinkit</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href={BLINKIT_FAVICON} />
      </Head>
    <div style={{ width:"100vw", height:"100vh", background:YELLOW, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:32, fontFamily:FF, userSelect:"none" }}>
      <BlinkitText size={60} dark />
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"rgba(0,0,0,0.4)", letterSpacing:3, textTransform:"uppercase", marginBottom:16 }}>Smart Basket · NextLeap PM Fellowship 2026</div>
        <div style={{ fontSize:52, fontWeight:900, color:DARK, letterSpacing:-2, lineHeight:1.05 }}>Introducing</div>
        <div style={{ fontSize:52, fontWeight:900, color:GREEN, letterSpacing:-2, lineHeight:1.05 }}>Smart Basket.</div>
      </div>
      <button onClick={handleStart} style={{ background:GREEN, border:"none", borderRadius:50, color:"#fff", fontSize:16, fontWeight:700, padding:"15px 44px", cursor:"pointer" }}>
        Watch the promo
      </button>
      <div style={{ fontSize:11, color:"rgba(0,0,0,0.35)" }}>45 seconds</div>
    </div>
    </>
  );

  if (ended) return (
    <>
      <Head>
        <title>Smart Basket — Blinkit</title>
        <link rel="icon" href={BLINKIT_FAVICON} />
      </Head>
    <div style={{ width:"100vw", height:"100vh", background:YELLOW, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:28, fontFamily:FF }}>
      <BlinkitText size={52} dark />
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:52, fontWeight:900, color:DARK, letterSpacing:-2, marginBottom:8 }}>Smart Basket.</div>
        <div style={{ fontSize:15, color:"rgba(0,0,0,0.5)", letterSpacing:1 }}>NextLeap PM Fellowship · 2026</div>
        <div style={{ fontSize:12, color:"rgba(0,0,0,0.35)", marginTop:6 }}>Shiwang Tiwari</div>
      </div>
      <button onClick={handleReplay} style={{ background:"transparent", border:"2px solid rgba(0,0,0,0.25)", borderRadius:50, color:"rgba(0,0,0,0.6)", fontSize:13, fontWeight:600, padding:"12px 32px", cursor:"pointer" }}>
        Watch again
      </button>
    </div>
    </>
  );

  return (
    <>
      <Head>
        <title>Smart Basket — Blinkit</title>
        <link rel="icon" href={BLINKIT_FAVICON} />
      </Head>
    <div style={{
      width: "100vw", height: "100vh",
      background: bg, overflow: "hidden",
      position: "relative", fontFamily: FF, userSelect: "none",
      ...(scale < 1 ? {
        display:"flex", alignItems:"center", justifyContent:"center",
      } : {}),
    }}>
    {isPortrait && scale < 1 && <PortraitHint />}
    <div style={{
      width: scale < 1 ? 1440 : "100%",
      height: scale < 1 ? 900 : "100%",
      position: "relative",
      overflow: "hidden",
      flexShrink: 0,
      transform: scale < 1 ? `scale(${scale})` : "none",
      transformOrigin: "center center",
      background: bg,
    }}>

      {/* ── BEATS 1-3: Giant word zoom-out, yellow ── */}
      {t>0  && t<=1   && <ZoomWord word="Smart"    bg={YELLOW} color={DARK}  t={t} startAt={0}   endAt={0.8} />}
      {t>1  && t<=2   && <ZoomWord word="Basket"   bg={YELLOW} color={DARK}  t={t} startAt={1}   endAt={1.8} />}
      {t>2  && t<=3   && <ZoomWord word="is here." bg={YELLOW} color={GREEN} t={t} startAt={2}   endAt={2.8} />}

      {/* ── BEAT 4: Tagline ── */}
      {t>3  && t<=4.5 && (
        <div style={{ position:"absolute", inset:0, background:YELLOW, display:"flex", alignItems:"center", justifyContent:"center" }}>
          <div style={{ fontSize:52, fontWeight:900, color:DARK, letterSpacing:-2, lineHeight:1.1, textAlign:"center", opacity:fade(3,3.6), ...slideU(3,3.6) }}>
            Blinkit just<br/><span style={{ color:GREEN }}>got smarter.</span>
          </div>
        </div>
      )}

      {/* ── BEAT 5: Light bg + logo ── */}
      {t>4.5 && t<=8 && (
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:12 }}>
          <div style={{ opacity:eo(p(t,5.2,6.8)), transform:`scale(${lr(0.82,1,eo(p(t,5.2,6.8)))})`, display:"flex", flexDirection:"column", alignItems:"center", gap:10 }}>
            <BlinkitText size={64} dark={true} />
            <div style={{ fontSize:18, color:"rgba(0,0,0,0.45)", letterSpacing:2 }}>India's Last Minute App</div>
          </div>
        </div>
      )}

      {/* ── PHONE CARD (phases A-D) ── */}
      {showPhone && (
        <div style={{
          position:"absolute",
          left: phoneX, top: phoneY,
          transform:`translate(-50%,-50%) scale(${phoneScale})`,
          opacity: phoneOpacity,
          willChange:"transform,opacity",
          zIndex:2,
        }}>
          <IPhoneShell>
            {phoneType==="checkout" && <CheckoutScreen scrollY={checkoutScroll}/>}
            {phoneType==="nudge"    && <NudgeScreen/>}
            {phoneType==="sheet"    && <SheetScreen/>}
          </IPhoneShell>
        </div>
      )}

      {/* ── TEXT BEATS -- strictly non-overlapping ── */}

      {/* B7: 9-13 | phone left, text RIGHT */}
      {t>9 && t<=13 && (
        <div style={{ position:"absolute", left:"52%", top:"50%", transform:"translateY(-50%)", maxWidth:"42vw", zIndex:3 }}>
          <div style={{ fontSize:13, fontWeight:700, color:GREEN, letterSpacing:3, textTransform:"uppercase", marginBottom:14, opacity:fade(9.3,10.2), ...slideR(9.3,10.2) }}>The Problem</div>
          <div style={{ fontSize:66, fontWeight:900, color:textMain, letterSpacing:-3, lineHeight:1.1, marginBottom:16, opacity:fade(9.3,10.4), ...slideR(9.3,10.4) }}>Same basket.<br/>Every time.</div>
          <div style={{ fontSize:24, color:textDim, lineHeight:1.6, opacity:fade(10.5,11.4) }}>69% of users reorder from<br/>the same 2-3 categories.
          </div>
        </div>
      )}

      {/* B8: 13-14 | data stat center */}
      {t>13 && t<=14 && (
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", zIndex:3 }}>
          <div style={{ fontSize:11, fontWeight:700, color:GREEN, letterSpacing:3, textTransform:"uppercase", marginBottom:20, opacity:fade(13,13.5) }}>1,718 reviews analyzed</div>
          <div style={{ fontSize:118, fontWeight:900, color:textMain, letterSpacing:-5, opacity:fade(13,13.6), transform:`scale(${lr(1.4,1,fade(13,13.6))})` }}>
            2.3<span style={{ fontSize:55, color:GREEN }}>%</span>
          </div>
          <div style={{ fontSize:24, color:textDim, marginTop:14, opacity:fade(13.4,14) }}>of reviews mention discovery friction</div>
        </div>
      )}

      {/* B9a: 14-17 | phone right, text LEFT: feature intro */}
      {t>14 && t<=17 && (
        <div style={{ position:"absolute", right:"52%", top:"50%", transform:"translateY(-50%)", maxWidth:"42vw", zIndex:3 }}>
          <div style={{ fontSize:13, fontWeight:700, color:GREEN, letterSpacing:3, textTransform:"uppercase", marginBottom:14, opacity:fade(14.3,15.2), ...slideL(14.3,15.2) }}>The Feature</div>
          <div style={{ fontSize:62, fontWeight:900, color:textMain, letterSpacing:-2.5, lineHeight:1.1, marginBottom:16, opacity:fade(14.3,15.4), ...slideL(14.3,15.4) }}>
            Introducing<br/><span style={{ color:GREEN }}>Smart Basket.</span>
          </div>
          <div style={{ fontSize:22, color:textDim, lineHeight:1.6, opacity:fade(15.5,16.5) }}>AI reads your cart.<br/>Finds what's missing. Always.</div>
        </div>
      )}

      {/* B9b: 17-20 | phone right, text LEFT: nudge */}
      {t>17 && t<=20 && (
        <div style={{ position:"absolute", right:"52%", top:"50%", transform:"translateY(-50%)", maxWidth:"42vw", zIndex:3 }}>
          <div style={{ fontSize:13, fontWeight:700, color:GREEN, letterSpacing:3, textTransform:"uppercase", marginBottom:14, opacity:fade(17.2,18) }}>The Nudge</div>
          <div style={{ fontSize:62, fontWeight:900, color:textMain, letterSpacing:-2.5, lineHeight:1.1, marginBottom:12, opacity:fade(17.2,18.2), ...slideL(17.2,18.2) }}>Hard to miss.<br/>Easy to act on.</div>
          <div style={{ fontSize:22, color:textDim, lineHeight:1.6, opacity:fade(18.3,19.3) }}>Appears 4.5 seconds after checkout.<br/>One tap to discover.</div>
        </div>
      )}

      {/* B11: 21-27 | phone left, text RIGHT */}
      {t>21 && t<=27 && (
        <div style={{ position:"absolute", left:"52%", top:"50%", transform:"translateY(-50%)", maxWidth:"42vw", zIndex:3 }}>
          <div style={{ fontSize:13, fontWeight:700, color:GREEN, letterSpacing:3, textTransform:"uppercase", marginBottom:14, opacity:fade(21.3,22.2), ...slideR(21.3,22.2) }}>The Reveal</div>
          <div style={{ fontSize:62, fontWeight:900, color:textMain, letterSpacing:-2.5, lineHeight:1.1, marginBottom:12, opacity:fade(21.3,22.4), ...slideR(21.3,22.4) }}>
            3 products.<br/>1 new category.<br/>Zero friction.
          </div>
          <div style={{ fontSize:21, color:textDim, lineHeight:1.6, opacity:fade(22.5,23.5) }}>
            Social proof. Contextual reasoning.<br/>Shop by brand. All in one sheet.
          </div>
          <div style={{ fontSize:14, color:textDim, marginTop:10, opacity:fade(23.5,24.5) }}>
            86% of users would engage with<br/>relevant suggestions. (n=29, real data)
          </div>
        </div>
      )}

      {/* B12: 27-28 | "And of course..." beat */}
      {t>27 && t<=28 && (
        <div style={{ position:"absolute", inset:0, display:"flex", alignItems:"center", justifyContent:"center", zIndex:3 }}>
          <div style={{ fontSize:52, fontWeight:900, color:textMain, letterSpacing:-2, opacity:fade(27,27.6), ...slideU(27,27.6) }}>And of course...</div>
        </div>
      )}

      {/* B13: 28-33 | GMV impact with rolling counter */}
      {t>28 && t<=33 && (
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", textAlign:"center", zIndex:3 }}>
          <div style={{ fontSize:13, fontWeight:700, color:YELLOW, letterSpacing:3, textTransform:"uppercase", marginBottom:24, opacity:eo(p(t,28.2,29)) }}>The Impact</div>
          <div style={{ display:"flex", alignItems:"baseline", gap:8, opacity:eo(p(t,28.2,29.5)), transform:`scale(${lr(4.5,1,eo(p(t,28.2,29.5)))})` }}>
            <span style={{ fontSize:22, fontWeight:700, color:textDim }}>₹</span>
            <span style={{ fontSize:112, fontWeight:900, color:GREEN, letterSpacing:-4, lineHeight:1 }}>
              <RollingCounter t={t} triggerAt={28.2} dur={2.5} />
            </span>
          </div>
          <div style={{ fontSize:26, color:textDim, marginTop:16, opacity:eo(p(t,30.2,31.2)) }}>incremental monthly GMV potential.</div>
          <div style={{ fontSize:14, color:textDim, marginTop:8, opacity:eo(p(t,31.2,32)) }}>Based on Eternal Q4 FY26 · 27.2M monthly transacting users</div>
        </div>
      )}

      {/* B14: 33-41 | Screen explosion -- exact Splitwiser arc layout */}
      {t>33 && t<=40.5 && (() => {
        // Explosion: center phone largest, two phones on each side, arc arrangement
        // From Splitwiser frames: center elevated, L1/R1 same level, L2/R2 slightly lower
        // All fan out from center. Center phone stays near center-top.
        // Scale: center=0.72, L1/R1=0.62, L2/R2=0.52
        const ep = eo(clamp((t-35)/2.5, 0, 1)); // explosion spread progress
        // Symmetric explosion with parent transform scale + center origin
        // tx = center-to-center distance from screen center
        // Center half=140, mid half=117, outer half=94 (at their respective scales)
        // tx_mid = 140+117+16(gap) = 273, tx_outer = 273+117+94+16 = 500
        const phoneConfigs = [
          { type:"splash",   scl:0.48, tx:-500, ty:36,  delay:0.15, zIdx:1 },
          { type:"checkout", scl:0.60, tx:-273, ty:-16, delay:0.07, zIdx:2 },
          { type:"nudge",    scl:0.72, tx:0,    ty:-44, delay:0,    zIdx:3 },
          { type:"sheet",    scl:0.60, tx:273,  ty:-16, delay:0.07, zIdx:2 },
          { type:"success",  scl:0.48, tx:500,  ty:36,  delay:0.15, zIdx:1 },
        ];
        return (
          <div style={{ position:"absolute", inset:0, overflow:"hidden", zIndex:4 }}>
            {phoneConfigs.map((cfg, i) => {
              const lp = eo(clamp((ep - cfg.delay), 0, 1));
              // Screens start at center (0,0) and fan to final positions
              const curTX = cfg.tx * lp;
              const curTY = cfg.ty * lp;
              const curOpacity = lp;
              const PW = 390, PH = 844;
              const scaledW = PW * cfg.scl;
              const scaledH = PH * cfg.scl;
              return (
                <div key={i} style={{
                  position:"absolute",
                  left:"50%", top:"50%",
                  transform:`translate(${-PW/2 + curTX}px, ${-PH/2 + curTY}px) scale(${cfg.scl})`,
                  opacity: curOpacity,
                  zIndex: cfg.zIdx,
                  willChange:"transform",
                }}>
                  <IPhoneShell scale={1}>
                    {cfg.type==="splash"   && <SplashScreen/>}
                    {cfg.type==="checkout" && <CheckoutScreen scrollY={80}/>}
                    {cfg.type==="nudge"    && <NudgeScreen/>}
                    {cfg.type==="sheet"    && <SheetScreen/>}
                    {cfg.type==="success"  && <SuccessScreen/>}
                  </IPhoneShell>
                </div>
              );
            })}
            {/* Screens fade out starting at t=38 so logo can appear cleanly */}
          </div>
        );
      })()}

      {/* B15: 38-40.5 | Clean logo on dark bg -- screens have faded */}
      {t>38 && t<=40.5 && (
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18, zIndex:20, background:DARK_BG }}>
          <div style={{ opacity:endP1, transform:`scale(${lr(0.85,1,endP1)})` }}>
            <BlinkitText size={58} dark={false} />
          </div>
          <div style={{ fontSize:54, fontWeight:900, color:"#fff", letterSpacing:-2.5, opacity:endP1, transform:`translateY(${lr(20,0,endP1)}px)` }}>Smart Basket.</div>
          <div style={{ fontSize:16, color:"rgba(255,255,255,0.45)", letterSpacing:1.5, opacity:endP2 }}>NextLeap PM Fellowship · 2026</div>
          <div style={{ fontSize:13, color:"rgba(255,255,255,0.3)", opacity:endP2 }}>Shiwang Tiwari · Blinkit Graduation Project</div>
        </div>
      )}

      {/* B16: 40.5-45 | End card on yellow */}
      {t>40.5 && (
        <div style={{ position:"absolute", inset:0, display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center", gap:18, zIndex:6 }}>
          <div style={{ opacity:eo(p(t,41,42.5)), transform:`scale(${lr(0.9,1,eo(p(t,41,42.5)))})` }}>
            <BlinkitText size={58} dark />
          </div>
          <div style={{ fontSize:54, fontWeight:900, color:DARK, letterSpacing:-2.5, opacity:eo(p(t,41,42.5)) }}>Smart Basket.</div>
          <div style={{ fontSize:16, color:"rgba(0,0,0,0.45)", letterSpacing:1.5, opacity:eo(p(t,42.5,43.5)) }}>NextLeap PM Fellowship · 2026</div>
          <div style={{ fontSize:13, color:"rgba(0,0,0,0.3)", opacity:eo(p(t,42.5,43.5)) }}>Shiwang Tiwari · Blinkit Graduation Project</div>
        </div>
      )}

      {/* Progress bar */}
      <div style={{ position:"fixed", bottom:0, left:0, right:0, height:2, background:"rgba(0,0,0,0.08)", zIndex:99 }}>
        <div style={{ height:"100%", background:onLight?GREEN:YELLOW, width:`${(t/TOTAL)*100}%`, transition:"width 0.05s linear" }}/>
      </div>
    </div>
    </div>
    </>
  );
}