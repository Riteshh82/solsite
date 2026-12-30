export default function Faq() {
  return (
    <section id="faq" style={{paddingTop: "8px"}}>
      <div className="wrap">
        <div className="center">
          <span className="eyebrow">Questions</span>
          <h2>Before you ask…</h2>
        </div>

        <div className="faq">
          <details><summary>Who actually builds my website?</summary>            <p>Ritesh, the founder — the same person you message on Instagram. For specialised work (like native mobile apps or advanced AI), trusted partners may help, and we'll tell you before involving anyone.</p></details>
          <details><summary>How long does a website take?</summary>            <p>A starter site typically launches in about a week once your content (logo, photos, service details) is ready. Bigger projects get a clear timeline in the written quote before we begin.</p></details>
          <details><summary>What does it cost, exactly?</summary>            <p>It depends on pages and features, so we give a fixed written quote after a short chat — before any work or payment. Starting prices will be published here soon; until then, DM “SITE” and we'll reply with options for your budget.</p></details>
          <details><summary>Do I own my website and domain?</summary>            <p>Yes, 100%. The domain and hosting are registered in your name, and the content and design files are yours. If you ever move on, everything goes with you — no lock-in.</p></details>
          <details><summary>How many revisions do I get?</summary>            <p>Two revision rounds are included as standard — one at design stage, one before launch. If you want more changes after that, they're quoted transparently before we do them.</p></details>
          <details><summary>Will it load fast on slow internet?</summary>            <p>Yes — that's the whole point of solsite. Pages are built lightweight: no heavy videos, no bloated templates, optimised images. They open smoothly even on weak 3G/4G connections.</p></details>
          <details><summary>I don't have content or photos. Can you help?</summary>            <p>Absolutely. Send whatever you have — even a brochure or Instagram posts — and we'll shape it into website content. We can also guide you on simple phone photos that look great on the site.</p></details>
          <details><summary>What support do I get after launch?</summary>            <p>Every project includes a handover with access details and basic guidance. Care plans add hosting, SSL, backups, security checks and monthly updates, with support replies within one business day.</p></details>
          <details><summary>What if I want to cancel or pause?</summary>            <p>Care plans can be cancelled anytime. For projects, the written quote states the milestone and cancellation terms clearly before you pay anything — no fine print surprises.</p></details>
          <details><summary>How do enquiries reach me?</summary>            <p>Through whichever channel you prefer: WhatsApp, email, or a simple form. Most small businesses choose WhatsApp so they can reply to customers instantly.</p></details>
        </div>

        <div className="faq" style={{marginTop: "36px"}}>
          <details><summary>Privacy policy               <span className="placeholder-tag" style={{margin: "0 0 0 8px"}}>Draft — to be finalised</span></summary>            <p>solsite only collects the details you share when you contact us (such as your name, business details and message) and uses them solely to reply and deliver your project. We don't sell your data. A full privacy policy will be published here before online payments or enquiry forms go live.</p></details>
          <details><summary>Terms of service               <span className="placeholder-tag" style={{margin: "0 0 0 8px"}}>Draft — to be finalised</span></summary>            <p>Every project runs on a written quote covering scope, timeline, payment milestones, revisions and cancellation. Domain, hosting and content remain your property. Full terms will be published here shortly; until then, your written quote is the agreement.</p></details>
        </div>

      </div>

    </section>
  );
}
