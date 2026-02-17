"use client";

import { useState } from "react";

export default function ROICalculator() {
  const [employees, setEmployees] = useState(150);
  const [avgSalary, setAvgSalary] = useState(85000);
  const [hoursSaved, setHoursSaved] = useState(6);

  const hourlyRate = avgSalary / 2080;
  const weeklySavings = hourlyRate * hoursSaved * employees;
  const annualSavings = weeklySavings * 52;
  const platformCost = employees * 15 * 12; // $15/user/month
  const netSavings = annualSavings - platformCost;
  const roiPercent = ((netSavings / platformCost) * 100).toFixed(0);

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(value);

  return (
    <section className="bg-dark py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-accent">
              ROI Calculator
            </span>
          </div>
          <h2 className="mb-4 font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-white sm:text-4xl">
            See your return before you invest
          </h2>
          <p className="text-lg text-slate-400">
            Adjust the sliders to estimate how much TrustScale can save your
            organization annually.
          </p>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          {/* Sliders Panel */}
          <div className="space-y-8 rounded-2xl border border-white/10 bg-dark-secondary p-8">
            {/* Employees Slider */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-300">
                  Number of Employees
                </label>
                <span className="rounded-lg bg-accent/10 px-3 py-1 font-[family-name:var(--font-display)] text-sm font-bold text-accent">
                  {employees.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min={10}
                max={5000}
                step={10}
                value={employees}
                onChange={(e) => setEmployees(Number(e.target.value))}
                className="w-full"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500">
                <span>10</span>
                <span>5,000</span>
              </div>
            </div>

            {/* Average Salary Slider */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-300">
                  Average Annual Salary
                </label>
                <span className="rounded-lg bg-accent/10 px-3 py-1 font-[family-name:var(--font-display)] text-sm font-bold text-accent">
                  {formatCurrency(avgSalary)}
                </span>
              </div>
              <input
                type="range"
                min={30000}
                max={200000}
                step={5000}
                value={avgSalary}
                onChange={(e) => setAvgSalary(Number(e.target.value))}
                className="w-full"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500">
                <span>$30K</span>
                <span>$200K</span>
              </div>
            </div>

            {/* Hours Saved Slider */}
            <div>
              <div className="mb-3 flex items-center justify-between">
                <label className="text-sm font-medium text-slate-300">
                  Hours Saved Per Employee/Week
                </label>
                <span className="rounded-lg bg-accent/10 px-3 py-1 font-[family-name:var(--font-display)] text-sm font-bold text-accent">
                  {hoursSaved}h
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={20}
                step={1}
                value={hoursSaved}
                onChange={(e) => setHoursSaved(Number(e.target.value))}
                className="w-full"
              />
              <div className="mt-1 flex justify-between text-xs text-slate-500">
                <span>1h</span>
                <span>20h</span>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="flex flex-col justify-center rounded-2xl border border-accent/20 bg-gradient-to-br from-accent/10 to-transparent p-8">
            <div className="space-y-6">
              {/* Annual Savings */}
              <div>
                <p className="mb-1 text-sm font-medium text-slate-400">
                  Estimated Annual Savings
                </p>
                <p className="font-[family-name:var(--font-display)] text-4xl font-bold text-white sm:text-5xl">
                  {formatCurrency(annualSavings)}
                </p>
              </div>

              {/* Breakdown */}
              <div className="space-y-3 border-t border-white/10 pt-6">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Platform Cost</span>
                  <span className="font-medium text-slate-300">
                    {formatCurrency(platformCost)}/yr
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">Net Savings</span>
                  <span className="font-semibold text-amber-400">
                    {formatCurrency(netSavings)}/yr
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">
                    Return on Investment
                  </span>
                  <span className="rounded-lg bg-amber-500/20 px-3 py-1 font-[family-name:var(--font-display)] text-lg font-bold text-amber-400">
                    {roiPercent}% ROI
                  </span>
                </div>
              </div>

              {/* CTA */}
              <div className="pt-4">
                <a
                  href="#contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-semibold text-neutral-950 transition-all hover:bg-accent-hover"
                >
                  Get a Custom ROI Report
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
