import Image from "next/image";

type Partner = { name: string; logoUrl: string };

// top row: government
const TOP = /^Ministry/;

// partner logo grid
export function PartnerLogos({ partners }: { partners: Partner[] }) {
  const ministries = partners.filter((p) => TOP.test(p.name));
  const others = partners.filter((p) => !TOP.test(p.name));

  return (
    <div className="flex flex-col items-center gap-10 md:gap-14">
      {[ministries, others].map((group, i) =>
        group.length ? (
          <ul key={i} className="flex flex-wrap items-center justify-center gap-x-12 gap-y-8 md:gap-x-20">
            {group.map((partner) => (
              <li key={partner.name}>
                <Image
                  src={partner.logoUrl}
                  alt={partner.name}
                  width={240}
                  height={240}
                  className="h-14 w-auto max-w-44 object-contain md:h-20 md:max-w-56"
                />
              </li>
            ))}
          </ul>
        ) : null,
      )}
    </div>
  );
}
