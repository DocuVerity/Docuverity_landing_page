import React from 'react';
import { Gauge, CheckCircle2 } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { performance } from '../../content';

export const Performance: React.FC = () => {
  return (
    <section id="performance" className="py-16 sm:py-24 bg-navy-950 text-white relative overflow-hidden">
      {/* Background glow and dot grid */}
      <div
        className="absolute top-1/4 right-1/4 w-[500px] h-[500px] bg-royal-500/15 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />
      <div className="absolute inset-0 dot-grid opacity-25 pointer-events-none" aria-hidden="true" />

      <Container className="relative z-10">
        <SectionHeading
          eyebrow={performance.heading.eyebrow}
          title={performance.heading.title}
          description={performance.heading.description}
          dark
        />

        {/* Desktop Table (>= 640px) */}
        <div className="hidden sm:block rounded-[16px] border border-white/10 bg-white/[0.03] backdrop-blur-md overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.4)] mb-8">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 text-xs font-heading font-extrabold text-blue-200/90 bg-white/[0.04]">
                <th className="py-4.5 px-6 w-1/3">{performance.columns[0]}</th>
                <th className="py-4.5 px-6 w-1/3 text-blue-200/70">{performance.columns[1]}</th>
                <th className="py-4.5 px-6 w-1/3 bg-royal-500/20 text-white border-l border-r border-royal-400/50 font-bold relative animate-column-glow">
                  <div className="flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-beacon absolute inline-flex h-full w-full rounded-full bg-royal-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-royal-400"></span>
                    </span>
                    <span>{performance.columns[2]}</span>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-[13px]">
              {performance.comparisonRows.map(([measure, manual, software], idx) => (
                <tr
                  key={measure}
                  className={`hover:bg-white/[0.05] transition-colors ${
                    idx % 2 === 0 ? 'bg-transparent' : 'bg-white/[0.015]'
                  }`}
                >
                  <th scope="row" className="py-4 px-6 font-bold text-white text-left font-heading">
                    {measure}
                  </th>
                  <td className="py-4 px-6 text-blue-200/60">{manual}</td>
                  <td className="py-4 px-6 bg-royal-500/10 font-bold text-royal-300 border-l border-r border-royal-400/30">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 size={15} className="text-royal-400 flex-shrink-0" />
                      <span>{software}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (< 640px) */}
        <div className="sm:hidden flex flex-col gap-4 mb-8">
          {performance.comparisonRows.map(([measure, manual, software]) => (
            <div
              key={measure}
              className="p-5 rounded-[14px] bg-white/[0.04] border border-white/10 backdrop-blur-sm"
            >
              <h4 className="font-heading text-sm font-bold text-white mb-3 pb-2.5 border-b border-white/10">
                {measure}
              </h4>
              <div className="space-y-2.5 text-xs">
                <div>
                  <span className="text-blue-300/50 block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                    {performance.columns[1]}
                  </span>
                  <span className="text-blue-100/70 font-medium">{manual}</span>
                </div>
                <div className="p-3 rounded-[10px] bg-royal-500/15 border border-royal-400/30">
                  <span className="text-royal-300 block text-[11px] font-bold uppercase tracking-wider mb-0.5">
                    {performance.columns[2]}
                  </span>
                  <span className="text-white font-bold">{software}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Tested Results Note */}
        <div className="p-5 sm:p-6 bg-white/[0.04] border border-white/10 rounded-[14px] flex items-start gap-4 backdrop-blur-sm">
          <div className="w-10 h-10 rounded-full bg-royal-500/20 text-royal-300 grid place-items-center flex-shrink-0 border border-royal-400/30 mt-0.5">
            <Gauge size={20} aria-hidden="true" />
          </div>
          <p className="text-xs sm:text-[13px] text-blue-100/75 leading-relaxed m-0">
            <strong className="text-white font-bold">Based on tested operating results. </strong>
            {performance.note.replace('Based on tested operating results. ', '')}
          </p>
        </div>
      </Container>
    </section>
  );
};
