import { getContent } from "@/i18n/server";

export async function MaterialsMarquee() {
  const { c } = await getContent();
  const materials = c.home.marquee.items;
  // The list is rendered twice so the -50% translate loops seamlessly.
  const items = [...materials, ...materials];
  return (
    <div className="overflow-hidden border-b border-line bg-white" aria-label={c.home.marquee.label}>
      <ul className="flex h-16 w-max animate-marquee items-center">
        {items.map((m, i) => (
          <li
            key={i}
            aria-hidden={i >= materials.length}
            className="flex items-center gap-[42px] pr-[42px] text-[15px] font-semibold tracking-[3px] whitespace-nowrap text-muted uppercase"
          >
            {m}
            <span aria-hidden className="size-2 rotate-45 bg-sage" />
          </li>
        ))}
      </ul>
    </div>
  );
}
