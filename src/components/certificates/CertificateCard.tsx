import React from 'react';
import { Download, Eye } from 'lucide-react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StatusBadge } from '../ui/StatusBadge';

export interface CertificateData {
  id: string;
  name: string;
  role: string;
  type: string;
  start_date?: string;
  end_date?: string;
  issued_at: string;
  revoked: boolean;
  issuer_name?: string;
  issuer_title?: string;
}

export interface CertificateCardProps {
  certificate: CertificateData;
  onView: (cert: CertificateData) => void;
  onDownload: (cert: CertificateData) => void;
  downloading?: boolean;
}

export const CertificateCard: React.FC<CertificateCardProps> = ({
  certificate,
  onView,
  onDownload,
  downloading = false,
}) => {
  const formattedDate = new Date(certificate.issued_at).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <Card hoverable className="p-6 flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <StatusBadge status={certificate.revoked ? 'revoked' : 'valid'} />
          <span className="font-mono text-[11px] font-bold text-muted bg-soft px-2 py-0.5 rounded border border-line">
            {certificate.id}
          </span>
        </div>

        <h3 className="font-heading text-lg font-extrabold text-ink leading-snug mb-1">
          Certificate of {certificate.type}
        </h3>
        <p className="text-sm font-semibold text-brand-mid mb-2">
          {certificate.role}
        </p>
        <p className="text-xs text-muted">
          Issued {formattedDate}
        </p>
      </div>

      <div className="flex items-center gap-2.5 pt-5 mt-4 border-t border-line/60">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => onView(certificate)}
          className="flex-1"
        >
          <Eye size={15} /> View
        </Button>

        {!certificate.revoked && (
          <Button
            variant="primary"
            size="sm"
            onClick={() => onDownload(certificate)}
            disabled={downloading}
            className="flex-1"
          >
            <Download size={15} /> {downloading ? 'Downloading...' : 'Download PDF'}
          </Button>
        )}
      </div>
    </Card>
  );
};
