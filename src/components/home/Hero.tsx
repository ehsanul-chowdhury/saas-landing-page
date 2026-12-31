import { site } from "@/config/site";
import { Cta } from "@/components/ui/Cta";
import { EmailForm } from "@/components/forms/EmailForm";

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <h1>{site.headline}</h1>
        <p className="hero-sub">
          Send your pitch as a live link. Clients pick options, watch the price update and sign on
          the page. <strong>Claude or Cursor can draft it with you.</strong>
        </p>
        <div className="hero-actions">
          <Cta href={site.signupUrl}>{site.cta}</Cta>
          <Cta href={site.demoUrl} quiet>
            See live demo
          </Cta>
        </div>
        <div className="hero-mobile">
          <p>Building one wants a big screen. Leave your email and pick it up on your laptop.</p>
          <EmailForm
            stacked
            button="Send me the link"
            done="Thanks. Check your inbox when you're back at your desk."
          />
          <Cta href={site.demoUrl} quiet className="hero-demo">
            See live demo
          </Cta>
        </div>
        <p className="hero-note">Free to build. From €19 when you publish. No subscription.</p>
      </div>
    </section>
  );
}
