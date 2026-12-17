import type { ReactNode } from "react";

export default function PageHero({
  label,
  title,
  desc,
  children,
}: {
  label: string;
  title: ReactNode;
  desc: string;
  children?: ReactNode;
}) {
  return (
    <section className="page-hero">
      <div className="section-label">{label}</div>
      <h1>{title}</h1>
      <p className="page-desc">{desc}</p>
      {children ? <div className="actions">{children}</div> : null}
    </section>
  );
}
