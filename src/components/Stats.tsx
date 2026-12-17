import { Reveal } from "./Reveal";

const stats = [
  {
    value: "5",
    label: "moteurs de jeu",
    text: "Vanilla, Fabric, Quilt, Forge et NeoForge",
  },
  {
    value: "SHA-1",
    label: "sur chaque fichier",
    text: "Client, bibliothèques, Java, mods et installateurs",
  },
  {
    value: "0",
    label: "compte, 0 télémétrie",
    text: "Tes versions, tes mondes et tes réglages restent sur ton PC",
  },
  {
    value: "100 %",
    label: "en français",
    text: "Interface, installeur et messages d'erreur clairs",
  },
];

export function Stats() {
  return (
    <section className="border-y border-line bg-bg-elevated/50">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:px-8 lg:grid-cols-4 lg:py-12">
        {stats.map((stat, index) => (
          <Reveal key={stat.label} delay={index * 60}>
            <div className="flex flex-col">
              <p className="font-display text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-text">
                {stat.label}
              </p>
              <p className="mt-1 text-[12px] leading-relaxed text-subtle">
                {stat.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
