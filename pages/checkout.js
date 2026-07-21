import { useState, useEffect, useRef } from "react";
import { BASKETS, DEFAULT_RECS } from "../lib/baskets";

function stars(r) {
  const full = Math.floor(r);
  const half = r - full >= 0.3 ? 1 : 0;
  const empty = 5 - full - half;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(empty);
}

export default function Checkout() {
  // ── State ─────────────────────────────────────────────────────────────────
  const [basket, setBasket]       = useState(null);
  const [items, setItems]         = useState([]);
  const [recs, setRecs]           = useState(DEFAULT_RECS);
  const [analyzed, setAnalyzed]   = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [tipAmt, setTipAmt]       = useState(0);
  const [likedRecs, setLikedRecs] = useState({});   // heart per rec index
  const recsScrollRef = useRef(null);

  // Random basket — client-side only to avoid SSR hydration mismatch
  useEffect(() => {
    const picked = BASKETS[Math.floor(Math.random() * BASKETS.length)];
    setBasket(picked);
    setItems(picked.items.map((i) => ({ ...i })));
  }, []);

  // ── Cart helpers ───────────────────────────────────────────────────────────
  function changeQty(idx, delta) {
    setItems((prev) =>
      prev
        .map((it, i) => i === idx ? { ...it, qty: Math.max(0, it.qty + delta) } : it)
        .filter((it) => it.qty > 0)
    );
  }

  // Returns qty of a rec currently in cart (0 = not added)
  function recQtyInCart(rec) {
    const found = items.find((i) => i.name === rec.name);
    return found ? found.qty : 0;
  }

  function addRecToCart(rec) {
    setItems((prev) => {
      const existing = prev.findIndex((i) => i.name === rec.name);
      if (existing >= 0) {
        return prev.map((it, i) => i === existing ? { ...it, qty: it.qty + 1 } : it);
      }
      return [...prev, { emoji: rec.emoji, name: rec.name, weight: rec.weight, price: rec.price, qty: 1 }];
    });
  }

  function removeRecFromCart(rec) {
    setItems((prev) => {
      const existing = prev.findIndex((i) => i.name === rec.name);
      if (existing < 0) return prev;
      return prev
        .map((it, i) => i === existing ? { ...it, qty: it.qty - 1 } : it)
        .filter((it) => it.qty > 0);
    });
  }

  function toggleHeart(idx) {
    setLikedRecs((prev) => ({ ...prev, [idx]: !prev[idx] }));
  }

  // ── Bill totals ────────────────────────────────────────────────────────────
  const itemsTotal  = items.reduce((s, i) => s + i.price * i.qty, 0);
  const deliveryFee = itemsTotal >= 199 ? 16 : 30;
  const grandTotal  = itemsTotal + 2 + deliveryFee + tipAmt;

  // ── Analyze ────────────────────────────────────────────────────────────────
  async function doAnalyze() {
    if (analyzing || analyzed) return;
    setAnalyzing(true);
    try {
      const res = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "API error");
      setRecs(data.recs);
      setAnalyzed(true);
      setLikedRecs({});
      setTimeout(() => {
        recsScrollRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 100);
    } catch (err) {
      alert("Analysis failed: " + err.message);
    } finally {
      setAnalyzing(false);
    }
  }

  // ── Render ─────────────────────────────────────────────────────────────────
  if (!basket) return null;

  return (
    <div className="page-wrapper">
      <div className="phone">
        <div className="screen">

          {/* Status bar */}
          <div className="status">
            <span className="stime">9:41</span>
            <div className="di"><div className="di-s" /><div className="di-c" /></div>
            <div className="icons">
              <div className="bars">
                <div className="bar" style={{ height: 4 }} />
                <div className="bar" style={{ height: 6 }} />
                <div className="bar" style={{ height: 9 }} />
                <div className="bar" style={{ height: 12 }} />
              </div>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
                <circle cx="8" cy="10.5" r="1.4" fill="#1A1A1A"/>
                <path d="M4.8 7.5a4.5 4.5 0 016.4 0" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M2 4.8a8.5 8.5 0 0112 0" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
              <div className="bat-w">
                <div className="bat"><div className="bat-f" /></div>
                <div className="bat-t" />
              </div>
            </div>
          </div>

          {/* Nav */}
          <div className="nav">
            <button className="nav-back">‹</button>
            <span className="nav-title">Checkout</span>
            <button className="nav-share">🛒 Share</button>
          </div>

          {/* Scrollable content */}
          <div className="scroll">

            {/* Cart items */}
            <div className="card">
              <div className="del-banner">
                <div className="del-icon">⏱</div>
                <div>
                  <div className="del-time">{basket.delivery}</div>
                  <div className="del-sub">
                    Shipment of {items.length} item{items.length !== 1 ? "s" : ""}
                  </div>
                </div>
              </div>
              {items.map((it, idx) => (
                <div className="ci" key={it.name}>
                  <div className="ci-img">{it.emoji}</div>
                  <div className="ci-info">
                    <div className="ci-name">{it.name}</div>
                    <div className="ci-wt">{it.weight}</div>
                    <button className="ci-wish">Move to wishlist</button>
                  </div>
                  <div className="ci-right">
                    <div className="qty">
                      <button className="qty-btn" onClick={() => changeQty(idx, -1)}>−</button>
                      <span className="qty-n">{it.qty}</span>
                      <button className="qty-btn" onClick={() => changeQty(idx, 1)}>+</button>
                    </div>
                    <div className="ci-price">₹{it.price * it.qty}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Smart Basket widget */}
            <div className="sb">
              <div className="sb-h">
                <div className="sb-icon">✦</div>
                <span className="sb-title">Smart Basket</span>
                <span className="sb-badge">AI</span>
              </div>
              <div className="sb-sub">
                Discover one new product that matches how you already shop.
              </div>
              <button
                className={`abtn${analyzed ? " done" : ""}`}
                onClick={doAnalyze}
                disabled={analyzing || analyzed}
              >
                {analyzing ? (
                  <>
                    <div className="dots">
                      <div className="dot" /><div className="dot" /><div className="dot" />
                    </div>
                    <span>Analyzing…</span>
                  </>
                ) : analyzed ? (
                  "✓ Basket Analyzed"
                ) : (
                  "✦ Analyze My Basket"
                )}
              </button>
            </div>

            {/* Recommendations */}
            <div className="recs" ref={recsScrollRef}>
              <div className="recs-h">
                <span className="recs-title">
                  {analyzed ? "Smart Basket Picks" : "You might also like"}
                </span>
                <span className={`recs-ai${analyzed ? " visible" : ""}`}>AI Powered</span>
              </div>
              <div className="recs-scroll">
                {recs.map((p, idx) => {
                  const qty = recQtyInCart(p);
                  const liked = !!likedRecs[idx];
                  return (
                    <div
                      className={`rc${analyzed ? " entering" : ""}`}
                      key={idx}
                      ref={(el) => {
                        if (el && analyzed) {
                          setTimeout(() => el.classList.remove("entering"), idx * 90);
                        }
                      }}
                    >
                      <div className="rc-img">
                        {p.emoji}
                        {/* Heart toggle */}
                        <span
                          className="rc-heart"
                          style={{ color: liked ? "#E53935" : "#CCC", cursor: "pointer" }}
                          onClick={() => toggleHeart(idx)}
                        >
                          {liked ? "♥" : "♡"}
                        </span>
                        {/* ADD button or qty stepper — driven by qty in cart */}
                        {qty === 0 ? (
                          <button className="rc-add" onClick={() => addRecToCart(p)}>
                            ADD
                          </button>
                        ) : (
                          <div className="rc-qty-stepper">
                            <button className="rc-qty-btn" onClick={() => removeRecFromCart(p)}>−</button>
                            <span className="rc-qty-n">{qty}</span>
                            <button className="rc-qty-btn" onClick={() => addRecToCart(p)}>+</button>
                          </div>
                        )}
                      </div>
                      <div className="rc-body">
                        <div className="rc-meta">{p.weight} · <span>{p.category}</span></div>
                        <div className="rc-name">{p.name}</div>
                        {p.social_proof && <div className="rc-sp">👥 {p.social_proof}</div>}
                        {p.reason       && <div className="rc-reason">{p.reason}</div>}
                        <div>
                          <span className="rc-stars">{stars(p.rating)}</span>{" "}
                          <span className="rc-reviews">({p.reviews})</span>
                        </div>
                        <div className="rc-price">₹{p.price}</div>
                        <button className="rc-more">See more like this ▶</button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* See all */}
            <div className="see-all">
              <span style={{ fontSize: 20 }}>🛍</span>
              <span className="see-all-t">See all products ▶</span>
            </div>

            {/* Bill */}
            <div className="bill">
              <div className="bill-title">Bill details</div>
              <div className="bill-row">
                <div className="bill-label"><span className="bill-icon">📋</span> Items total</div>
                <div className="bill-amt">₹{itemsTotal}</div>
              </div>
              <div className="bill-row">
                <div className="bill-label"><span className="bill-icon">🛍</span> <span style={{ textDecoration: "underline", textDecorationStyle: "dashed" }}>Handling charge</span></div>
                <div className="bill-amt">₹2</div>
              </div>
              <div className="bill-row">
                <div className="bill-label"><span className="bill-icon">🚴</span> <span style={{ textDecoration: "underline", textDecorationStyle: "dashed" }}>Delivery charge</span></div>
                <div className="bill-amt">₹{deliveryFee}</div>
              </div>
              {itemsTotal < 199 && (
                <div className="bill-sub">Pay only ₹16 as delivery fee by shopping above ₹199</div>
              )}
              {tipAmt > 0 && (
                <div className="bill-row">
                  <div className="bill-label"><span className="bill-icon">💚</span> Tip</div>
                  <div className="bill-amt">₹{tipAmt}</div>
                </div>
              )}
              <div className="bill-total">
                <span className="bill-total-l">Grand total</span>
                <span className="bill-total-a">₹{grandTotal}</span>
              </div>
            </div>

            {/* GSTIN */}
            <div className="gstin">
              <div className="gstin-icon">🏷</div>
              <div>
                <div className="gstin-title">Add GSTIN</div>
                <div className="gstin-sub">Claim GST input credit up to 28% on your order</div>
              </div>
              <span className="gstin-arrow">›</span>
            </div>

            {/* Tip */}
            <div className="tip">
              <div className="tip-h">
                <div className="tip-text">
                  <div className="tip-heading">Tip your delivery partner</div>
                  <div className="tip-sub">Your kindness means a lot! 100% of your tip goes directly to your delivery partner.</div>
                </div>
                <div className="tip-e">🚴</div>
              </div>
              <div className="tip-opts">
                {[20, 30, 50].map((amt) => (
                  <button key={amt} className={`tip-btn${tipAmt === amt ? " sel" : ""}`} onClick={() => setTipAmt(tipAmt === amt ? 0 : amt)}>
                    {amt === 20 ? "😆" : amt === 30 ? "🤩" : "😍"}<br />₹{amt}
                  </button>
                ))}
                <button className="tip-btn">🤝<br />Custom</button>
              </div>
            </div>

            {/* Gift */}
            <div className="gift">
              <span className="gift-icon">🎁</span>
              <div>
                <div className="gift-title">Gift Packaging</div>
                <div className="gift-sub">Get your items in a special gift bag for just ₹30</div>
              </div>
              <button className="gift-sel">Select</button>
            </div>

            {/* Cancel */}
            <div className="cancel">
              <div className="cancel-title">Cancellation Policy</div>
              <div className="cancel-text">Orders cannot be cancelled once packed for delivery. In case of unexpected delays, a refund will be provided, if applicable.</div>
            </div>

            <div style={{ height: 10 }} />
          </div>{/* /scroll */}

          <div className="cta-area">
            <button className="cta">Select address at next step ▶</button>
          </div>
          <div className="home"><div className="home-bar" /></div>

        </div>{/* /screen */}
      </div>{/* /phone */}
    </div>
  );
}