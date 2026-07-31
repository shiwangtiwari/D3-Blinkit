import Head from "next/head";
import { useRouter } from "next/router";

const BLINKIT_FAVICON = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAIAAAAlC+aJAAABdmlDQ1BJQ0MgUHJvZmlsZQAAeJylkLFLw0AYxV9bRdFKBx0cHDIUB2lB6uKodShIKaVWsOqSpEkrJG1IUkQcHVw7dFFxsYr/gW7iPyAIgjq56OygIIKU+K4pxKGd/MLd9+PdvcvdA8JNQzWdoXnArLl2IZOWNkqbEv6UrDrWcj6fxcD6ekRI9IekOGvwvr41XtYcFQiNkhdVy3bJS+TcrmsJbpKn1KpcJp+TEzYvSL4XuuLzm+CKz9+C7WJhBQhHyVLF54RgxWfxFkmt2ibZIMdNo6H27iNeEtVq62vsM93hoIAM0pCgoIEdGHCRZK8xs/6+VNeXQ50elbOFPdh0VFClN0G1wVM1dp26xs/gDlaQfZCpoy+k/D9EV4HhV8/7nANGToDOoef9nHlepw1EnoHbVuCvtxjnO/VmoMVPgdgBcHUTaMoFcM2Mp18s2Za7UoQjrOvAxyUwUQImmfXY1n/X/bx762g/AcV9IHsHHB0Ds9wf2/4F9IxzaxM+sS0AAAvMSURBVHic7ZlrjF3Vdcf/a+29z7nnvubeeXn8mMGPccDO1El5FOoY8wgQIKUhLaGVAmqpQtR8aUjThyLaSlGF2qRpIlrqkqgIWldJLSBBoDTYdRvaYCGwMRhkMAZ77PF4PC+P78zcua9z9lr9cMcuHl+TSq00iTR/3Q/n3LPP3ut39l6PfQ5V996Cn2fxYhvwf9USwGJrCWCxtQSw2FoCWGwtASy2lgAWW0sAi60lgMXWEsD/t/QixxfThQAKEBSqUFWBUou7iJQEqqoEAVRVoQL9KYMqRCGkzUZ6/iVAoYCR+QsKkAKqALWyYV62hXVIYAI2BgqoeO9ZmxznhvTMoWVSGNE6wTCrkFEfq8gHAFh2RE7ZcxInusAsJbZMUCvsSVUNM0BCYB8LiJSUWjydBQDqPdI59/TOqUefPAUEt27O/f59PdVKbMAAAepF05ng0R1jT+2e9pp86e7eM7PJ9l0jlun+T/f8+s2d1UqNGcA58whQVYSh+bNtIy8fnBWlr9zXc+M1bbVywgYAVDW09uGDg/tKc6T0u+tWbO7t/Oq+w4dny5G1f/qRtX1RqiGe0GImFgAQyJMJRyfjPQfmlGr9fY6IfaIwCiQAQ4mMOT5S+ckbpcT7uz/RdeRY5T/2TAF841VFWG34xIkzDIEolNBcMsTs3h6c23OgrCLjpS42gKp4AtSrD1y4vzT7o5GS8XRrX/tm6FvTc/umywUOKomqQJVarqQWSwhQ5yibdsrsHJE1+bYAamAAL7OzdSiCgHNphrfq5fbruwJnjaVrNkVkuFDMA6K1BjkHNlAFTHWuCvFRymTTTiVxliCqpJl8ACaQQezvXLVsoL1NlDbl8mxcNqC0sWlrcmFgwzBuVFr6Y0sAqJKIimgU2vFx/fZTp46frKVTdMvmwm3XFEEQgTS911MuTd0dlokKmei558ffOFpn0k9eu2x4bPa5/5zwMV09kPvN21bCxt6LiKoAAmExJvzOjrGpsq9Vks0fyXT0hxOJhECi+sShoZFKYpkSxfYjwysCd0dvV95ZrwshWgMAENEo4gOHa3d88c29b85k0sZZ80/Pnv7cXV3fePBDzV5ENZWyT++a/Ppjx0H+7//kF145OP34MyP5gvnhC9VDQ1PlmmQit/1HEy8eKH3noQ/zfIyD98LZ6JHHh7+67UhD0d9t773zo1878u5zx6ci1i8OrPuXwROlGFlnY8hj755KA9euKBZD5xNd4AgXA1BVpFL82qE51fjmawpnpvXEaD2VC/7ue+M3XdWdyzrvlUCqyGZsoSPNJGHKpNOmUMh0FIKDx6cu7Usbw0dHKoXu7JO7z3z29plsxooAXoqF4CcvVP7ysWPZtnQxxI5vXrZuTcYNUmc6FaqkAxrI5/ZPl0WVgfX5VAdzilhbxeiLJzKCCMJQtj24/l8f3rjr0Q133VIoV+J0xn73+dF6nZgISoCKqPfivUK9CqA6W67/ypaOXd8eeH7bwNbL22ersXW899CMYRbxqZR5/VD85W8cZhM6NP7qj1YPrI8aszVLEJWaaIc1j2z58GW5VNV7B/3alZf9w7WbioFN/MLQ+wEAZJjKFX/d5bnP3NZRjyuFnPzxfX3dOQPo8Fh1ajoJbDPznNclgUAaJ3LHlmI+L7m8fuq6vG8oSJPEN5NjKrTbnhwem/JxnNz/a72fvKlrplQ1hrSZuACChgQz3yHSRGluFUF/ygwAItqRD6BJHEu1otmUCbPslUQ1Fga1mFEFoESMRERjVp/AA2cTYbOBqvqEYtFUwD/eNz012ghDxXnrowlDzcCfqCZJyyT2gQAiGkVmz+vTp0Z9W2cu6krvfnlqeLTBltoyYS7jYrnYU1EAzCAWIhXi+aGVABAoVgpC39tp2fLet8pf/+fhMB2pf38KJwIJAYBXCqyzkbtYPdHaiZuNUwEfG40/+5VDn/748lOT1ad3jqcjOz5R33pFW0IiHsxMBCIwgeZ/xM3Tc10BTISzDYylRiV+4LdX3vnx7hs+v7+YT/3jM2O3Xl28/mNt6olBNP+omUWIJFbzN28NbsilP7N6WZulC4LQBTOgIICSBLWGVMpaaAv2Ha79wV8ffWTHyHRsJ87EG1dHv3N3T3kmbsRSqSc+kSShuYbUahp7NGLfqKHcUC/NmTBepFr3lbr6GPXY1GsyF/s1K1PrN6W/8Kne06VKreH+8FuD01MQm1R9UvPee4HBx7o652qJGtp9avqh1997tTTtjIUuXEkLZ4Cg6rk9awZWp4joV29oX90XPfzd4emSWE4+cWXxwc+vKhaoLYcNa0LvtS3HdW8G+iKmpJA1y7q4f03E7LMZpwA88hm3fk2KEiq2m1j9xr5IjYQhZKb2hd9Yvve90+OnTaVce2rX+NpLs2un605dNjSIa/f0Lz+dJDuHJ3IBfrmjfWUq8iJ6QT1E7//ERCCFB0yigFhAmH06E0yXkpPjcSYyl6x0SHy10VCyIg5Qww2BgRghspRAyQNQNuyZPEBeRX1KydN8UcdKatmTEhtib2teYCB1zxGgpKRGYcWCYxuY0bKve1mRDQNoPfHKSufnYjr/GxkpCJSEZOrioQRCEiPlrEsDquVygzRIBaqqDQ8ywmDD5EUBJKJMza2CMAuJVYCtkIcQqzEh+VqDoEIEBQRgEiaoNuMUMaAQY0ziISpeEBoY4poXAIZb+PECHxCGqprTsxIFJsoaJuTyTg2ODibHTtazmVQmQ5NlrcRIZ9mxkVinZhMVgiKTts4gCJCOrJIzloj9zCzHrKxcnvbvDDci56OccY6cpciSM0YptJajKGCCVxDZybKQl9CZXN65wAhrJufSKaMXOMBCH1CQIanVzBPPjd/yS92D4zNbP1o8dLzyX3tnarFuubIwPjUTReGxobphZHLUvyrljD7+g9EHfmtVtYoX9s9sWJOZmkkSH7/8eiWfxb339H35mwfuvPGSVFDb/uzJu25eNVtOJifLG9bliH2U5p0vVs7M1O65vfulN6c3b8pkMzpbxucefOfPf69/RTftea20emXQ2ZZ59a3T6/qyG9e5Rj0x5+JySycGSFXrie7YPbGyh/7iibG+HpPLpY68O3d4sObFvfDy0EMPrDtyovL4D0596d61PZ3wnsP27MlDpX97Ze6lN+YY2l5In6lpezsQa3tb+snd485IrhC+M1gdmqysXh7sfOX4TVevcra6/+3Zjf2Fv/3eyLERjIxW7r9v3bO7jq/qKb5ycI7eNhI3Tk7IoaOTW6/o/P6PJ7rblre3s8T6/pzQak9MIG+Wtdsbruqw8EYwV6lHoXlvqD46US9kg8TX1/ZmO3KZVw+ezqb52Gj8/WfGn95VygSB9xjobztycrY9bdQbJNJTtNddnt/6i8XedleuNZa32+svL+ai8J1jMy8dmBlYkydthKEp5t2GD+Xqpdq+12Y3XJo6OjQ3eGKuoWQUqYhm5mopFuMAWVhULHBiEKl6niiTVbUBLNH4maQ0l/R1ZZh1YqZm4NYsp0ojeW9I+3s5lzZvD+nMjF/VQ6Uy2tuCuWpVhVd0uBNj9UvXBmOT3NOhxHxqXKwhhQ8DBXis1KhXTd8qc3K80dsVvDtUuWxN1mg8WXaXrNC5qtv+w5Pp0N28pfjvL5YCi61XZDsLLk7qROaDAEDKwsZCSFUIEGeImH3iBXDGQKkRJ8TkAorriJXSoYIJDa8OPiE2SmrqiaYcavUk4KAhCeCdsc3qQMUTAmcUnMR1MiGShgtCrTcSEjY2qdU55bgRw6XUEqbL3JaFCOqxXFhPXAAAVRKIIRCgAANelYlUSaFE84WGeiEmYJ6zufUlsIeyNmdSmYlUm6M2LwuUCCzkoUTNtKQKIlVighCgSqQCGLAqFMIGza1zs58FAC2cmNTgf16iCM7WJ4T5NKgAQMxn2/O5/xTgs62ad52r4Jvpp1nDKoFBZ41p2kU6X5oTAGLMsxJIBC1Nb+pn7s3cOdEFBy31swvwv9QSwGJrCWCxtQSw2FoCWGwtASy2lgAWW0sAi60lgMXWzz3AfwOXixlw5myQHgAAAABJRU5ErkJggg==";

