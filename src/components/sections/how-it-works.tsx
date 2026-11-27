export interface StepItem {
  readonly title: string;
  readonly description: string;
}

export interface ProcessStepsProps {
  heading: string;
  intro: string;
  steps: readonly StepItem[];
  background?: 'white' | 'ink';
}

export function ProcessSteps({
  heading,
  intro,
  steps,
  background = 'ink',
}: ProcessStepsProps) {
  const isFive = steps.length === 5;
  const gridColsClass = isFive ? 'lg:grid-cols-5' : 'lg:grid-cols-4';
  const lineInsetClass = isFive ? 'left-[10%] right-[10%]' : 'left-[12.5%] right-[12.5%]';
  const sectionBgClass = background === 'ink' ? 'bg-ink-50' : 'bg-white';

  return (
    <section className={`${sectionBgClass} py-16 lg:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-[65ch]">
          <h2 className="text-3xl font-bold text-navy-900">{heading}</h2>
          <p className="mt-3 text-lg text-ink-600">{intro}</p>
        </div>

        <div className="relative mt-12">
          <div
            aria-hidden="true"
            data-connecting-line="true"
            className={`pointer-events-none absolute top-6 hidden h-0.5 bg-teal-200 lg:block ${lineInsetClass}`}
          />

          <ol className={`grid gap-8 ${gridColsClass} lg:gap-6`}>
            {steps.map((step, index) => {
              const isLast = index === steps.length - 1;
              return (
                <li
                  key={step.title}
                  className="relative flex flex-row items-start gap-4 lg:flex-col lg:items-center lg:text-center"
                >
                  {!isLast ? (
                    <span
                      aria-hidden="true"
                      className="absolute top-12 -bottom-8 left-6 w-0.5 bg-teal-200 lg:hidden"
                    />
                  ) : null}

                  <span
                    aria-hidden="true"
                    className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-navy-900 text-base font-bold text-white ring-4 ring-white"
                  >
                    {index + 1}
                  </span>

                  <div className="min-w-0 pt-1 lg:pt-0">
                    <h3 className="text-xl font-semibold text-ink-900">{step.title}</h3>
                    <p className="mt-2 max-w-[28ch] text-base text-ink-700 lg:mx-auto">
                      {step.description}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
