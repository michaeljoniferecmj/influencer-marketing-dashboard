"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { getClient } from "@/config/clients";

interface PageProps {
  params: Promise<{ clientSlug: string }>;
}

interface AutomationConfig {
  clientSlug: string;
  schedules: {
    monthlyReport: {
      enabled: boolean;
      cronTime: string;
      recipients: string[];
    };
    weeklyDataRefresh: {
      enabled: boolean;
      cronTime: string;
    };
    dailyDataRefresh: {
      enabled: boolean;
      cronTime: string;
    };
    monthlySnapshot: {
      enabled: boolean;
      cronTime: string;
    };
  };
}

export default function AutomationPage({ params }: PageProps) {
  const { clientSlug } = use(params);
  const client = getClient(clientSlug);
  const router = useRouter();

  const [config, setConfig] = useState<AutomationConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [newRecipient, setNewRecipient] = useState("");

  useEffect(() => {
    fetchConfig();
  }, [clientSlug]);

  const fetchConfig = async () => {
    try {
      const response = await fetch(`/api/${clientSlug}/automation`);
      const data = await response.json();
      setConfig(data);
    } catch (error) {
      console.error("Error fetching automation config:", error);
      setMessage({ type: "error", text: "Failed to load automation configuration" });
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!config) return;

    setSaving(true);
    setMessage(null);

    try {
      const response = await fetch(`/api/${clientSlug}/automation`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });

      if (!response.ok) throw new Error("Failed to save");

      setMessage({ type: "success", text: "Automation settings saved successfully!" });
    } catch (error) {
      setMessage({ type: "error", text: "Failed to save automation settings" });
    } finally {
      setSaving(false);
    }
  };

  const addRecipient = () => {
    if (!config || !newRecipient.trim()) return;

    const email = newRecipient.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setMessage({ type: "error", text: "Please enter a valid email address" });
      return;
    }

    setConfig({
      ...config,
      schedules: {
        ...config.schedules,
        monthlyReport: {
          ...config.schedules.monthlyReport,
          recipients: [...config.schedules.monthlyReport.recipients, email],
        },
      },
    });
    setNewRecipient("");
    setMessage(null);
  };

  const removeRecipient = (email: string) => {
    if (!config) return;

    setConfig({
      ...config,
      schedules: {
        ...config.schedules,
        monthlyReport: {
          ...config.schedules.monthlyReport,
          recipients: config.schedules.monthlyReport.recipients.filter((r) => r !== email),
        },
      },
    });
  };

  if (!client) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-600">Client not found</p>
      </div>
    );
  }

  if (loading || !config) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <p className="text-xl text-amber-900">Loading automation settings...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => router.push(`/${clientSlug}`)}
            className="text-amber-700 hover:text-amber-900 mb-4 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Dashboard
          </button>
          <h1 className="text-4xl font-bold text-amber-900 mb-2">{client.name}</h1>
          <p className="text-xl text-amber-700">Automation Settings</p>
        </div>

        {/* Message */}
        {message && (
          <div
            className={`mb-6 p-4 rounded-lg ${
              message.type === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Monthly Report */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6 border border-amber-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-amber-900">Monthly Report</h2>
              <p className="text-sm text-amber-600 mt-1">
                Automatically generate and email PDF reports
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={config.schedules.monthlyReport.enabled}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    schedules: {
                      ...config.schedules,
                      monthlyReport: {
                        ...config.schedules.monthlyReport,
                        enabled: e.target.checked,
                      },
                    },
                  })
                }
                className="sr-only peer"
              />
              <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>

          {config.schedules.monthlyReport.enabled && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">
                  Schedule (Cron Expression)
                </label>
                <input
                  type="text"
                  value={config.schedules.monthlyReport.cronTime}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      schedules: {
                        ...config.schedules,
                        monthlyReport: {
                          ...config.schedules.monthlyReport,
                          cronTime: e.target.value,
                        },
                      },
                    })
                  }
                  className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="0 9 1 * *"
                />
                <p className="text-xs text-amber-600 mt-1">
                  Example: "0 9 1 * *" = 9am on 1st of every month
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">
                  Email Recipients
                </label>
                <div className="flex gap-2 mb-3">
                  <input
                    type="email"
                    value={newRecipient}
                    onChange={(e) => setNewRecipient(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addRecipient()}
                    className="flex-1 px-4 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                    placeholder="email@example.com"
                  />
                  <button
                    onClick={addRecipient}
                    className="bg-amber-600 text-white px-6 py-2 rounded-lg hover:bg-amber-700 transition-colors"
                  >
                    Add
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {config.schedules.monthlyReport.recipients.map((email) => (
                    <div
                      key={email}
                      className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                    >
                      {email}
                      <button
                        onClick={() => removeRecipient(email)}
                        className="text-amber-600 hover:text-amber-800"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Data Refresh */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6 border border-amber-200">
          <h2 className="text-2xl font-bold text-amber-900 mb-6">Data Refresh</h2>

          {/* Weekly Refresh */}
          <div className="mb-6 pb-6 border-b border-amber-100">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-amber-900">Weekly Refresh</h3>
                <p className="text-sm text-amber-600 mt-1">
                  Automatically update data from Google Sheets
                </p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.schedules.weeklyDataRefresh.enabled}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      schedules: {
                        ...config.schedules,
                        weeklyDataRefresh: {
                          ...config.schedules.weeklyDataRefresh,
                          enabled: e.target.checked,
                        },
                      },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-amber-600"></div>
              </label>
            </div>
            {config.schedules.weeklyDataRefresh.enabled && (
              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">Schedule</label>
                <input
                  type="text"
                  value={config.schedules.weeklyDataRefresh.cronTime}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      schedules: {
                        ...config.schedules,
                        weeklyDataRefresh: {
                          ...config.schedules.weeklyDataRefresh,
                          cronTime: e.target.value,
                        },
                      },
                    })
                  }
                  className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="0 8 * * 1"
                />
                <p className="text-xs text-amber-600 mt-1">
                  Example: "0 8 * * 1" = 8am every Monday
                </p>
              </div>
            )}
          </div>

          {/* Daily Refresh */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold text-amber-900">Daily Refresh</h3>
                <p className="text-sm text-amber-600 mt-1">Update data every day</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={config.schedules.dailyDataRefresh.enabled}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      schedules: {
                        ...config.schedules,
                        dailyDataRefresh: {
                          ...config.schedules.dailyDataRefresh,
                          enabled: e.target.checked,
                        },
                      },
                    })
                  }
                  className="sr-only peer"
                />
                <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-amber-600"></div>
              </label>
            </div>
            {config.schedules.dailyDataRefresh.enabled && (
              <div>
                <label className="block text-sm font-medium text-amber-700 mb-2">Schedule</label>
                <input
                  type="text"
                  value={config.schedules.dailyDataRefresh.cronTime}
                  onChange={(e) =>
                    setConfig({
                      ...config,
                      schedules: {
                        ...config.schedules,
                        dailyDataRefresh: {
                          ...config.schedules.dailyDataRefresh,
                          cronTime: e.target.value,
                        },
                      },
                    })
                  }
                  className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                  placeholder="0 6 * * *"
                />
                <p className="text-xs text-amber-600 mt-1">Example: "0 6 * * *" = 6am every day</p>
              </div>
            )}
          </div>
        </div>

        {/* Monthly Snapshot */}
        <div className="bg-white rounded-xl shadow-lg p-8 mb-6 border border-amber-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-amber-900">Monthly Snapshot</h2>
              <p className="text-sm text-amber-600 mt-1">
                Automatically save monthly data snapshots
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={config.schedules.monthlySnapshot.enabled}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    schedules: {
                      ...config.schedules,
                      monthlySnapshot: {
                        ...config.schedules.monthlySnapshot,
                        enabled: e.target.checked,
                      },
                    },
                  })
                }
                className="sr-only peer"
              />
              <div className="w-14 h-7 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-amber-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-amber-600"></div>
            </label>
          </div>

          {config.schedules.monthlySnapshot.enabled && (
            <div>
              <label className="block text-sm font-medium text-amber-700 mb-2">Schedule</label>
              <input
                type="text"
                value={config.schedules.monthlySnapshot.cronTime}
                onChange={(e) =>
                  setConfig({
                    ...config,
                    schedules: {
                      ...config.schedules,
                      monthlySnapshot: {
                        ...config.schedules.monthlySnapshot,
                        cronTime: e.target.value,
                      },
                    },
                  })
                }
                className="w-full px-4 py-2 border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500"
                placeholder="0 23 28-31 * *"
              />
              <p className="text-xs text-amber-600 mt-1">
                Example: "0 23 28-31 * *" = 11pm on last days of month
              </p>
            </div>
          )}
        </div>

        {/* Save Button */}
        <div className="flex justify-end gap-4">
          <button
            onClick={() => router.push(`/${clientSlug}`)}
            className="px-6 py-3 border border-amber-300 text-amber-700 rounded-lg hover:bg-amber-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={saving}
            className="px-6 py-3 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Email Configuration Required</h3>
          <p className="text-sm text-blue-700 mb-4">
            To enable email notifications, you need to configure your SMTP settings in the
            environment variables:
          </p>
          <ul className="text-sm text-blue-700 space-y-1 ml-4 list-disc">
            <li>
              <code className="bg-blue-100 px-1 py-0.5 rounded">SMTP_HOST</code> - Your SMTP server
              (e.g., smtp.gmail.com)
            </li>
            <li>
              <code className="bg-blue-100 px-1 py-0.5 rounded">SMTP_PORT</code> - SMTP port (e.g.,
              587)
            </li>
            <li>
              <code className="bg-blue-100 px-1 py-0.5 rounded">SMTP_USER</code> - Your email
              address
            </li>
            <li>
              <code className="bg-blue-100 px-1 py-0.5 rounded">SMTP_PASS</code> - Your email
              password or app password
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