const FF = "-apple-system, BlinkMacSystemFont, 'Inter', sans-serif";
const GREEN = "#54B226";
const YELLOW = "#F8CB46";
const DARK = "#1A1A1A";
const GREY = "#6B6B6B";
const BORDER = "#E8E8E8";
const BG = "#F7F7F7";

const BlinkitWordmark = ({ height = 28 }) => (
  <svg viewBox="0 0 228 60" height={height} xmlns="http://www.w3.org/2000/svg" style={{ display: "block" }}>
    <path fill="#F8CB45" d="M28.7,14.4c3.9,0,7.3,1,10.3,2.9c3.1,1.9,5.5,4.6,7.2,8.1c1.7,3.3,2.5,7.3,2.5,11.8c0,4.4-0.8,8.3-2.5,11.8c-1.7,3.5-4,6.2-7.1,8.1c-3.1,2-6.6,3-10.4,3c-2.8,0-5.5-0.6-7.9-1.7c-2.5-1.2-4.6-2.8-6.4-4.9V59H0V0h14.4v20.9c1.8-2.1,3.9-3.7,6.4-4.8C23.2,14.9,25.9,14.4,28.7,14.4z M24.4,48.1c2,0,3.9-0.5,5.5-1.4c1.6-0.9,2.9-2.2,3.8-3.9c0.9-1.6,1.4-3.5,1.4-5.6c0-2.1-0.5-3.9-1.4-5.6c-0.9-1.7-2.2-3-3.8-3.9c-1.6-0.9-3.4-1.4-5.5-1.4c-1.9,0-3.6,0.5-5.2,1.4c-1.5,0.9-2.7,2.2-3.6,3.8c-0.9,1.7-1.3,3.6-1.3,5.7c0,2.1,0.4,4,1.3,5.7c0.9,1.6,2,2.9,3.6,3.9C20.7,47.6,22.4,48.1,24.4,48.1z"/>
    <path fill="#F8CB45" d="M50.7,59V0H65v59H50.7z"/>
    <path fill="#F8CB45" d="M69.1,59V15.4h14.3V59H69.1z"/>
    <path fill="#F8CB45" d="M114.5,14.4c3.1,0,5.8,0.7,8.3,2.1c2.5,1.4,4.4,3.4,5.8,5.9c1.3,2.6,2,5.5,2,8.8V59h-13.7V34.4c0-1.6-0.3-3-1-4.2c-0.6-1.3-1.5-2.2-2.6-2.9c-1.1-0.7-2.4-1-3.9-1c-1.4,0-2.7,0.3-3.9,1c-1.2,0.7-2.1,1.6-2.8,2.7c-0.7,1.1-1,2.4-1,3.9L101.6,59H87.3V15.4h14.3v5c1.3-1.9,3.2-3.3,5.4-4.4C109.3,14.9,111.8,14.4,114.5,14.4z"/>
    <path fill="#F8CB45" d="M162.1,34.4L178.4,59h-16.2l-9.5-15.4l-4.4,5.1V59h-14.4V0h14.4v32.6L162,15.4h16.2L162.1,34.4z"/>
    <path fill="#F8CB45" d="M69.1,0h14.3v11.2H69.1V0z"/>
    <path fill="#54B226" d="M180.6,58.8V15.2h14.3v43.6H180.6z"/>
    <path fill="#54B226" d="M225.1,46.5l2.9,9.2c-1.3,1.2-2.9,2.2-4.9,3c-2,0.8-3.9,1.2-5.7,1.2c-2.7,0-5.1-0.6-7.2-1.8c-2.1-1.2-3.8-2.9-5-5c-1.2-2.1-1.8-4.5-1.8-7.2V26.6h-5.7V15.2h5.7V0h13.7v15.2h9v11.4h-9v16.6c0,1.4,0.4,2.5,1.1,3.4c0.7,0.9,1.7,1.3,2.8,1.3c0.8,0,1.6-0.1,2.3-0.4C224.1,47.4,224.7,47,225.1,46.5z"/>
    <path fill="#54B226" d="M180.5,0h14.3v11.2h-14.3V0z"/>
  </svg>
);

