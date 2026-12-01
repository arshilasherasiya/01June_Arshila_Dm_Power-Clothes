'use client';

import { useEffect, useState } from 'react';
import { ContactSubmission } from '@/types';
import { CheckCircle2, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminContactsPage() {
  const [submissions, setSubmissions] = useState<ContactSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  const loadSubmissions = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/contact');
      const data = await res.json();
      setSubmissions(data.submissions || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSubmissions();
  }, []);

  const toggleRead = async (id: string, is_read: boolean) => {
    const res = await fetch('/api/contact', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, is_read: !is_read }),
    });
    if (res.ok) {
      toast.success('Updated inquiry status');
      loadSubmissions();
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-3xl text-charcoal">Contact Submissions</h1>
        <p className="text-sm text-primary-500 mt-1">Review customer inquiries sent from the Contact Us page.</p>
      </div>

      <div className="space-y-4">
        {loading ? (
          <div className="h-40 skeleton rounded-xl" />
        ) : submissions.length === 0 ? (
          <div className="bg-white p-10 rounded-xl shadow-soft text-center text-sm text-primary-500">
            No contact inquiries received yet.
          </div>
        ) : (
          submissions.map((sub) => (
            <div key={sub.id} className="bg-white p-6 rounded-xl shadow-soft space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Mail size={16} className="text-rose" />
                  <h2 className="font-heading text-lg text-charcoal">{sub.subject}</h2>
                  {!sub.is_read && (
                    <span className="px-2 py-0.5 bg-rose text-white text-[10px] uppercase rounded">
                      New
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => toggleRead(sub.id, sub.is_read)}
                  className="inline-flex items-center gap-1 text-xs text-primary-500 hover:text-charcoal"
                >
                  <CheckCircle2 size={14} /> {sub.is_read ? 'Mark Unread' : 'Mark Read'}
                </button>
              </div>
              <p className="text-xs text-primary-500">
                From: <strong>{sub.full_name}</strong> ({sub.email}) {sub.phone && `· ${sub.phone}`} &middot;{' '}
                {new Date(sub.created_at).toLocaleString('en-IN')}
              </p>
              <p className="text-sm text-charcoal pt-2">{sub.message}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
