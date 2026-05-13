import { useState, useEffect, useRef } from "react";

// ─── Utility ────────────────────────────────────────────────────────────────
const cn = (...classes) => classes.filter(Boolean).join(" ");

// ─── Data ────────────────────────────────────────────────────────────────────
const NAV_LINKS = ["Menu", "Rewards", "Catering", "Locations", "About", "Careers"];

const MENU_ITEMS = [
  { id: 1, name: "Classic Chicken Sandwich", category: "Sandwiches", price: 5.45, cal: 440, rating: 4.9, emoji: "🍔", badge: "Fan Fave", desc: "Tender whole breast filet, pickles, toasted brioche bun" },
  { id: 2, name: "Spicy Deluxe Sandwich", category: "Sandwiches", price: 6.75, cal: 570, rating: 4.8, emoji: "🌶️", badge: "Bestseller", desc: "Spicy seasoned filet, pepper jack, colby-jack, lettuce, tomato" },
  { id: 3, name: "8-Pc Nuggets", category: "Nuggets", price: 5.05, cal: 260, rating: 4.9, emoji: "🍗", badge: "Classic", desc: "Bite-sized, all-white meat chicken nuggets" },
  { id: 4, name: "Waffle Fries", category: "Sides", price: 2.85, cal: 420, rating: 4.7, emoji: "🍟", badge: "Iconic", desc: "Crispy, seasoned, hand-cut waffle fries" },
  { id: 5, name: "Peach Milkshake", category: "Drinks", price: 4.25, cal: 570, rating: 4.8, emoji: "🥤", badge: "Seasonal", desc: "Hand-spun peach milkshake with whipped cream" },
  { id: 6, name: "Cobb Salad", category: "Salads", price: 9.55, cal: 510, rating: 4.6, emoji: "🥗", badge: "Fresh", desc: "Grilled filet, bacon, eggs, blueberries, tomato" },
  { id: 7, name: "Chicken Biscuit", category: "Breakfast", price: 4.19, cal: 440, rating: 4.7, emoji: "🥐", badge: "Morning Fave", desc: "Tender filet on a warm, buttery biscuit" },
  { id: 8, name: "Frosted Lemonade", category: "Drinks", price: 4.05, cal: 330, rating: 4.9, emoji: "🍋", badge: "Must Try", desc: "Sour lemonade blended with creamy Icedream" },
  { id: 9, name: "Grilled Nuggets", category: "Nuggets", price: 5.79, cal: 130, rating: 4.7, emoji: "🍗", badge: "Healthy", desc: "Grilled whole breast nuggets, no breading" },
  { id: 10, name: "Mac & Cheese", category: "Sides", price: 3.35, cal: 440, rating: 4.6, emoji: "🧀", badge: "Comfort", desc: "Creamy, scratch-made cheddar mac & cheese" },
  { id: 11, name: "Chocolate Fudge Brownie", category: "Desserts", price: 1.99, cal: 370, rating: 4.8, emoji: "🍫", badge: "Indulge", desc: "Rich, fudgy brownie baked fresh daily" },
  { id: 12, name: "Kids Grilled Nuggets", category: "Kids Meals", price: 5.25, cal: 80, rating: 4.8, emoji: "⭐", badge: "Kids Love", desc: "Grilled nuggets with fruit cup and choice of drink" },
];

const CATEGORIES = ["All", "Sandwiches", "Nuggets", "Breakfast", "Salads", "Sides", "Desserts", "Drinks", "Kids Meals"];

const TESTIMONIALS = [
  { name: "Sarah M.", role: "Loyal Customer", text: "The chicken sandwich is life-changing. I drive 20 minutes just to get here. Worth every second.", stars: 5, avatar: "👩‍🦰" },
  { name: "James K.", role: "Food Blogger", text: "I've reviewed 200+ restaurants. The consistency here is unmatched. Every single time — perfect.", stars: 5, avatar: "👨‍💼" },
  { name: "Emily R.", role: "Mom of 3", text: "My kids absolutely love it here. The staff is always so warm and welcoming. Like family.", stars: 5, avatar: "👩" },
];

const CAREERS_PERKS = [
  { icon: "💰", title: "Competitive Pay", desc: "Above-market wages with performance bonuses and regular reviews" },
  { icon: "📚", title: "Scholarship Program", desc: "$2,500/yr in scholarships for eligible team members pursuing education" },
  { icon: "🏥", title: "Health Benefits", desc: "Medical, dental, and vision coverage from day one" },
  { icon: "🚀", title: "Career Growth", desc: "85% of our operators started as team members" },
  { icon: "🤝", title: "Community", desc: "Join a team that genuinely cares about each other and guests" },
  { icon: "🎯", title: "Leadership Training", desc: "World-class development programs and mentorship" },
];

const LOCATIONS = [
  { name: "Downtown Atlanta", addr: "123 Peachtree St NE", hours: "6AM–10PM", drive: true, wait: "4 min", busy: 65 },
  { name: "Buckhead Village", addr: "3500 Peachtree Rd NE", hours: "6AM–11PM", drive: true, wait: "8 min", busy: 82 },
  { name: "Midtown Square", addr: "1000 Spring St NW", hours: "6AM–10PM", drive: false, wait: "2 min", busy: 45 },
  { name: "Decatur Commons", addr: "450 Church St", hours: "6AM–9PM", drive: true, wait: "12 min", busy: 90 },
];

// ─── Hooks ──────────────────────────────────────────────────────────────────
function useCountUp(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function useInView(threshold = 0.2) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Components ──────────────────────────────────────────────────────────────

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? "#F59E0B" : "#D1D5DB", fontSize: 11 }}>★</span>
      ))}
    </div>
  );
}

function Badge({ text }) {
  return (
    <span style={{
      background: "linear-gradient(135deg, #E51636, #c01230)",
      color: "#fff",
      fontSize: 10,
      fontWeight: 700,
      letterSpacing: "0.05em",
      padding: "2px 8px",
      borderRadius: 20,
      textTransform: "uppercase",
    }}>{text}</span>
  );
}

