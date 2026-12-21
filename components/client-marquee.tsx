import Image from "next/image";
import { clientLogos } from "@/lib/data";
const files = [
  "cQ8l4pGcuvNB0qYzLs6wULp62Bw.png",
  "TtIAcMiuWByaqbtbPir4GdWRvyA.png",
  "tX4LYcyp2h9xrfd5byAmJQluhk.png",
  "kE0qxww2i4n5ytO4KLR6N5BWgUo.png",
  "9umOG0l9fS8BdjCBhz0tha7STrY.png",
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
              {clientLogos.map((name, index) => (
                <Image
                  key={name}
                  src={`/folira/${files[index]}`}
                  alt={name}
                  width={140}
                  height={32}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
