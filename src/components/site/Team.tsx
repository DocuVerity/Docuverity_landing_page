import React from 'react';
import { Mail } from 'lucide-react';
import { Container } from '../layout/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Card } from '../ui/Card';
import { team } from '../../content';

export const Team: React.FC = () => {
  return (
    <section id="team" className="py-16 sm:py-24 border-b border-white/60 relative">
      <Container>
        <SectionHeading
          eyebrow={team.heading.eyebrow}
          title={team.heading.title}
          description={team.heading.description}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {team.members.map((member, idx) => (
            <Card
              key={member.email}
              hoverable
              foldedCorner
              className={`reveal p-6 sm:p-7 flex flex-col justify-between group stagger-${idx + 1} ${
                idx < 2 ? 'reveal-left' : 'reveal-right'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-5">
                  <div
                    className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-[#0B2A50] to-[#092342] border border-white/70 text-white font-heading font-extrabold text-sm grid place-items-center shadow-[0_6px_18px_rgba(9,35,66,0.22),inset_0_1px_0_rgba(255,255,255,0.28)] group-hover:from-[#1260F5] group-hover:to-[#0757E8] group-hover:scale-105 transition-all duration-300 flex-shrink-0"
                    aria-hidden="true"
                  >
                    {member.initials}
                  </div>

                  {member.department && (
                    <span className="px-3 py-1 rounded-full text-[11px] font-bold bg-white/85 text-royal-600 border border-white shadow-xs">
                      {member.department}
                    </span>
                  )}
                </div>

                <h3 className="font-heading text-base sm:text-[17px] font-extrabold text-ink leading-snug mb-1 group-hover:text-royal-600 transition-colors">
                  {member.name}
                </h3>

                <p className="text-xs font-bold text-royal-600">
                  {member.role}
                </p>
              </div>

              <div className="pt-4 mt-5 border-t border-white/80">
                <a
                  href={`mailto:${member.email}?subject=DocuVerity%20Enquiry`}
                  className="inline-flex items-center gap-2 text-xs font-medium text-muted hover:text-royal-600 transition-colors break-all"
                >
                  <Mail size={14} className="text-royal-500 flex-shrink-0" />
                  <span>{member.email}</span>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </Container>
    </section>
  );
};
