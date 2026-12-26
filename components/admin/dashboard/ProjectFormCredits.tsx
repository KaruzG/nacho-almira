"use client";

import { FiPlus, FiX } from "react-icons/fi";

interface ProjectFormCreditsProps {
  credits: { role: string; name: string }[];
  setCredits: (credits: { role: string; name: string }[]) => void;
}

const inputStyles = {
  label: "block text-xs font-bold tracking-[0.15em] uppercase text-secondary-dark mb-2",
  input: "w-full bg-transparent border-b border-secondary-dark/30 focus:border-accent py-3 text-secondary text-sm outline-none transition-colors duration-200 placeholder:text-secondary-dark/40",
};

export default function ProjectFormCredits({ credits, setCredits }: ProjectFormCreditsProps) {
  const addCredit = () => {
    setCredits([...credits, { role: "", name: "" }]);
  };

  const updateCredit = (index: number, field: "role" | "name", value: string) => {
    const updated = credits.map((credit, i) =>
      i === index ? { ...credit, [field]: value } : credit
    );
    setCredits(updated);
  };

  const removeCredit = (index: number) => {
    setCredits(credits.filter((_, i) => i !== index));
  };

  return (
    <div role="group" aria-labelledby="project-credits-label">
      <div className="flex items-center justify-between gap-4 mb-3">
        <span id="project-credits-label" className="text-xs font-bold tracking-[0.15em] uppercase text-secondary-dark">Project Credits</span>
        <button
          type="button"
          onClick={addCredit}
          aria-label="Add credit"
          className="tap-target flex items-center gap-1.5 p-1 text-accent text-xs font-bold tracking-wider uppercase cursor-pointer hover:text-accent/80 transition-colors"
        >
          <FiPlus size={14} aria-hidden />
          Add
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {credits.map((credit, index) => (
          <div key={index} className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
            <label htmlFor={`credit-role-${index}`} className="sr-only">Role</label>
            <input
              id={`credit-role-${index}`}
              type="text"
              value={credit.role}
              onChange={(e) => updateCredit(index, "role", e.target.value)}
              placeholder="Role (e.g. Director)"
              className={`${inputStyles.input} flex-1`}
            />
            <span className="hidden sm:inline text-secondary-dark text-xs" aria-hidden>—</span>
            <label htmlFor={`credit-name-${index}`} className="sr-only">Name</label>
            <input
              id={`credit-name-${index}`}
              type="text"
              value={credit.name}
              onChange={(e) => updateCredit(index, "name", e.target.value)}
              placeholder="Name"
              className={`${inputStyles.input} flex-1`}
            />
            <button
              type="button"
              onClick={() => removeCredit(index)}
              aria-label={`Remove credit ${index + 1}`}
              className="tap-target self-end sm:self-auto p-1 text-secondary-dark hover:text-red-400 transition-colors cursor-pointer"
            >
              <FiX size={16} aria-hidden />
            </button>
          </div>
        ))}

        {credits.length === 0 && (
          <p className="text-secondary-dark/50 text-xs italic">
            No credits added yet
          </p>
        )}
      </div>
    </div>
  );
}
