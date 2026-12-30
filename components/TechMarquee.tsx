import { MARQUEE_ITEMS } from "@/data/portfolio";

export default function TechMarquee() {
  return (
    <div className="marquee-band" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div className="marquee-group" key={dup}>
            {MARQUEE_ITEMS.map((item) => (
              <span className="marquee-item" key={`${dup}-${item}`}>
                {item}
                <span className="marquee-diamond" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
