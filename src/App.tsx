import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { ProgramsSection } from './components/ProgramsSection';
import { TrialFormSection } from './components/TrialFormSection';
import { LocationFooter } from './components/LocationFooter';
import type { FitnessGoalOption } from './data/clubData';

export default function App() {
  const [selectedGoal, setSelectedGoal] =
    useState<FitnessGoalOption>('Weight Loss');

  // Seamless scroll-reveal animations using IntersectionObserver
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('.reveal-section');
    if (elements.length === 0) return;

    if (
      typeof window === 'undefined' ||
      !('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleSelectProgramGoal = (goal: FitnessGoalOption) => {
    setSelectedGoal(goal);
    const target = document.getElementById('free-trial');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#111827] text-slate-100 flex flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <FacilitiesSection />
        <ProgramsSection onSelectGoal={handleSelectProgramGoal} />
        <TrialFormSection
          selectedGoal={selectedGoal}
          onGoalChange={setSelectedGoal}
        />
      </main>
      <LocationFooter />
    </div>
  );
}
