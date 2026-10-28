import React from 'react';
import { Gauge } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { performance } from '../../content';

export const Performance: React.FC = () => {
  return (
    <section id="performance" className="py-16 sm:py-24 bg-white">
      <Container>
        <SectionHeading
          eyebrow={performance.heading.eyebrow}
          title={performance.heading.title}
          description={performance.heading.description}
        />

        {/* Desktop Table (>= 640px) */}
        <div className="hidden sm:block border border-line rounded-[12px] overflow-hidden shadow-card mb-6">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FAFBFD] border-b border-line text-xs font-heading font-extrabold text-ink">
                <th className="py-4 px-6 w-1/3">{performance.columns[0]}</th>
                <th className="py-4 px-6 w-1/3">{performance.columns[1]}</th>
                <th className="py-4 px-6 w-1/3 bg-soft text-brand">
                  {performance.columns[2]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-[13px]">
              {performance.comparisonRows.map(([measure, manual, software]) => (
                <tr key={measure} className="hover:bg-soft/40 transition-colors">
                  <th scope="row" className="py-4 px-6 font-bold text-ink text-left">
                    {measure}
                  </th>
                  <td className="py-4 px-6 text-muted">{manual}</td>
                  <td className="py-4 px-6 bg-soft/60 font-semibold text-brand">
                    {software}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Stacked Cards (< 640px) */}
        <div className="sm:hidden flex flex-col gap-3 mb-6">
          {performance.comparisonRows.map(([measure, manual, software]) => (
            <Card key={measure} className="p-4">
              <h4 className="font-heading text-sm font-bold text-ink mb-3 pb-2 border-b border-line">
                {measure}
              </h4>
              <div className="space-y-2 text-xs">
                <div>
                  <span className="text-muted block text-[11px] font-semibold uppercase tracking-wider mb-0.5">
                    {performance.columns[1]}
                  </span>
                  <span className="text-ink font-medium">{manual}</span>
                </div>
                <div className="p-2.5 rounded-[8px] bg-soft border border-line/60">
                  <span className="text-brand block text-[11px] font-bold uppercase tracking-wider mb-0.5">
                    {performance.columns[2]}
                  </span>
                  <span className="text-brand font-bold">{software}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Tested Results Note */}
        <div className="p-5 sm:p-6 bg-soft border border-line rounded-[12px] flex items-start gap-4">
          <Gauge size={22} className="text-brand flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs sm:text-[13px] text-muted leading-relaxed m-0">
            <strong className="text-ink font-bold">Based on tested operating results. </strong>
            {performance.note.replace('Based on tested operating results. ', '')}
          </p>
        </div>
      </Container>
    </section>
  );
};
