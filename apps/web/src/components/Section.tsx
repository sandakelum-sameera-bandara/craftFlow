
import type { ReactNode } from "react";

type SectionProps = {
  title: string;
  children: ReactNode;
};

function Section({ title, children }: SectionProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">
          {title}
        </h2>

        <div className="mt-2 h-1 w-16 rounded-full bg-blue-600" />
      </div>

      {children}
    </section>
  );
}

export default Section;
