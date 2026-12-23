import Image from "next/image";
const logos = [
  { name: "Harvard CS50", file: "harvard.svg", label: "Harvard CS50" },
  { name: "Atlassian Forge", file: "atlassian.svg", label: "Atlassian Forge" },
  { name: "AWS Student Builders", file: "amazonwebservices.svg", label: "Student Builders" },
  { name: "Google Skills", file: "google-skills.png", label: "" },
  { name: "Microsoft Learn", file: "microsoft-symbol.svg", label: "Microsoft Learn" },
];

export function ClientMarquee() {
  return (
    <div className="client-marquee">
      <p>LEARNING, BUILDING & CONTRIBUTING WITH</p>
      <div className="logo-mask">
        <div className="marquee-track">
          {[0, 1].map((group) => (
            <div
              className="marquee-group"
              key={group}
              aria-hidden={group === 1}
            >
              {logos.map(({ name, file, label }) => (
                <span className="marquee-brand" key={name}>
                  <Image
                    src={`/images/communities/${file}`}
                    alt={label === name ? "" : label ? "AWS" : name}
                    width={file === "google-skills.png" ? 128 : 32}
                    height={file === "google-skills.png" ? 24 : 32}
                  />
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
