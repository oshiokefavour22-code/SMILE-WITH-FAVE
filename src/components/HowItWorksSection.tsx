import { HOW_IT_WORKS_STEPS } from '../data/services';

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="border-b border-[#141413]/10 bg-[#FAF8F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-sm font-medium text-[#525049]">Simple Booking Process</p>
          <h2 className="font-display mt-2 text-[clamp(2rem,3.8vw,3rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#141413]">
            From note to call in three steps
          </h2>
        </div>

        <ol className="mt-12 grid gap-10 border-t border-[#141413]/12 pt-10 md:grid-cols-3 md:gap-12">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <li key={step.number} className="flex flex-col">
              <span className="tabular-nums font-display text-3xl font-bold text-[#E62E08]">
                {step.number}.
              </span>
              <h3 className="mt-3 text-lg font-bold tracking-tight text-[#141413]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-[#525049]">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