function NavBar() {
  const router = useRouter();
  const links = [
    { href: "/rice", label: "RICE Score" },
    { href: "/guesstimate", label: "Guesstimate" },
    { href: "/how-it-works", label: "How It Works" },
  ];
  return (
    <div style={{ display: "flex", gap: 4, marginBottom: 32, borderBottom: `1.5px solid ${BORDER}`, paddingBottom: 0 }}>
      {links.map(l => {
        const active = router.pathname === l.href;
        return (
          <a
            key={l.href}
            href={l.href}
            style={{
              fontFamily: FF,
              fontSize: 13,
              fontWeight: active ? 700 : 500,
              color: active ? DARK : GREY,
              padding: "8px 16px",
              borderBottom: active ? "2px solid #F8CB46" : "2px solid transparent",
              marginBottom: -1.5,
              textDecoration: "none",
            }}
          >
            {l.label}
          </a>
        );
      })}
    </div>
  );
}

function SectionLabel({ children }) {
  return (
    <p style={{ fontFamily: FF, fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.8px", color: GREEN, marginBottom: 10 }}>
      {children}
    </p>
  );
}

function SectionHeading({ children }) {
  return (
    <h2 style={{ fontFamily: FF, fontSize: 22, fontWeight: 800, color: DARK, letterSpacing: "-0.4px", marginBottom: 6, lineHeight: 1.25 }}>
      {children}
    </h2>
  );
}

function SectionSubtitle({ children }) {
  return (
    <p style={{ fontFamily: FF, fontSize: 14, color: GREY, lineHeight: 1.65, marginBottom: 28 }}>
      {children}
    </p>
  );
}

function Divider() {
  return <hr style={{ border: "none", borderTop: `1.5px solid ${BORDER}`, margin: "48px 0" }} />;
}

function StepCard({ num, title, body }) {
  return (
    <div style={{ display: "flex", gap: 20, alignItems: "flex-start", marginBottom: 20 }}>
      <div style={{ width: 36, height: 36, borderRadius: "50%", background: YELLOW, color: DARK, fontFamily: FF, fontWeight: 800, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 2 }}>
        {num}
      </div>
      <div>
        <p style={{ fontFamily: FF, fontWeight: 700, fontSize: 15, color: DARK, marginBottom: 4 }}>{title}</p>
        <p style={{ fontFamily: FF, fontSize: 13.5, color: GREY, lineHeight: 1.65, margin: 0 }}>{body}</p>
      </div>
    </div>
  );
}

function InfoCard({ title, body, accent }) {
  return (
    <div style={{ background: BG, borderLeft: `3px solid ${accent || YELLOW}`, borderRadius: "0 10px 10px 0", padding: "16px 20px", marginBottom: 14 }}>
      {title && <p style={{ fontFamily: FF, fontWeight: 700, fontSize: 13, color: DARK, marginBottom: 6 }}>{title}</p>}
      <p style={{ fontFamily: FF, fontSize: 13, color: GREY, lineHeight: 1.65, margin: 0 }}>{body}</p>
    </div>
  );
}

function CategoryPill({ label }) {
  return (
    <span style={{ display: "inline-block", background: "#fff", border: `1.5px solid ${BORDER}`, borderRadius: 6, padding: "4px 12px", fontFamily: FF, fontSize: 12, fontWeight: 600, color: DARK, margin: "4px 4px 4px 0" }}>
      {label}
    </span>
  );
}

function AssetLink({ href, label, desc }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", gap: 16, alignItems: "center", padding: "14px 18px", background: "#fff", border: `1.5px solid ${BORDER}`, borderRadius: 10, textDecoration: "none", marginBottom: 10, transition: "border-color 0.15s" }}
      onMouseEnter={e => e.currentTarget.style.borderColor = YELLOW}
      onMouseLeave={e => e.currentTarget.style.borderColor = BORDER}
    >
      <div style={{ width: 36, height: 36, background: YELLOW, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={DARK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
      </div>
      <div>
        <p style={{ fontFamily: FF, fontWeight: 700, fontSize: 14, color: DARK, margin: 0 }}>{label}</p>
        <p style={{ fontFamily: FF, fontSize: 12, color: GREY, margin: 0 }}>{desc}</p>
      </div>
    </a>
  );
}

export default function HowItWorks() {
  return (
    <>
      <Head>
        <title>How It Works: Blinkit Smart Basket</title>
        <meta name="description" content="Full technical and design breakdown of the Blinkit Smart Basket prototype." />
        <link rel="icon" href={BLINKIT_FAVICON} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </Head>

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "2.5rem 1.5rem 4rem", fontFamily: FF, background: "#f9f9f8", minHeight: "100vh", color: DARK }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
          <BlinkitWordmark height={28} />
          <div style={{ width: 1.5, height: 28, background: BORDER }} />
          <span style={{ fontFamily: FF, fontSize: 15, fontWeight: 700, color: DARK }}>Smart Basket</span>
        </div>
        <p style={{ fontFamily: FF, fontSize: 13, color: GREY, marginTop: 4, marginBottom: 24 }}>
          NextLeap PM Fellowship 2026 · Technical and design breakdown
        </p>

        <NavBar />

        {/* SECTION 1: What is Smart Basket */}
        <SectionLabel>01: The feature</SectionLabel>
        <SectionHeading>What Smart Basket is</SectionHeading>
        <SectionSubtitle>
          Smart Basket is an AI-powered cross-category nudge that appears at checkout. It reads the user's current basket, identifies which top-level categories are already in it, and suggests exactly one product from a genuinely different category, with social proof and contextual reasoning, before the user confirms their order.
        </SectionSubtitle>

        <InfoCard
          title="Why checkout, not banners"
          body="Primary research showed 24% of users ignore banners entirely and a further majority have learned to scroll past them. Checkout is the one moment where attention is locked and intent is highest. A suggestion at checkout is not a promotion. It is help, in context, at the right moment."
        />
        <InfoCard
          title="Why one product, not three"
          body="Showing multiple suggestions increases cognitive load and reduces the probability of action on any single item. One specific pick forces Claude to make the best possible call rather than hedging. The evaluator can see three options by tapping the nudge, but the primary recommendation is always singular."
        />
        <InfoCard
          title="Why an AI model and not a rule engine"
          body="Rule engines can block same-category suggestions but cannot reason about basket context. Claude reads the full cart, identifies the dominant use case (e.g. morning grocery run vs. snack restocking), and generates a product recommendation with a written reason that is specific to what is actually in the basket."
        />

        <Divider />

        {/* SECTION 2: How to use the prototype */}
        <SectionLabel>02: Using the prototype</SectionLabel>
        <SectionHeading>How to use the checkout page</SectionHeading>
        <SectionSubtitle>
          The prototype lives at /checkout. It is a pixel-accurate clone of the Blinkit checkout screen with the Smart Basket nudge built in. Here is the exact sequence.
        </SectionSubtitle>

        <StepCard num="1" title="Open the checkout page" body="Navigate to /checkout. You will see a pre-filled basket of grocery items: milk, bread, eggs, and similar staples. These represent a typical high-frequency Blinkit order." />
        <StepCard num="2" title="Modify the basket if you want" body="Tap the + or − buttons next to any item to adjust quantities. Remove items with the trash icon. Add items from the suggested list below the basket. The nudge responds to whatever is in the cart at the time it fires." />
        <StepCard num="3" title="Watch for the Smart Basket nudge" body="After 4.5 seconds, a soft card appears below the order summary. Not a modal, not a pop-up. It shows one product from a category not in your basket, with a short reason and a social proof line (e.g. '430+ orders near you this week')." />
        <StepCard num="4" title="Interact with the nudge" body="Tap 'See Smart Picks' to open a bottom sheet with up to 3 Claude-generated suggestions. Each shows the product, price, reason, and an Add button. Tapping Add puts the item into the basket inline. No page navigation required." />
        <StepCard num="5" title="Dismiss if not interested" body="Tap the X on the nudge card to dismiss it. It will not reappear for this session. This mirrors the guardrail in the rollout plan: suppress after dismissal, never force re-engagement." />
        <StepCard num="6" title="Proceed to order" body="Tap 'Place Order' to complete the flow. You will land on a success screen. Return to /checkout to run the flow again with a different basket composition." />

        <Divider />

        {/* SECTION 3: The rule engine */}
        <SectionLabel>03: The algorithm</SectionLabel>
        <SectionHeading>Cross-category rule engine</SectionHeading>
        <SectionSubtitle>
          Before Claude is called, a deterministic rule engine runs on the basket to ensure the suggestion is always from a genuinely different top-level category. This is the most important constraint in the system.
        </SectionSubtitle>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 24 }}>
          {[
            { title: "Step 1: Detect categories", body: "Each item in the basket is matched against a regex-based category detector. Product name keywords map to one of 9 internal category keys." },
            { title: "Step 2: Build existing set", body: "All detected categories are collected into a set called existingCats. This is what the user already buys." },
            { title: "Step 3: Build target set", body: "ALL_TARGETS is the complete list of 9 categories. Target candidates = ALL_TARGETS minus existingCats. Claude can only suggest from this filtered set." },
            { title: "Step 4: Rank targets", body: "Targets are scored by basket signals: morning basket favors health/wellness; snack-heavy basket favors beverages; household basket favors personal care. AOV tier adjusts price anchoring." },
          ].map(c => (
            <div key={c.title} style={{ background: BG, borderRadius: 10, padding: "18px 20px" }}>
              <p style={{ fontFamily: FF, fontWeight: 700, fontSize: 13, color: DARK, marginBottom: 6 }}>{c.title}</p>
              <p style={{ fontFamily: FF, fontSize: 13, color: GREY, lineHeight: 1.6, margin: 0 }}>{c.body}</p>
            </div>
          ))}
        </div>

        <p style={{ fontFamily: FF, fontSize: 13, color: GREY, marginBottom: 12 }}>The 9 categories Claude can suggest from:</p>
        <div style={{ marginBottom: 28 }}>
          {["Dairy", "Snacks", "Beverages", "Baby Care", "Home Cleaning", "Personal Care", "Pet Supplies", "Health & Wellness", "Grocery Staples"].map(l => (
            <CategoryPill key={l} label={l} />
          ))}
        </div>

        <InfoCard
          title="Why this matters"
          body="Without the rule engine, Claude could suggest a different brand of milk to a user who already has milk in their cart. That is not cross-category discovery. It is a substitution. The rule engine makes the cross-category guarantee hard and deterministic before any AI reasoning runs."
          accent={GREEN}
        />

        <Divider />

        {/* SECTION 4: Claude API integration */}
        <SectionLabel>04: The AI layer</SectionLabel>
        <SectionHeading>Claude API integration</SectionHeading>
        <SectionSubtitle>
          The Claude API call happens server-side. The browser never sees the API key. Here is the exact architecture.
        </SectionSubtitle>

        <StepCard num="1" title="Request from the browser" body="When the basket is stable and 4.5 seconds have elapsed, the checkout page sends a POST request to /api/recommend with the basket items as JSON. No API key is sent from the browser." />
        <StepCard num="2" title="Server-side rule engine" body="The /api/recommend route runs detectCategory() on each item, builds existingCats and targetCats, ranks targets by basket signals, and selects the top 2 candidate categories." />
        <StepCard num="3" title="Prompt construction" body="A structured prompt is assembled server-side. It tells Claude the basket contents, the existing categories, the target categories it must choose from, the AOV tier, and the instruction to return exactly one product with a reason and a social proof line." />
        <StepCard num="4" title="Claude generates the suggestion" body="claude-sonnet-4-6 returns a structured JSON response: product name, category, estimated price, one-sentence reason, and a social proof string. The model is not free to suggest outside the target category set." />
        <StepCard num="5" title="Response to browser" body="The server returns the parsed JSON to the browser. The checkout page renders the nudge card using this data. If the API call fails for any reason, the nudge silently does not appear. The checkout flow is never blocked." />

        <InfoCard
          title="Why server-side matters for a production MVP"
          body="Exposing the API key in browser-side code would allow anyone to extract and abuse it. A server-side route means the key stays in environment variables on Vercel's infrastructure. This is the same architecture any production feature would use."
          accent={GREEN}
        />

        <Divider />

        {/* SECTION 5: Promo video */}
        <SectionLabel>05: The promo video</SectionLabel>
        <SectionHeading>How the promo was built</SectionHeading>
        <SectionSubtitle>
          The feature promo at /promo is a 45-second video. There is no actual video file. No screen recording. No stock footage. The entire thing is a Next.js page using CSS animations, timed state transitions, and requestAnimationFrame.
        </SectionSubtitle>

        <StepCard num="1" title="The creative decision" body="Most PM project promos are Loom screen recordings or slide decks exported to MP4. The decision here was to build the promo in code because that is harder and because it demonstrates that the product thinking extends to execution. Anyone can record their screen. Building a timed narrative in React is a product decision." />
        <StepCard num="2" title="How it works technically" body="A single elapsed-time counter (t) drives every visual element. CSS transforms, opacity values, and color transitions are all pure functions of t. There is no video codec, no ffmpeg, no export step. The browser renders it live at 60fps." />
        <StepCard num="3" title="What it shows" body="The promo walks through the problem (reorder loops), the insight (banners are ignored), and the solution (Smart Basket at checkout) in 45 seconds. Each transition is timed to a musical cue. The counter rolling up to Rs 13.7 crore is the same guesstimate number from the deck. Same source, same math." />
        <StepCard num="4" title="Why this is defensible" body="The evaluator sees a polished product demo without ever leaving the browser. No download required. No third-party video host. No broken embed. It works on first open, every time." />

        <InfoCard
          title="The promo is not a slide deck"
          body="It makes no claims that are not in the research. The Rs 13.7 crore figure, the 86% engagement stat, the 29-respondent survey. Every number that appears in the promo is traceable to the deck, the guesstimate model, or the survey data. Nothing was added for dramatic effect."
          accent={YELLOW}
        />

        <Divider />

        {/* SECTION 6: What was deliberately left out */}
        <SectionLabel>06: MVP scoping</SectionLabel>
        <SectionHeading>What was deliberately not built</SectionHeading>
        <SectionSubtitle>
          An MVP tests the riskiest assumption, not the smallest version of the full product. The riskiest assumption here is: will a user engage with a cross-category suggestion at the checkout moment? Everything that does not test that assumption was left out.
        </SectionSubtitle>

        {[
          { title: "No authentication", body: "A login flow tests engineering, not the nudge hypothesis. The prototype assumes a logged-in user to isolate the variable being tested." },
          { title: "No persistent cart", body: "Cart state resets on page reload. The hypothesis being tested is nudge engagement, not cart management. Persistence adds engineering complexity without changing what is learned." },
          { title: "No payment processing", body: "The order completion is a success screen, not a real transaction. Real payments would require PCI compliance, a payment gateway, and KYC. None of which test whether users engage with a cross-category nudge." },
          { title: "No real inventory", body: "Products are drawn from a catalog file, not a live Blinkit API. The suggestion quality test is: does the category recommendation feel relevant? Whether the specific item is in stock is a second-order question." },
          { title: "No A/B framework", body: "A/B infrastructure tests at scale. This prototype tests whether the concept is worth A/B testing. The rollout plan in the deck defines the A/B structure for the real feature." },
        ].map(item => (
          <div key={item.title} style={{ display: "flex", gap: 16, marginBottom: 18, padding: "16px 20px", background: BG, borderRadius: 10 }}>
            <div style={{ width: 24, height: 24, borderRadius: "50%", background: DARK, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <div>
              <p style={{ fontFamily: FF, fontWeight: 700, fontSize: 13.5, color: DARK, marginBottom: 4 }}>{item.title}</p>
              <p style={{ fontFamily: FF, fontSize: 13, color: GREY, lineHeight: 1.6, margin: 0 }}>{item.body}</p>
            </div>
          </div>
        ))}

        <Divider />

        {/* SECTION 7: All assets */}
        <SectionLabel>07: All assets</SectionLabel>
        <SectionHeading>Every link in one place</SectionHeading>
        <SectionSubtitle>
          All deliverables for this project. Each link is standalone and does not require login.
        </SectionSubtitle>

        <AssetLink href="/checkout" label="Smart Basket: Checkout Prototype" desc="The live AI-native MVP. Try it with different basket compositions." />
        <AssetLink href="/promo" label="Feature Promo Video" desc="45-second product demo built entirely in code, no video file." />
        <AssetLink href="/rice" label="RICE Scoring" desc="Three solutions evaluated against the same framework. One was built." />
        <AssetLink href="/guesstimate" label="Guesstimate Model" desc="Incremental GMV estimate with color-coded source attribution." />
        <AssetLink href="https://d2-blinkit.vercel.app/" label="AI Discovery Engine (D2)" desc="1,718 reviews classified by Claude. Try the live pipeline with your own reviews." />
        <AssetLink href="https://docs.google.com/presentation/d/1LXNtqHffDpM4bD-PjY4YbDe6pNjM3vlYoKQ1kV4SQ5Q/htmlpresent" label="10-Slide Deck" desc="Full project deck: problem framing, research, solution, metrics, rollout." />

        {/* Footer */}
        <div style={{ marginTop: 56, paddingTop: 24, borderTop: `1.5px solid ${BORDER}`, display: "flex", alignItems: "center", gap: 14 }}>
          <BlinkitWordmark height={20} />
          <span style={{ fontFamily: FF, fontSize: 12, color: GREY }}>Smart Basket · NextLeap PM Fellowship 2026</span>
        </div>

      </div>
    </>
  );
}
