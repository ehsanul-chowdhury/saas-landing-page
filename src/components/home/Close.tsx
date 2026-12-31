import { site } from "@/config/site";
import { Cta } from "@/components/ui/Cta";
import { StageFrame } from "@/components/ui/StageFrame";

export function Close() {
  return (
    <section className="close">
      <StageFrame>
        <div className="close-plate">
          <h2>Send them a link this time.</h2>
          <Cta href={site.signupUrl} inverted>
            {site.cta}
          </Cta>
        </div>
      </StageFrame>
    </section>
  );
}
