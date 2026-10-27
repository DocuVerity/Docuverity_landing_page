'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { RefreshCw } from 'lucide-react';

interface AdminRevokeActionProps {
  certificateId: string;
  initialRevoked: boolean;
}

export default function AdminRevokeAction({
  certificateId,
  initialRevoked,
}: AdminRevokeActionProps) {
  const router = useRouter();
  const [revoked, setRevoked] = useState(initialRevoked);
  const [loading, setLoading] = useState(false);

  const handleToggle = async () => {
    const action = revoked ? 'un-revoke' : 'revoke';
    const message = revoked
      ? `Re-activate certificate ${certificateId}? It will become publicly valid.`
      : `Are you sure you want to REVOKE certificate ${certificateId}? The public verify page will display a revocation notice and downloading will be disabled.`;

    if (!confirm(message)) return;

    setLoading(true);
    try {
      const res = await fetch(`/api/admin/certificates/${certificateId}/revoke`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ revoked: !revoked }),
      });

      if (!res.ok) {
        throw new Error('Failed to update status');
      }

      const data = await res.json();
      setRevoked(data.certificate.revoked);
      router.refresh();
    } catch (err: unknown) {
      alert('Error: ' + (err instanceof Error ? err.message : String(err)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleToggle}
      disabled={loading}
      className={`px-3 py-2 rounded-lg text-xs font-semibold transition-colors border ${
        revoked
          ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
          : 'bg-rose-50 text-rose-800 border-rose-300 hover:bg-rose-100'
      }`}
    >
      {loading ? (
        <span className="inline-flex items-center gap-1">
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          <span>Updating...</span>
        </span>
      ) : revoked ? (
        'Un-revoke Certificate'
      ) : (
        'Revoke Certificate'
      )}
    </button>
  );
}

