'use client';

import { useState, useEffect, use } from 'react';
import { useRouter } from 'next/navigation';
import { getClient } from '@/config/clients';
import { Report } from '@/types/client';

interface PageProps {
  params: Promise<{ clientSlug: string }>;
}

export default function ReportsPage({ params }: PageProps) {
  const { clientSlug } = use(params);
  const client = getClient(clientSlug);
  const router = useRouter();

  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);

  // Check authentication
  useEffect(() => {
    const authKey = `auth_${clientSlug}`;
    const isAuth = sessionStorage.getItem(authKey) === 'true';
    setIsAuthenticated(isAuth);

    if (!isAuth) {
      router.push(`/${clientSlug}`);
    }
  }, [clientSlug, router]);

  // Fetch reports
  useEffect(() => {
    if (!isAuthenticated || !client?.driveReportsFolderId) return;

    const fetchReports = async () => {
      try {
        const response = await fetch(`/api/${clientSlug}/reports`);
        if (!response.ok) throw new Error('Failed to fetch');

        const data = await response.json();
        setReports(data.reports);
      } catch (error) {
        console.error('Error fetching reports:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchReports();
  }, [isAuthenticated, clientSlug, client]);

  if (!client) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Client not found</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Loading reports...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 flex justify-between items-start">
          <div>
            <button
              onClick={() => router.push(`/${clientSlug}`)}
              className="text-orange-500 hover:text-orange-600 mb-4 flex items-center gap-2"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold text-gray-900">{client.name}</h1>
            <p className="text-gray-600 mt-1">Monthly Reports</p>
          </div>
          <img
            src="/bark-social-logo.png"
            alt="Bark Social"
            className="h-12 w-auto"
          />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 py-8">
        {reports.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600">No reports available yet</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="divide-y divide-gray-200">
              {reports.map((report, index) => (
                <div
                  key={index}
                  className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      {report.month}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {report.filename}
                    </p>
                  </div>
                  <a
                    href={report.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-orange-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
                  >
                    Download PDF
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
