import { createFileRoute } from "@tanstack/react-router";
import { PublicNav } from "@/components/PublicNav";
import { useSiteContent } from "@/hooks/useSiteContent";
import discordIcon from "@/assets/discord.svg";
import whatsappIcon from "@/assets/whatsapp.svg";

export const Route = createFileRoute("/contact")({
  component: Contact,
  head: () => ({
    meta: [
      { title: "تواصل معنا · North Store" },
      { name: "description", content: "تواصل مع فريق North Store عبر Discord أو WhatsApp للحصول على الدعم." },
    ],
  }),
});

function Contact() {
  const c = useSiteContent<{ discord: string; whatsapp: string }>("contact", { discord: "https://discord.gg/8T4cHFHJ2S", whatsapp: "966555412042" });
  return (
    <div className="page-shell">
      <style>{`
        @keyframes ct-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes ct-glow{0%,100%{box-shadow:0 20px 60px rgba(88,101,242,.35)}50%{box-shadow:0 30px 80px rgba(88,101,242,.6)}}
        @keyframes ct-wa-glow{0%,100%{box-shadow:0 20px 60px rgba(37,211,102,.35)}50%{box-shadow:0 30px 80px rgba(37,211,102,.6)}}
        @keyframes ct-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        @keyframes ct-shine{0%{transform:translateX(-120%) skewX(-20deg)}100%{transform:translateX(220%) skewX(-20deg)}}
        .ct-hero{text-align:center;padding:40px 20px 20px}
        .ct-hero h2{font-size:38px;background:linear-gradient(90deg,#c4b5fd,#f0abfc,#c4b5fd);-webkit-background-clip:text;background-clip:text;color:transparent;margin:8px 0;font-weight:900;background-size:200% 100%;animation:ct-shine 3s linear infinite}
        .ct-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px;padding:20px 0 40px;max-width:900px;margin:0 auto}
        .ct-card{position:relative;padding:34px 24px;border-radius:24px;text-align:center;text-decoration:none;overflow:hidden;isolation:isolate;animation:ct-in .5s ease both,ct-float 6s ease-in-out infinite;transition:transform .3s cubic-bezier(.2,.9,.3,1.2)}
        .ct-card:nth-child(2){animation-delay:.15s, 0s}
        .ct-card:hover{transform:translateY(-8px) scale(1.02)}
        .ct-card::before{content:"";position:absolute;top:0;left:-40%;width:60%;height:100%;background:linear-gradient(90deg,transparent,rgba(255,255,255,.18),transparent);transform:skewX(-20deg);animation:ct-shine 5s ease-in-out infinite;pointer-events:none}
        .ct-card.discord{background:linear-gradient(135deg,#5865F2 0%,#4752C4 100%);animation:ct-in .5s ease both,ct-float 6s ease-in-out infinite,ct-glow 4s ease-in-out infinite}
        .ct-card.wa{background:linear-gradient(135deg,#25D366 0%,#128C7E 100%);animation:ct-in .5s ease .15s both,ct-float 6s ease-in-out infinite .5s,ct-wa-glow 4s ease-in-out infinite}
        .ct-icon{width:84px;height:84px;margin:0 auto 16px;padding:18px;border-radius:24px;background:rgba(255,255,255,.15);backdrop-filter:blur(10px);display:flex;align-items:center;justify-content:center;transition:transform .3s}
        .ct-card:hover .ct-icon{transform:rotate(-8deg) scale(1.1)}
        .ct-icon img{width:100%;height:100%;filter:brightness(0) invert(1)}
        .ct-card h3{color:#fff;margin:8px 0;font-size:24px;font-weight:800;text-shadow:0 2px 8px rgba(0,0,0,.25)}
        .ct-card p{color:rgba(255,255,255,.92);font-size:13px;line-height:1.7;margin:0 0 14px}
        .ct-pill{display:inline-flex;align-items:center;gap:8px;padding:8px 16px;background:rgba(255,255,255,.2);border-radius:12px;color:#fff;font-weight:700;font-size:13px;backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.15)}
      `}</style>
      <PublicNav />
      <div className="ct-hero">
        <div className="kicker">// CONTACT US</div>
        <h2>تواصل معنا</h2>
        <p style={{ color: "var(--t2)", fontSize: 14 }}>اختر القناة الأنسب لك — فريقنا يرد بأسرع وقت ممكن.</p>
      </div>
      <div className="ct-grid">
        <a href={c.discord} target="_blank" rel="noreferrer" className="ct-card discord">
          <div className="ct-icon"><img src={discordIcon} alt="Discord" /></div>
          <h3>Discord</h3>
          <p>انضم لسيرفرنا للدردشة المباشرة مع الفريق ومجتمع اللاعبين</p>
          <span className="ct-pill"><i className="fa-solid fa-arrow-up-right-from-square" /> افتح Discord</span>
        </a>
        <a href={`https://wa.me/${c.whatsapp}`} target="_blank" rel="noreferrer" className="ct-card wa">
          <div className="ct-icon"><img src={whatsappIcon} alt="WhatsApp" /></div>
          <h3>WhatsApp</h3>
          <p>راسلنا مباشرة على الواتساب — رد سريع خلال دقائق</p>
          <span className="ct-pill"><i className="fa-brands fa-whatsapp" /> +{c.whatsapp}</span>
        </a>
      </div>
    </div>
  );
}
