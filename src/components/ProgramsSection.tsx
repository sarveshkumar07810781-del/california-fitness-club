import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROGRAMS, type FitnessGoalOption, type ProgramItem } from '../data/clubData';

interface ProgramsSectionProps {
  onSelectGoal: (goal: FitnessGoalOption) => void;
}

function ProgramCard({
  program,
  onSelectGoal,
}: {
  program: ProgramItem;
  onSelectGoal: (goal: FitnessGoalOption) => void;
}) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group relative min-h-[320px] sm:min-h-[340px] rounded-xl overflow-hidden border border-slate-700/70 bg-[#1F2937] flex flex-col justify-end transition-all duration-200 hover:-translate-y-1 hover:border-[#38BDF8]/55 hover:shadow-xl hover:shadow-black/35">
      {/* Background image with measured contrast scrim */}
      <div className="absolute inset-0 z-0 overflow-hidden bg-[#172030]">
        {!imgFailed && (
          <img
            src={program.imageUrl}
            alt={program.imageAlt}
            loading="lazy"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover object-center opacity-55 transition-transform duration-500 ease-out group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-[#111827]/85 to-[#111827]/45" />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 sm:p-8 flex flex-col h-full justify-between">
        <div className="flex items-center justify-between gap-4">
          <span className="font-display font-bold text-2xl sm:text-3xl text-[#38BDF8]/90 tabular-nums tracking-tight">
            {program.index}
          </span>
          <span className="text-xs font-medium text-slate-300 text-right">
            {program.duration}
          </span>
        </div>

        <div className="mt-12">
          <h3 className="font-display font-bold text-xl sm:text-2xl text-white leading-snug">
            {program.title}
          </h3>
          <p className="mt-3 text-sm sm:text-[15px] text-slate-300 leading-relaxed max-w-lg">
            {program.description}
          </p>

          <button
            type="button"
            onClick={() => onSelectGoal(program.goalValue)}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#38BDF8] hover:text-[#7DD3FC] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] rounded-sm cursor-pointer"
          >
            {program.focusLabel}
            <ArrowUpRight
              className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  );
}

export function ProgramsSection({ onSelectGoal }: ProgramsSectionProps) {
  return (
    <section
      id="programs"
      className="py-20 sm:py-28 bg-[#0D1320] border-y border-slate-800/80 reveal-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-[#38BDF8] mb-3">
              Workout Programs
            </p>
            <h2
              className="font-display font-bold text-white tracking-tight text-[clamp(1.75rem,3vw,2.5rem)] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Structured Training Paths for Every Goal
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#94A3B8] max-w-md leading-relaxed">
            Choose your focus and visit us for a complimentary 1-day trial
            session to experience the floor, pool, and coaching firsthand.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROGRAMS.map((program) => (
            <ProgramCard
              key={program.id}
              program={program}
              onSelectGoal={onSelectGoal}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
