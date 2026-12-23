import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  align?: "left" | "center";
};

export function SectionHeading({ eyebrow, title, intro, id, align = "left" }: Props) {
  const centered = align === "center";
  return (
    <Reveal className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="display mt-6 text-[2.5rem] text-balance sm:text-5xl lg:text-[3.5rem]">
        {title}
      </h2>
      {intro ? (
        <p className={`mt-6 max-w-2xl text-base leading-relaxed text-navy-600 sm:text-lg ${centered ? "mx-auto" : ""}`}>
          {intro}
        </p>
      ) : null}
    </Reveal>
  );
}
