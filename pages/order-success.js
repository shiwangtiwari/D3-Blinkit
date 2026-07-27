import { useState, useEffect } from "react";
import { useRouter } from "next/router";

export default function OrderSuccess() {
  const router = useRouter();
  const [islandState, setIslandState] = useState("pill"); // "pill" | "expanded"

  // After 1.8s, expand the dynamic island into the delivery banner
  useEffect(() => {
    const t = setTimeout(() => setIslandState("expanded"), 1800);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="page-wrapper">
      <div className="phone">
        <div className="screen" style={{ position: "relative", overflow: "hidden" }}>

          {/* Status bar — hidden behind dynamic island */}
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
              <div className="bat-w">
                <div className="bat"><div className="bat-f" /></div>
                <div className="bat-t" />
              </div>
            </div>
          </div>

          {/* Dynamic Island */}
          <div className={`di-island ${islandState}`}>
            {islandState === "pill" && (
              <div className="di-pill-inner">
                <div className="di-s" />
                <div className="di-c" />
              </div>
            )}
            {islandState === "expanded" && (
              <div className="di-expanded-inner">
                <div className="di-expanded-left">
                  <div className="di-brand">blinkit</div>
                  <div className="di-status-label">Order is packed</div>
                  <div className="di-status-time">Arriving in 9 mins</div>
                  <div className="di-progress-track">
                    <div className="di-progress-fill" />
                  </div>
                </div>
                <div className="di-expanded-right">
                  <span style={{ fontSize: 52 }}>🛍</span>
                </div>
              </div>
            )}
          </div>

          {/* Success content */}
          <div className="success-screen">
            <div className="success-content">
              <div className="success-tick-wrap">
                <div className="success-tick">✓</div>
              </div>
              <div className="success-label">ORDER PLACED</div>
              <div className="success-heading">Delivering for Shiwang</div>
              <div className="success-address">
                <span className="success-addr-name">Shiwang Tiwari,</span>
                <span className="success-addr-line">24, Saunter Living, Sector 51</span>
                <span className="success-addr-line">Gurugram, Haryana, India</span>
              </div>

              <button
                className="success-retest-btn"
                onClick={() => router.push("/checkout")}
              >
                Order again
              </button>
            </div>
          </div>

          <div className="home"><div className="home-bar" /></div>
        </div>
      </div>
    </div>
  );
}