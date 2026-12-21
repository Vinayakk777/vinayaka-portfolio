const marqueeItems = [
  "Applied AI",
  "Full Stack",
  "LLM Systems",
  "RAG Workflows",
  "ML Classification",
  "Product Engineering",
];

export function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">
        {[0, 1].map((group) => (
          <div className="marquee__group" key={group}>
            {marqueeItems.map((item) => (
              <span className="marquee__item" key={`${group}-${item}`}>
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