function CartDrawer({ cart, onClose, onUpdateQty }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", justifyContent: "flex-end" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }} />
      <div style={{
        position: "relative", width: 380, maxWidth: "100vw", background: "#fff",
        boxShadow: "-20px 0 60px rgba(0,0,0,0.15)", display: "flex", flexDirection: "column",
        animation: "slideInRight 0.35s cubic-bezier(0.16,1,0.3,1)"
      }}>
        <style>{`@keyframes slideInRight { from { transform: translateX(100%) } to { transform: translateX(0) } }`}</style>
        <div style={{ padding: "24px 24px 16px", borderBottom: "1px solid #F3F4F6", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 800, color: "#111" }}>Your Order</div>
            <div style={{ fontSize: 12, color: "#6B7280", marginTop: 2 }}>{cart.reduce((s,i) => s + i.qty, 0)} items</div>
          </div>
          <button onClick={onClose} style={{ width: 36, height: 36, borderRadius: "50%", border: "none", background: "#F3F4F6", cursor: "pointer", fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
          {cart.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "#9CA3AF" }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🛒</div>
              <div style={{ fontSize: 16, fontWeight: 600 }}>Your cart is empty</div>
              <div style={{ fontSize: 13, marginTop: 6 }}>Add some delicious items!</div>
            </div>
          ) : cart.map(item => (
            <div key={item.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid #F9FAFB" }}>
              <div style={{ fontSize: 32 }}>{item.emoji}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#111" }}>{item.name}</div>
                <div style={{ fontSize: 13, color: "#E51636", fontWeight: 700 }}>${(item.price * item.qty).toFixed(2)}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <button onClick={() => onUpdateQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: "50%", border: "2px solid #E5E7EB", background: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>−</button>
                <span style={{ fontSize: 14, fontWeight: 700, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                <button onClick={() => onUpdateQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: "50%", border: "none", background: "#E51636", color: "#fff", cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>+</button>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div style={{ padding: "20px 24px", borderTop: "1px solid #F3F4F6" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 16 }}>
              <span style={{ fontSize: 14, color: "#6B7280" }}>Subtotal</span>
              <span style={{ fontSize: 16, fontWeight: 800, color: "#111" }}>${total.toFixed(2)}</span>
            </div>
            <button style={{
              width: "100%", padding: "16px", borderRadius: 14, border: "none",
              background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
              fontSize: 16, fontWeight: 800, cursor: "pointer", letterSpacing: "0.02em",
              boxShadow: "0 8px 24px rgba(229,22,54,0.35)",
            }}>
              Checkout · ${total.toFixed(2)}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Pages ───────────────────────────────────────────────────────────────────

function HomePage({ onAddToCart, onOpenCart }) {
  const [statsRef, statsInView] = useInView();
  const c1 = useCountUp(2800, 2200, statsInView);
  const c2 = useCountUp(98, 2000, statsInView);
  const c3 = useCountUp(1200000, 2500, statsInView);
  const [featured] = useState(MENU_ITEMS.slice(0, 4));
  const [hoveredCard, setHoveredCard] = useState(null);
  const [added, setAdded] = useState(null);

  const handleAdd = (item) => {
    onAddToCart(item);
    setAdded(item.id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <div>
      {/* HERO */}
      <section style={{
        minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a0608 40%, #2d0b10 70%, #1a0608 100%)",
        position: "relative", overflow: "hidden", padding: "120px 20px 80px",
      }}>
        {/* Animated orbs */}
        {[
          { size: 600, x: "-10%", y: "-20%", color: "rgba(229,22,54,0.12)", delay: 0 },
          { size: 400, x: "60%", y: "10%", color: "rgba(229,22,54,0.08)", delay: 1 },
          { size: 300, x: "30%", y: "60%", color: "rgba(255,100,50,0.06)", delay: 2 },
        ].map((orb, i) => (
          <div key={i} style={{
            position: "absolute", width: orb.size, height: orb.size, borderRadius: "50%",
            background: `radial-gradient(circle, ${orb.color}, transparent)`,
            left: orb.x, top: orb.y, filter: "blur(40px)",
            animation: `pulse ${3 + i}s ease-in-out infinite alternate`,
            animationDelay: `${orb.delay}s`,
          }} />
        ))}
        <style>{`
          @keyframes pulse { from { transform: scale(1); opacity: 0.6 } to { transform: scale(1.15); opacity: 1 } }
          @keyframes float { 0%,100% { transform: translateY(0px) rotate(0deg) } 33% { transform: translateY(-12px) rotate(2deg) } 66% { transform: translateY(-6px) rotate(-1deg) } }
          @keyframes fadeInUp { from { opacity:0; transform:translateY(40px) } to { opacity:1; transform:translateY(0) } }
          @keyframes fadeInScale { from { opacity:0; transform:scale(0.92) } to { opacity:1; transform:scale(1) } }
          @keyframes shimmer { 0% { background-position: -200% center } 100% { background-position: 200% center } }
          @keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }
          @keyframes countUp { from { opacity:0; transform:translateY(20px) } to { opacity:1; transform:translateY(0) } }
          @keyframes cardIn { from { opacity:0; transform:translateY(30px) scale(0.95) } to { opacity:1; transform:translateY(0) scale(1) } }
          @keyframes progressBar { from { width:0 } to { width: var(--w) } }
        `}</style>

        {/* Floating food emojis */}
        {["🍗","🍔","🍟","🥤","🍋","⭐"].map((e, i) => (
          <div key={i} style={{
            position: "absolute", fontSize: 28 + (i % 3) * 8, opacity: 0.15,
            left: `${10 + i * 15}%`, top: `${15 + (i % 3) * 25}%`,
            animation: `float ${4 + i * 0.7}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
            filter: "blur(0.5px)",
          }}>{e}</div>
        ))}

        <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: 780 }}>
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8, padding: "8px 16px",
            background: "rgba(229,22,54,0.15)", borderRadius: 100, border: "1px solid rgba(229,22,54,0.3)",
            marginBottom: 28, animation: "fadeInUp 0.7s ease both",
          }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#E51636", display: "block", animation: "pulse 1.5s ease-in-out infinite" }} />
            <span style={{ color: "#E51636", fontSize: 13, fontWeight: 700, letterSpacing: "0.05em" }}>NOW OPEN · ORDER IN MINUTES</span>
          </div>

          <h1 style={{
            fontSize: "clamp(42px, 8vw, 88px)", fontWeight: 900, lineHeight: 1.0,
            color: "#fff", marginBottom: 24, letterSpacing: "-0.03em",
            animation: "fadeInUp 0.8s 0.15s ease both",
            textShadow: "0 0 80px rgba(229,22,54,0.3)",
          }}>
            Taste the
            <span style={{
              display: "block",
              background: "linear-gradient(90deg, #E51636, #FF6B6B, #E51636)",
              backgroundSize: "200% auto",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              animation: "shimmer 3s linear infinite",
            }}>Difference</span>
          </h1>

          <p style={{
            fontSize: "clamp(16px, 2.5vw, 20px)", color: "rgba(255,255,255,0.65)",
            lineHeight: 1.6, marginBottom: 40, maxWidth: 540, margin: "0 auto 40px",
            animation: "fadeInUp 0.9s 0.3s ease both",
          }}>
            Hand-crafted chicken sandwiches, waffle fries, and real Southern hospitality. Every bite made fresh, every time.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap", animation: "fadeInUp 1s 0.45s ease both" }}>
            <button
              onClick={onOpenCart}
              style={{
                padding: "18px 40px", borderRadius: 100, border: "none",
                background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
                fontSize: 16, fontWeight: 800, cursor: "pointer", letterSpacing: "0.02em",
                boxShadow: "0 16px 48px rgba(229,22,54,0.45), inset 0 1px 0 rgba(255,255,255,0.15)",
                transition: "all 0.3s cubic-bezier(0.16,1,0.3,1)",
              }}
              onMouseEnter={e => { e.target.style.transform = "translateY(-2px) scale(1.03)"; e.target.style.boxShadow = "0 20px 56px rgba(229,22,54,0.55), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
              onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 16px 48px rgba(229,22,54,0.45), inset 0 1px 0 rgba(255,255,255,0.15)"; }}
            >
              🛒 Order Now
            </button>
            <button style={{
              padding: "18px 40px", borderRadius: 100, border: "1.5px solid rgba(255,255,255,0.25)",
              background: "rgba(255,255,255,0.05)", color: "#fff", backdropFilter: "blur(8px)",
              fontSize: 16, fontWeight: 700, cursor: "pointer", letterSpacing: "0.02em",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.12)"; e.target.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.05)"; e.target.style.transform = "none"; }}
            >
              Explore Menu ↓
            </button>
          </div>

          {/* Trust badges */}
          <div style={{ display: "flex", gap: 32, justifyContent: "center", marginTop: 56, animation: "fadeInUp 1.1s 0.6s ease both" }}>
            {[["⭐ 4.9", "50K+ Reviews"], ["🏆", "Best Chicken 2024"], ["🚀 2 min", "Avg. Prep Time"]].map(([icon, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#fff" }}>{icon}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.45)", marginTop: 2, letterSpacing: "0.03em" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 120, background: "linear-gradient(transparent, #FAF7F4)" }} />
      </section>

      {/* POPULAR MEALS */}
      <section style={{ background: "#FAF7F4", padding: "80px 20px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#E51636", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Most Loved</div>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 52px)", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.03em", lineHeight: 1.1 }}>Fan Favorites</h2>
            <p style={{ fontSize: 17, color: "#6B7280", marginTop: 12, maxWidth: 400, margin: "12px auto 0" }}>The dishes our guests order again and again</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
            {featured.map((item, i) => (
              <div key={item.id}
                onMouseEnter={() => setHoveredCard(item.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "#fff", borderRadius: 24, overflow: "hidden",
                  boxShadow: hoveredCard === item.id ? "0 24px 64px rgba(0,0,0,0.12)" : "0 4px 20px rgba(0,0,0,0.06)",
                  transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
                  transform: hoveredCard === item.id ? "translateY(-8px)" : "none",
                  animation: `cardIn 0.6s ${i * 0.1}s ease both`,
                  cursor: "pointer",
                }}>
                {/* Food image area */}
                <div style={{
                  height: 180, background: hoveredCard === item.id
                    ? "linear-gradient(135deg, #fef0f2, #fff5f5)"
                    : "linear-gradient(135deg, #FEF9F7, #FFF5F3)",
                  display: "flex", alignItems: "center", justifyContent: "center", position: "relative",
                  transition: "background 0.3s ease",
                }}>
                  <div style={{
                    fontSize: 80,
                    transform: hoveredCard === item.id ? "scale(1.15) rotate(5deg)" : "scale(1) rotate(0deg)",
                    transition: "transform 0.4s cubic-bezier(0.16,1,0.3,1)",
                    filter: "drop-shadow(0 12px 24px rgba(0,0,0,0.12))",
                  }}>{item.emoji}</div>
                  <div style={{ position: "absolute", top: 14, left: 14 }}><Badge text={item.badge} /></div>
                </div>
                <div style={{ padding: "20px 20px 24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 6 }}>
                    <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0a0a0a", lineHeight: 1.2, flex: 1 }}>{item.name}</h3>
                    <span style={{ fontSize: 17, fontWeight: 800, color: "#E51636", marginLeft: 8 }}>${item.price.toFixed(2)}</span>
                  </div>
                  <p style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.4, marginBottom: 12 }}>{item.desc}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <StarRating rating={item.rating} />
                      <span style={{ fontSize: 12, color: "#6B7280" }}>{item.rating}</span>
                    </div>
                    <span style={{ fontSize: 12, color: "#9CA3AF" }}>{item.cal} cal</span>
                  </div>
                  <button
                    onClick={() => handleAdd(item)}
                    style={{
                      width: "100%", padding: "12px", borderRadius: 12, border: "none",
                      background: added === item.id
                        ? "linear-gradient(135deg, #10B981, #059669)"
                        : "linear-gradient(135deg, #E51636, #c01230)",
                      color: "#fff", fontSize: 14, fontWeight: 800, cursor: "pointer",
                      transition: "all 0.3s ease",
                      boxShadow: added === item.id ? "0 4px 16px rgba(16,185,129,0.3)" : "0 4px 16px rgba(229,22,54,0.25)",
                    }}
                  >
                    {added === item.id ? "✓ Added!" : "Add to Order"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section ref={statsRef} style={{
        background: "linear-gradient(135deg, #E51636 0%, #c01230 100%)",
        padding: "72px 20px",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, textAlign: "center" }}>
          {[
            { value: `${c1.toLocaleString()}+`, label: "Locations Nationwide", icon: "📍" },
            { value: `${c2}%`, label: "Customer Satisfaction", icon: "❤️" },
            { value: `${(c3/1000000).toFixed(1)}M+`, label: "Orders Served Monthly", icon: "🍗" },
          ].map(stat => (
            <div key={stat.label} style={{ animation: statsInView ? "countUp 0.7s ease both" : "none" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{stat.icon}</div>
              <div style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,0.75)", marginTop: 8, fontWeight: 600, letterSpacing: "0.03em" }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section style={{ background: "#fff", padding: "80px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 56 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#E51636", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12 }}>Real People, Real Love</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 44px)", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.03em" }}>What Our Guests Say</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {TESTIMONIALS.map((t, i) => (
              <div key={t.name} style={{
                background: "#FAF7F4", borderRadius: 24, padding: "32px 28px",
                border: "1px solid #F0EDE8",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 48px rgba(0,0,0,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "none"; }}
              >
                <div style={{ display: "flex", gap: 4, marginBottom: 16 }}>
                  {[...Array(t.stars)].map((_, j) => <span key={j} style={{ color: "#F59E0B", fontSize: 16 }}>★</span>)}
                </div>
                <p style={{ fontSize: 15, color: "#374151", lineHeight: 1.7, marginBottom: 24, fontStyle: "italic" }}>"{t.text}"</p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#E51636", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>{t.avatar}</div>
                  <div>
                    <div style={{ fontWeight: 800, fontSize: 14, color: "#0a0a0a" }}>{t.name}</div>
                    <div style={{ fontSize: 12, color: "#9CA3AF" }}>{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REWARDS PROMO */}
      <section style={{
        background: "linear-gradient(135deg, #0a0a0a 0%, #1a0608 100%)",
        padding: "80px 20px", overflow: "hidden",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", alignItems: "center", gap: 60, flexWrap: "wrap", justifyContent: "center" }}>
          {/* Phone mockup */}
          <div style={{ position: "relative", flexShrink: 0 }}>
            <div style={{
              width: 220, height: 440, background: "#1a1a2e", borderRadius: 36, border: "8px solid #2d2d3d",
              boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)",
              overflow: "hidden", display: "flex", flexDirection: "column",
              animation: "float 4s ease-in-out infinite",
            }}>
              <div style={{ background: "#E51636", height: 80, display: "flex", alignItems: "center", justifyContent: "center", padding: 16 }}>
                <span style={{ color: "#fff", fontWeight: 900, fontSize: 18 }}>🍗 Rewards</span>
              </div>
              <div style={{ padding: 16, flex: 1 }}>
                <div style={{ background: "rgba(229,22,54,0.15)", borderRadius: 16, padding: 16, marginBottom: 12, border: "1px solid rgba(229,22,54,0.2)" }}>
                  <div style={{ fontSize: 10, color: "rgba(255,255,255,0.5)", marginBottom: 4 }}>POINTS BALANCE</div>
                  <div style={{ fontSize: 32, fontWeight: 900, color: "#E51636" }}>2,840</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 4 }}>160 pts to next reward</div>
                  {/* Progress bar */}
                  <div style={{ height: 6, background: "rgba(255,255,255,0.1)", borderRadius: 3, marginTop: 10 }}>
                    <div style={{ height: "100%", width: "94%", background: "linear-gradient(90deg, #E51636, #FF6B6B)", borderRadius: 3 }} />
                  </div>
                </div>
                {["Free Sandwich 🎁", "Double Points 2x", "Mystery Reward ✨"].map((r, i) => (
                  <div key={r} style={{ background: "rgba(255,255,255,0.04)", borderRadius: 10, padding: "10px 12px", marginBottom: 8, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 11, color: "rgba(255,255,255,0.7)" }}>{r}</span>
                    <span style={{ fontSize: 10, color: "#E51636", fontWeight: 700 }}>{[1400, 500, 2500][i]} pts</span>
                  </div>
                ))}
              </div>
            </div>
            {/* Floating points badge */}
            <div style={{
              position: "absolute", top: 20, right: -30,
              background: "linear-gradient(135deg, #F59E0B, #D97706)",
              borderRadius: 16, padding: "8px 14px",
              boxShadow: "0 8px 24px rgba(245,158,11,0.4)",
              animation: "float 3s 0.5s ease-in-out infinite",
            }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: "#fff" }}>+150 pts</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,0.8)" }}>On next order!</div>
            </div>
          </div>

          <div style={{ flex: 1, minWidth: 280 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#E51636", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Rewards Program</div>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 48px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
              Every Bite<br />Earns a Reward
            </h2>
            <p style={{ fontSize: 16, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, marginBottom: 32, maxWidth: 440 }}>
              Join millions earning free food, exclusive perks, and early access to new menu items. The more you order, the more you earn.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 32 }}>
              {["Earn 10 pts per dollar spent", "Unlock free menu items", "Birthday rewards & surprise drops", "Early access to new items"].map(perk => (
                <div key={perk} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 24, height: 24, borderRadius: "50%", background: "rgba(229,22,54,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "#E51636", fontSize: 13 }}>✓</span>
                  </div>
                  <span style={{ fontSize: 15, color: "rgba(255,255,255,0.8)", fontWeight: 500 }}>{perk}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
              <button style={{
                padding: "14px 28px", borderRadius: 100, border: "none",
                background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
                fontSize: 14, fontWeight: 800, cursor: "pointer",
                boxShadow: "0 8px 24px rgba(229,22,54,0.4)",
              }}>📱 Download App</button>
              <button style={{
                padding: "14px 28px", borderRadius: 100, border: "1.5px solid rgba(255,255,255,0.2)",
                background: "transparent", color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer",
              }}>Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{
        background: "#FAF7F4", padding: "80px 20px", textAlign: "center",
        backgroundImage: "radial-gradient(circle at 20% 80%, rgba(229,22,54,0.04) 0%, transparent 60%), radial-gradient(circle at 80% 20%, rgba(229,22,54,0.04) 0%, transparent 60%)",
      }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>🍗</div>
          <h2 style={{ fontSize: "clamp(30px, 5vw, 52px)", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 16 }}>
            Ready to Order?
          </h2>
          <p style={{ fontSize: 17, color: "#6B7280", lineHeight: 1.6, marginBottom: 36 }}>
            Fresh, hot, and ready in minutes. Pick up in store or get it delivered straight to your door.
          </p>
          <button
            onClick={onOpenCart}
            style={{
              padding: "20px 56px", borderRadius: 100, border: "none",
              background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
              fontSize: 18, fontWeight: 900, cursor: "pointer",
              boxShadow: "0 16px 48px rgba(229,22,54,0.4)",
              letterSpacing: "0.02em",
              transition: "all 0.3s ease",
            }}
            onMouseEnter={e => { e.target.style.transform = "translateY(-3px) scale(1.02)"; e.target.style.boxShadow = "0 24px 60px rgba(229,22,54,0.5)"; }}
            onMouseLeave={e => { e.target.style.transform = "none"; e.target.style.boxShadow = "0 16px 48px rgba(229,22,54,0.4)"; }}
          >
            Start Your Order →
          </button>
        </div>
      </section>
    </div>
  );
}

function MenuPage({ onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [added, setAdded] = useState(null);
  const [modal, setModal] = useState(null);

  const filtered = MENU_ITEMS.filter(item =>
    (activeCategory === "All" || item.category === activeCategory) &&
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleAdd = (item, e) => {
    e?.stopPropagation();
    onAddToCart(item);
    setAdded(item.id);
    setTimeout(() => setAdded(null), 1200);
  };

  return (
    <div style={{ background: "#FAF7F4", minHeight: "100vh", padding: "100px 20px 60px" }}>
      <style>{`@keyframes modalIn { from { opacity:0; transform:scale(0.92) translateY(20px) } to { opacity:1; transform:scale(1) translateY(0) } }`}</style>

      {/* Modal */}
      {modal && (
        <div style={{ position: "fixed", inset: 0, zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={() => setModal(null)} style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(6px)" }} />
          <div style={{
            position: "relative", background: "#fff", borderRadius: 28, padding: 36, maxWidth: 480, width: "100%",
            boxShadow: "0 40px 80px rgba(0,0,0,0.2)", animation: "modalIn 0.3s ease both",
          }}>
            <button onClick={() => setModal(null)} style={{ position: "absolute", top: 16, right: 16, width: 36, height: 36, borderRadius: "50%", border: "none", background: "#F3F4F6", cursor: "pointer", fontSize: 18 }}>×</button>
            <div style={{ fontSize: 80, textAlign: "center", marginBottom: 16 }}>{modal.emoji}</div>
            <Badge text={modal.badge} />
            <h2 style={{ fontSize: 24, fontWeight: 900, color: "#0a0a0a", marginTop: 12, marginBottom: 8 }}>{modal.name}</h2>
            <p style={{ fontSize: 15, color: "#6B7280", lineHeight: 1.6, marginBottom: 20 }}>{modal.desc}</p>
            <div style={{ display: "flex", gap: 16, marginBottom: 24 }}>
              <div style={{ flex: 1, background: "#FAF7F4", borderRadius: 14, padding: "12px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#E51636" }}>${modal.price.toFixed(2)}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF" }}>Price</div>
              </div>
              <div style={{ flex: 1, background: "#FAF7F4", borderRadius: 14, padding: "12px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#0a0a0a" }}>{modal.cal}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF" }}>Calories</div>
              </div>
              <div style={{ flex: 1, background: "#FAF7F4", borderRadius: 14, padding: "12px 16px", textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 900, color: "#F59E0B" }}>{modal.rating}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF" }}>Rating</div>
              </div>
            </div>
            <button onClick={() => { handleAdd(modal); setModal(null); }} style={{
              width: "100%", padding: 16, borderRadius: 14, border: "none",
              background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
              fontSize: 16, fontWeight: 800, cursor: "pointer",
              boxShadow: "0 8px 24px rgba(229,22,54,0.3)",
            }}>Add to Order</button>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 40 }}>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.03em", marginBottom: 12 }}>Our Menu</h1>
          <p style={{ fontSize: 17, color: "#6B7280" }}>Fresh ingredients, real flavors. Made with love, every time.</p>
        </div>

        {/* Search */}
        <div style={{ position: "relative", maxWidth: 480, margin: "0 auto 32px" }}>
          <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: 18, color: "#9CA3AF" }}>🔍</span>
          <input
            value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search menu…"
            style={{
              width: "100%", padding: "16px 16px 16px 50px", borderRadius: 100, border: "2px solid #E5E7EB",
              fontSize: 15, outline: "none", background: "#fff", boxSizing: "border-box",
              transition: "border-color 0.2s ease",
              fontFamily: "inherit",
            }}
            onFocus={e => e.target.style.borderColor = "#E51636"}
            onBlur={e => e.target.style.borderColor = "#E5E7EB"}
          />
        </div>

        {/* Categories */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center", marginBottom: 40 }}>
          {CATEGORIES.map(cat => (
            <button key={cat} onClick={() => setActiveCategory(cat)} style={{
              padding: "10px 20px", borderRadius: 100,
              border: activeCategory === cat ? "none" : "1.5px solid #E5E7EB",
              background: activeCategory === cat ? "linear-gradient(135deg, #E51636, #c01230)" : "#fff",
              color: activeCategory === cat ? "#fff" : "#374151",
              fontSize: 13, fontWeight: 700, cursor: "pointer",
              transition: "all 0.25s ease",
              boxShadow: activeCategory === cat ? "0 4px 16px rgba(229,22,54,0.25)" : "none",
            }}>{cat}</button>
          ))}
        </div>

        {/* Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 20 }}>
          {filtered.map((item, i) => (
            <div key={item.id} onClick={() => setModal(item)} style={{
              background: "#fff", borderRadius: 20, overflow: "hidden", cursor: "pointer",
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease",
              animation: `cardIn 0.5s ${i * 0.05}s ease both`,
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; }}
            >
              <div style={{ height: 150, background: "linear-gradient(135deg, #FEF9F7, #FFF5F3)", display: "flex", alignItems: "center", justifyContent: "center", position: "relative" }}>
                <span style={{ fontSize: 64, filter: "drop-shadow(0 8px 16px rgba(0,0,0,0.1))" }}>{item.emoji}</span>
                <div style={{ position: "absolute", top: 10, left: 10 }}><Badge text={item.badge} /></div>
              </div>
              <div style={{ padding: "16px 16px 20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
                  <h3 style={{ fontSize: 14, fontWeight: 800, color: "#0a0a0a", flex: 1, lineHeight: 1.2 }}>{item.name}</h3>
                  <span style={{ fontSize: 15, fontWeight: 800, color: "#E51636", marginLeft: 8 }}>${item.price.toFixed(2)}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 12 }}>
                  <StarRating rating={item.rating} />
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>{item.cal} cal</span>
                </div>
                <button onClick={(e) => handleAdd(item, e)} style={{
                  width: "100%", padding: "10px", borderRadius: 10, border: "none",
                  background: added === item.id ? "linear-gradient(135deg, #10B981, #059669)" : "linear-gradient(135deg, #E51636, #c01230)",
                  color: "#fff", fontSize: 13, fontWeight: 800, cursor: "pointer",
                  transition: "background 0.3s ease",
                }}>
                  {added === item.id ? "✓ Added!" : "+ Add"}
                </button>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px", color: "#9CA3AF" }}>
            <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
            <div style={{ fontSize: 18, fontWeight: 700 }}>No results found</div>
          </div>
        )}
      </div>
    </div>
  );
}

function RewardsPage() {
  return (
    <div style={{ background: "#0a0a0a", minHeight: "100vh", padding: "100px 20px 80px" }}>
      <style>{`@keyframes spinSlow { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }`}</style>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <div style={{ display: "inline-block", padding: "8px 20px", background: "rgba(229,22,54,0.15)", borderRadius: 100, border: "1px solid rgba(229,22,54,0.3)", marginBottom: 20 }}>
            <span style={{ color: "#E51636", fontSize: 13, fontWeight: 800, letterSpacing: "0.05em" }}>⭐ LOYALTY PROGRAM</span>
          </div>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.0, marginBottom: 16 }}>
            Earn Rewards,<br />
            <span style={{ background: "linear-gradient(90deg, #E51636, #FF6B6B)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Get Free Food</span>
          </h1>
          <p style={{ fontSize: 18, color: "rgba(255,255,255,0.55)", maxWidth: 520, margin: "0 auto" }}>
            The more you love us, the more we love you back. Every order earns points toward free meals.
          </p>
        </div>

        {/* Tiers */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 20, marginBottom: 64 }}>
          {[
            { tier: "Silver", icon: "🥈", pts: "0–999", color: "#9CA3AF", perks: ["10 pts per $1", "Birthday reward", "Mobile ordering"] },
            { tier: "Gold", icon: "🥇", pts: "1,000–4,999", color: "#F59E0B", perks: ["12 pts per $1", "Double point days", "Priority service", "Free upgrade"] },
            { tier: "Diamond", icon: "💎", pts: "5,000+", color: "#60A5FA", perks: ["15 pts per $1", "Free items monthly", "VIP events", "Dedicated support", "Surprise drops"] },
          ].map(tier => (
            <div key={tier.tier} style={{
              background: "rgba(255,255,255,0.04)", borderRadius: 24, padding: 28,
              border: `1px solid rgba(255,255,255,0.08)`,
              backdropFilter: "blur(10px)",
              transition: "all 0.3s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.07)"; e.currentTarget.style.transform = "translateY(-4px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.transform = "none"; }}
            >
              <div style={{ fontSize: 40, marginBottom: 12 }}>{tier.icon}</div>
              <div style={{ fontSize: 20, fontWeight: 900, color: tier.color, marginBottom: 4 }}>{tier.tier}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginBottom: 20, fontWeight: 600 }}>{tier.pts} points</div>
              {tier.perks.map(p => (
                <div key={p} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                  <span style={{ color: tier.color, fontSize: 14 }}>✓</span>
                  <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)" }}>{p}</span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Download CTA */}
        <div style={{
          background: "linear-gradient(135deg, #E51636, #c01230)",
          borderRadius: 28, padding: "48px 40px", textAlign: "center",
          boxShadow: "0 24px 64px rgba(229,22,54,0.35)",
        }}>
          <h2 style={{ fontSize: "clamp(24px, 4vw, 40px)", fontWeight: 900, color: "#fff", marginBottom: 12 }}>Download the App Today</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 28 }}>Get 500 bonus points when you sign up and place your first order.</p>
          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button style={{ padding: "14px 32px", borderRadius: 100, background: "#fff", border: "none", fontSize: 15, fontWeight: 800, color: "#E51636", cursor: "pointer" }}>📱 App Store</button>
            <button style={{ padding: "14px 32px", borderRadius: 100, background: "rgba(255,255,255,0.15)", border: "1.5px solid rgba(255,255,255,0.3)", fontSize: 15, fontWeight: 800, color: "#fff", cursor: "pointer" }}>🤖 Google Play</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function LocationsPage() {
  const [query, setQuery] = useState("");
  const filtered = LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()) || l.addr.toLowerCase().includes(query.toLowerCase()));

  return (
    <div style={{ background: "#FAF7F4", minHeight: "100vh", padding: "100px 20px 80px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 64px)", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.03em", marginBottom: 12 }}>Find a Location</h1>
          <p style={{ fontSize: 17, color: "#6B7280", marginBottom: 28 }}>Over 2,800 locations nationwide. One is always near you.</p>
          <div style={{ position: "relative", maxWidth: 480, margin: "0 auto" }}>
            <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: 18 }}>📍</span>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search city or address…"
              style={{ width: "100%", padding: "16px 16px 16px 50px", borderRadius: 100, border: "2px solid #E5E7EB", fontSize: 15, outline: "none", background: "#fff", boxSizing: "border-box", fontFamily: "inherit" }}
              onFocus={e => e.target.style.borderColor = "#E51636"}
              onBlur={e => e.target.style.borderColor = "#E5E7EB"}
            />
          </div>
        </div>

        {/* Map placeholder */}
        <div style={{
          background: "linear-gradient(135deg, #e8f4f0, #d1e8e2)",
          borderRadius: 24, height: 280, marginBottom: 32,
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "2px dashed #9CA3AF", position: "relative", overflow: "hidden",
        }}>
          <div style={{ textAlign: "center", zIndex: 1 }}>
            <div style={{ fontSize: 48, marginBottom: 8 }}>🗺️</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#374151" }}>Interactive Map</div>
            <div style={{ fontSize: 13, color: "#6B7280", marginTop: 4 }}>Enable location to find stores near you</div>
          </div>
          {/* Decorative pins */}
          {[{ x: "25%", y: "30%" }, { x: "55%", y: "45%" }, { x: "70%", y: "25%" }, { x: "40%", y: "65%" }].map((p, i) => (
            <div key={i} style={{ position: "absolute", left: p.x, top: p.y, fontSize: 24, animation: `float ${2 + i * 0.4}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>📍</div>
          ))}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
          {filtered.map(loc => (
            <div key={loc.name} style={{
              background: "#fff", borderRadius: 20, padding: 24, boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
              transition: "all 0.3s ease", cursor: "pointer",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.1)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.06)"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                <div>
                  <h3 style={{ fontSize: 16, fontWeight: 800, color: "#0a0a0a", marginBottom: 4 }}>{loc.name}</h3>
                  <p style={{ fontSize: 13, color: "#9CA3AF" }}>{loc.addr}</p>
                </div>
                <span style={{ fontSize: 24 }}>🍗</span>
              </div>
              {/* Busy indicator */}
              <div style={{ marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: "#6B7280", fontWeight: 600 }}>Busyness</span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: loc.busy > 75 ? "#EF4444" : loc.busy > 50 ? "#F59E0B" : "#10B981" }}>
                    {loc.busy > 75 ? "Very Busy" : loc.busy > 50 ? "Moderate" : "Not Busy"}
                  </span>
                </div>
                <div style={{ height: 6, background: "#F3F4F6", borderRadius: 3 }}>
                  <div style={{ height: "100%", width: `${loc.busy}%`, borderRadius: 3, background: loc.busy > 75 ? "#EF4444" : loc.busy > 50 ? "#F59E0B" : "#10B981", transition: "width 1s ease" }} />
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 12, padding: "4px 10px", background: "#F3F4F6", borderRadius: 100, color: "#374151", fontWeight: 600 }}>🕐 {loc.hours}</span>
                <span style={{ fontSize: 12, padding: "4px 10px", background: "#FEF0F2", borderRadius: 100, color: "#E51636", fontWeight: 600 }}>⏱ {loc.wait} wait</span>
                {loc.drive && <span style={{ fontSize: 12, padding: "4px 10px", background: "#F0FDF4", borderRadius: 100, color: "#16A34A", fontWeight: 600 }}>🚗 Drive-Thru</span>}
              </div>
              <button style={{
                width: "100%", marginTop: 16, padding: "11px", borderRadius: 12, border: "none",
                background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
                fontSize: 14, fontWeight: 700, cursor: "pointer",
              }}>Get Directions →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CareersPage() {
  const jobs = [
    { title: "Team Member", dept: "Restaurant Operations", loc: "Multiple Locations", type: "Part-time / Full-time" },
    { title: "Shift Leader", dept: "Restaurant Operations", loc: "Atlanta, GA", type: "Full-time" },
    { title: "Restaurant Manager", dept: "Management", loc: "Various", type: "Full-time" },
    { title: "Digital Marketing Specialist", dept: "Marketing", loc: "Remote", type: "Full-time" },
    { title: "App Developer", dept: "Technology", loc: "Remote", type: "Full-time" },
    { title: "Catering Coordinator", dept: "Catering", loc: "Atlanta, GA", type: "Full-time" },
  ];
  return (
    <div style={{ background: "#FAF7F4", minHeight: "100vh", padding: "100px 20px 80px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Hero */}
        <div style={{
          background: "linear-gradient(135deg, #0a0a0a, #1a0608)", borderRadius: 28, padding: "64px 48px",
          marginBottom: 56, position: "relative", overflow: "hidden",
        }}>
          <div style={{ position: "absolute", right: -40, top: -40, fontSize: 200, opacity: 0.06 }}>🍗</div>
          <div style={{ position: "relative", zIndex: 1, maxWidth: 560 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: "#E51636", letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 16 }}>Join the Team</div>
            <h1 style={{ fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 900, color: "#fff", letterSpacing: "-0.03em", lineHeight: 1.1, marginBottom: 20 }}>
              A Career Worth<br />Showing Up For
            </h1>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,0.65)", lineHeight: 1.7, marginBottom: 28 }}>
              We believe in creating futures, not just filling positions. Join a team that genuinely invests in your success.
            </p>
            <button style={{ padding: "16px 36px", borderRadius: 100, border: "none", background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff", fontSize: 15, fontWeight: 800, cursor: "pointer" }}>View Open Roles</button>
          </div>
        </div>

        {/* Perks */}
        <div style={{ marginBottom: 56 }}>
          <h2 style={{ fontSize: 32, fontWeight: 900, color: "#0a0a0a", marginBottom: 32, letterSpacing: "-0.02em" }}>Why Work With Us?</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {CAREERS_PERKS.map(perk => (
              <div key={perk.title} style={{
                background: "#fff", borderRadius: 20, padding: "28px 24px",
                boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
                transition: "all 0.3s ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(0,0,0,0.08)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.05)"; }}
              >
                <div style={{ fontSize: 32, marginBottom: 14 }}>{perk.icon}</div>
                <h3 style={{ fontSize: 17, fontWeight: 800, color: "#0a0a0a", marginBottom: 8 }}>{perk.title}</h3>
                <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.6 }}>{perk.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Job listings */}
        <h2 style={{ fontSize: 32, fontWeight: 900, color: "#0a0a0a", marginBottom: 24, letterSpacing: "-0.02em" }}>Open Positions</h2>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {jobs.map(job => (
            <div key={job.title} style={{
              background: "#fff", borderRadius: 16, padding: "20px 24px",
              display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
              boxShadow: "0 2px 12px rgba(0,0,0,0.05)",
              transition: "all 0.3s ease", cursor: "pointer",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateX(4px)"; e.currentTarget.style.borderLeft = "4px solid #E51636"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.borderLeft = "none"; }}
            >
              <div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#0a0a0a", marginBottom: 4 }}>{job.title}</div>
                <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 12, color: "#6B7280" }}>🏢 {job.dept}</span>
                  <span style={{ fontSize: 12, color: "#6B7280" }}>📍 {job.loc}</span>
                  <span style={{ fontSize: 12, padding: "2px 10px", background: "#FEF0F2", borderRadius: 100, color: "#E51636", fontWeight: 700 }}>{job.type}</span>
                </div>
              </div>
              <button style={{ padding: "10px 20px", borderRadius: 100, border: "2px solid #E51636", background: "transparent", color: "#E51636", fontSize: 13, fontWeight: 800, cursor: "pointer", transition: "all 0.2s ease" }}
                onMouseEnter={e => { e.target.style.background = "#E51636"; e.target.style.color = "#fff"; }}
                onMouseLeave={e => { e.target.style.background = "transparent"; e.target.style.color = "#E51636"; }}
              >Apply Now →</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AboutPage() {
  return (
    <div style={{ background: "#FAF7F4", minHeight: "100vh", padding: "100px 20px 80px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h1 style={{ fontSize: "clamp(36px, 6vw, 72px)", fontWeight: 900, color: "#0a0a0a", letterSpacing: "-0.03em", marginBottom: 16 }}>Our Story</h1>
          <p style={{ fontSize: 18, color: "#6B7280", lineHeight: 1.7, maxWidth: 600, margin: "0 auto" }}>
            Born from a simple idea — that chicken done right changes everything — we've been serving joy one sandwich at a time since 1967.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, marginBottom: 64, alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 80, marginBottom: 20, filter: "drop-shadow(0 16px 32px rgba(0,0,0,0.15))", animation: "float 4s ease-in-out infinite" }}>🍗</div>
            <h2 style={{ fontSize: 32, fontWeight: 900, color: "#0a0a0a", marginBottom: 16, letterSpacing: "-0.02em" }}>Crafted with Purpose</h2>
            <p style={{ fontSize: 16, color: "#6B7280", lineHeight: 1.8 }}>
              Every sandwich starts with a whole chicken breast, hand-breaded and cooked fresh to order. No shortcuts. No compromises. Just pure, honest food made the right way.
            </p>
          </div>
          <div style={{ background: "#fff", borderRadius: 24, padding: 32, boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}>
            {[["1967", "Founded in College Park, GA"], ["1986", "1,000th restaurant opened"], ["2012", "Launched mobile rewards app"], ["2024", "2,800+ locations & growing"]].map(([year, ev]) => (
              <div key={year} style={{ display: "flex", gap: 20, paddingBottom: 20, marginBottom: 20, borderBottom: "1px solid #F3F4F6" }}>
                <div style={{ fontSize: 14, fontWeight: 900, color: "#E51636", minWidth: 44 }}>{year}</div>
                <div style={{ fontSize: 14, color: "#374151", fontWeight: 600 }}>{ev}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div style={{ background: "linear-gradient(135deg, #E51636, #c01230)", borderRadius: 28, padding: "56px 48px", textAlign: "center" }}>
          <h2 style={{ fontSize: 36, fontWeight: 900, color: "#fff", marginBottom: 12 }}>Our Core Values</h2>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.8)", marginBottom: 40 }}>The principles that guide every decision we make</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 24 }}>
            {[["❤️", "Genuine Care", "For every guest and team member"], ["✨", "Excellence", "In everything we do"], ["🤝", "Integrity", "Doing what's right, always"], ["🌱", "Growth", "Investing in people and communities"]].map(([icon, val, desc]) => (
              <div key={val} style={{ background: "rgba(255,255,255,0.12)", borderRadius: 20, padding: 24, backdropFilter: "blur(10px)" }}>
                <div style={{ fontSize: 32, marginBottom: 12 }}>{icon}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: "#fff", marginBottom: 8 }}>{val}</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.75)" }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── App Shell ───────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState("Home");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i).filter(i => i.qty > 0));
  };

  const totalItems = cart.reduce((s, i) => s + i.qty, 0);

  const navBg = page === "Home" && !scrolled
    ? "transparent"
    : scrolled || page !== "Home"
    ? "rgba(255,255,255,0.95)"
    : "rgba(255,255,255,0)";

  const navTextColor = page === "Home" && !scrolled ? "#fff" : "#0a0a0a";

  const renderPage = () => {
    switch (page) {
      case "Home": return <HomePage onAddToCart={addToCart} onOpenCart={() => setCartOpen(true)} />;
      case "Menu": return <MenuPage onAddToCart={addToCart} />;
      case "Rewards": return <RewardsPage />;
      case "Locations": return <LocationsPage />;
      case "Careers": return <CareersPage />;
      case "About": return <AboutPage />;
      default: return (
        <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "100px 20px", background: "#FAF7F4", textAlign: "center" }}>
          <div>
            <div style={{ fontSize: 64, marginBottom: 20 }}>🚧</div>
            <h1 style={{ fontSize: 36, fontWeight: 900, color: "#0a0a0a", marginBottom: 12 }}>{page} Page</h1>
            <p style={{ fontSize: 17, color: "#6B7280" }}>Coming soon — we're cooking something great!</p>
          </div>
        </div>
      );
    }
  };

  return (
    <div style={{ fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { overflow-x: hidden; }
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@400;500;600;700;800;900&display=swap');
        h1, h2, h3, h4 { font-family: 'DM Sans', sans-serif; }
        p, button, input, span, div { font-family: 'DM Sans', sans-serif; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #f1f1f1; }
        ::-webkit-scrollbar-thumb { background: #E51636; border-radius: 2px; }
      `}</style>

      {/* NAVBAR */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
        padding: "0 24px",
        background: navBg,
        backdropFilter: scrolled || page !== "Home" ? "blur(20px)" : "none",
        boxShadow: scrolled || page !== "Home" ? "0 1px 0 rgba(0,0,0,0.08)" : "none",
        transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)",
        height: 68, display: "flex", alignItems: "center",
      }}>
        <div style={{ maxWidth: 1200, width: "100%", margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          {/* Logo */}
          <button onClick={() => setPage("Home")} style={{ display: "flex", alignItems: "center", gap: 10, border: "none", background: "none", cursor: "pointer" }}>
            <div style={{
              width: 38, height: 38, borderRadius: 10, background: "linear-gradient(135deg, #E51636, #c01230)",
              display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
              boxShadow: "0 4px 12px rgba(229,22,54,0.3)",
            }}>🍗</div>
            <span style={{ fontSize: 20, fontWeight: 900, color: navTextColor, letterSpacing: "-0.02em", transition: "color 0.3s ease" }}>
              Crisp & Co.
            </span>
          </button>

          {/* Desktop Nav */}
          <div style={{ display: "flex", alignItems: "center", gap: 4, "@media(max-width:768px)": { display: "none" } }}>
            {NAV_LINKS.map(link => (
              <button key={link} onClick={() => setPage(link)} style={{
                padding: "8px 14px", borderRadius: 100, border: "none", background: "none",
                color: page === link ? "#E51636" : navTextColor,
                fontSize: 14, fontWeight: page === link ? 800 : 600, cursor: "pointer",
                transition: "all 0.2s ease",
              }}
                onMouseEnter={e => { if (page !== link) e.target.style.background = "rgba(229,22,54,0.08)"; }}
                onMouseLeave={e => { e.target.style.background = "none"; }}
              >{link}</button>
            ))}
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* Cart */}
            <button onClick={() => setCartOpen(true)} style={{
              position: "relative", padding: "9px 20px", borderRadius: 100, border: "none",
              background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
              fontSize: 14, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", gap: 6,
              boxShadow: "0 4px 16px rgba(229,22,54,0.3)",
              transition: "all 0.25s ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-1px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(229,22,54,0.4)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 4px 16px rgba(229,22,54,0.3)"; }}
            >
              🛒 Order
              {totalItems > 0 && (
                <span style={{ background: "#fff", color: "#E51636", borderRadius: "50%", width: 20, height: 20, fontSize: 11, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center" }}>{totalItems}</span>
              )}
            </button>
            {/* Mobile menu toggle */}
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} style={{
              display: "none", width: 36, height: 36, borderRadius: 8, border: "none",
              background: "rgba(229,22,54,0.1)", cursor: "pointer", fontSize: 18, color: "#E51636",
              alignItems: "center", justifyContent: "center",
              "@media(max-width:768px)": { display: "flex" },
            }}>☰</button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div style={{
          position: "fixed", top: 68, left: 0, right: 0, bottom: 0, zIndex: 999,
          background: "rgba(255,255,255,0.98)", backdropFilter: "blur(20px)",
          padding: "20px 24px", display: "flex", flexDirection: "column", gap: 8,
        }}>
          {NAV_LINKS.map(link => (
            <button key={link} onClick={() => { setPage(link); setMobileMenuOpen(false); }} style={{
              padding: "16px 20px", borderRadius: 14, border: "none",
              background: page === link ? "#FEF0F2" : "transparent",
              color: page === link ? "#E51636" : "#374151",
              fontSize: 17, fontWeight: 700, cursor: "pointer", textAlign: "left",
            }}>{link}</button>
          ))}
        </div>
      )}

      {/* Page Content */}
      <main style={{ minHeight: "100vh" }}>
        {renderPage()}
      </main>

      {/* Footer */}
      <footer style={{ background: "#0a0a0a", padding: "56px 24px 32px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, marginBottom: 40 }}>
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
                <div style={{ width: 36, height: 36, borderRadius: 9, background: "#E51636", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🍗</div>
                <span style={{ fontSize: 18, fontWeight: 900, color: "#fff" }}>Crisp & Co.</span>
              </div>
              <p style={{ fontSize: 14, color: "rgba(255,255,255,0.45)", lineHeight: 1.7 }}>Hand-crafted chicken since 1967. Made fresh, served with love.</p>
            </div>
            {[
              ["Company", ["About Us", "Careers", "Press", "Investors"]],
              ["Food", ["Full Menu", "Nutrition", "Allergens", "Catering"]],
              ["Support", ["Find a Location", "Contact Us", "Gift Cards", "App Support"]],
            ].map(([title, links]) => (
              <div key={title}>
                <h4 style={{ fontSize: 13, fontWeight: 800, color: "rgba(255,255,255,0.5)", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 16 }}>{title}</h4>
                {links.map(l => (
                  <div key={l} style={{ fontSize: 14, color: "rgba(255,255,255,0.65)", marginBottom: 10, cursor: "pointer", transition: "color 0.2s" }}
                    onMouseEnter={e => e.target.style.color = "#fff"}
                    onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.65)"}
                  >{l}</div>
                ))}
              </div>
            ))}
          </div>
          <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>© 2026 Crisp & Co. All rights reserved.</span>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>Privacy · Terms · Accessibility</span>
          </div>
        </div>
      </footer>

      {/* Cart Drawer */}
      {cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onUpdateQty={updateQty} />}

      {/* Floating mobile order button */}
      <button
        onClick={() => setCartOpen(true)}
        style={{
          position: "fixed", bottom: 24, right: 24, zIndex: 800,
          padding: "14px 24px", borderRadius: 100, border: "none",
          background: "linear-gradient(135deg, #E51636, #c01230)", color: "#fff",
          fontSize: 15, fontWeight: 800, cursor: "pointer",
          boxShadow: "0 8px 32px rgba(229,22,54,0.5)",
          display: "flex", alignItems: "center", gap: 8,
          transition: "all 0.3s ease",
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.05)"; e.currentTarget.style.boxShadow = "0 12px 40px rgba(229,22,54,0.6)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = "0 8px 32px rgba(229,22,54,0.5)"; }}
      >
        🛒 {totalItems > 0 ? `${totalItems} item${totalItems > 1 ? "s" : ""} · $${cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2)}` : "Order Now"}
      </button>
    </div>
  );
}
