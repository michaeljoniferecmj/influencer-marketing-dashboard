'use client';

import { useState, useEffect, useCallback } from 'react';
import { Copy, Check, Webhook, Github, Bell, Save, Loader2, AlertCircle } from 'lucide-react';

interface SettingsForm {
  githubOwner: string;
  githubRepo: string;
  githubToken: string;
  webhookSecret: string;
  discordWebhookUrl: string;
  notifyFailures: boolean;
  notifyDeployments: boolean;
  notifySecurityAlerts: boolean;
}

export default function SettingsPage() {
  const [copied, setCopied] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);

  const [form, setForm] = useState<SettingsForm>({
    githubOwner: '',
    githubRepo: '',
    githubToken: '',
    webhookSecret: '',
    discordWebhookUrl: '',
    notifyFailures: true,
    notifyDeployments: true,
    notifySecurityAlerts: true,
  });

  const webhookUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/api/webhooks/github`
      : '/api/webhooks/github';

  const loadSettings = useCallback(async () => {
    try {
      const res = await fetch('/api/settings');
      if (!res.ok) throw new Error('Failed to load settings');
      const data = await res.json();
      setForm({
        githubOwner: data.githubOwner || '',
        githubRepo: data.githubRepo || '',
        githubToken: data.githubToken || '',
        webhookSecret: data.webhookSecret || '',
        discordWebhookUrl: data.discordWebhookUrl || '',
        notifyFailures: data.notifyFailures ?? true,
        notifyDeployments: data.notifyDeployments ?? true,
        notifySecurityAlerts: data.notifySecurityAlerts ?? true,
      });
    } catch (err) {
      setError('Failed to load settings. Make sure the server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadSettings();
  }, [loadSettings]);

  const updateField = <K extends keyof SettingsForm>(key: K, value: SettingsForm[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setDirty(true);
    setSaved(false);
    setError(null);
  };

  const handleSave = async () => {
    setSaving(true);
    setError(null);
    setSaved(false);

    try {
      const res = await fetch('/api/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to save settings');
      }

      const data = await res.json();
      setForm({
        githubOwner: data.githubOwner || '',
        githubRepo: data.githubRepo || '',
        githubToken: data.githubToken || '',
        webhookSecret: data.webhookSecret || '',
        discordWebhookUrl: data.discordWebhookUrl || '',
        notifyFailures: data.notifyFailures ?? true,
        notifyDeployments: data.notifyDeployments ?? true,
        notifySecurityAlerts: data.notifySecurityAlerts ?? true,
      });
      setSaved(true);
      setDirty(false);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const copyWebhookUrl = () => {
    navigator.clipboard.writeText(webhookUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const repoUrl = form.githubOwner && form.githubRepo
    ? `https://github.com/${form.githubOwner}/${form.githubRepo}`
    : 'https://github.com/<owner>/<repo>';

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-6 h-6 text-blue-400 animate-spin" />
        <span className="ml-2 text-slate-400">Loading settings...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Settings</h1>
          <p className="text-sm text-slate-400 mt-1">Configure your pipeline monitor</p>
        </div>
        <button
          onClick={handleSave}
          disabled={saving || !dirty}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            saved
              ? 'bg-green-500/20 border border-green-500/40 text-green-400'
              : dirty
                ? 'bg-blue-500 hover:bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                : 'bg-slate-700 text-slate-400 cursor-not-allowed'
          }`}
        >
          {saving ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : saved ? (
            <Check className="w-4 h-4" />
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Settings'}
        </button>
      </div>

      {error && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Webhook Configuration */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Webhook className="w-5 h-5 text-blue-400" />
          <h2 className="text-lg font-semibold text-white">Webhook Configuration</h2>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Webhook URL</label>
          <div className="flex gap-2">
            <input
              type="text"
              readOnly
              value={webhookUrl}
              className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 font-mono"
            />
            <button
              onClick={copyWebhookUrl}
              className="px-4 py-2.5 bg-blue-500/10 border border-blue-500/30 text-blue-400 rounded-lg text-sm hover:bg-blue-500/20 transition-colors"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
          <p className="text-xs text-slate-500 mt-2">
            Add this URL as a webhook in your GitHub repository settings.
          </p>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Webhook Secret</label>
          <input
            type="password"
            placeholder="Enter your webhook secret"
            value={form.webhookSecret}
            onChange={(e) => updateField('webhookSecret', e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all"
          />
          <p className="text-xs text-slate-500 mt-2">
            Must match the secret configured in your GitHub webhook.
          </p>
        </div>
      </div>

      {/* GitHub Configuration */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Github className="w-5 h-5 text-slate-300" />
          <h2 className="text-lg font-semibold text-white">GitHub Configuration</h2>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm text-slate-400 mb-2">Repository Owner</label>
            <input
              type="text"
              placeholder="your-username"
              value={form.githubOwner}
              onChange={(e) => updateField('githubOwner', e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all"
            />
          </div>
          <div>
            <label className="block text-sm text-slate-400 mb-2">Repository Name</label>
            <input
              type="text"
              placeholder="your-repo"
              value={form.githubRepo}
              onChange={(e) => updateField('githubRepo', e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">GitHub Personal Access Token</label>
          <input
            type="password"
            placeholder="ghp_xxxxxxxxxxxx"
            value={form.githubToken}
            onChange={(e) => updateField('githubToken', e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all"
          />
          <p className="text-xs text-slate-500 mt-2">
            Required scopes: repo, workflow, read:org
          </p>
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">Discord Webhook URL (optional)</label>
          <input
            type="password"
            placeholder="https://discord.com/api/webhooks/..."
            value={form.discordWebhookUrl}
            onChange={(e) => updateField('discordWebhookUrl', e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-2.5 text-sm text-slate-200 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/25 outline-none transition-all"
          />
          <p className="text-xs text-slate-500 mt-2">
            Receive pipeline notifications in a Discord channel.
          </p>
        </div>
      </div>

      {/* Notifications */}
      <div className="glass-card p-6 space-y-4">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-amber-400" />
          <h2 className="text-lg font-semibold text-white">Notifications</h2>
        </div>

        <div className="space-y-3">
          {([
            { key: 'notifyFailures' as const, label: 'Pipeline failures', desc: 'Get notified when a pipeline fails' },
            { key: 'notifyDeployments' as const, label: 'Deployment completed', desc: 'Get notified on successful deployments' },
            { key: 'notifySecurityAlerts' as const, label: 'Security alerts', desc: 'Get notified on security scan findings' },
          ]).map((item) => (
            <label key={item.key} className="flex items-center justify-between p-3 rounded-lg bg-slate-800/50 cursor-pointer hover:bg-slate-800/70 transition-colors">
              <div>
                <p className="text-sm text-slate-200">{item.label}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
              <input
                type="checkbox"
                checked={form[item.key]}
                onChange={(e) => updateField(item.key, e.target.checked)}
                className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-blue-500"
              />
            </label>
          ))}
        </div>
      </div>

      {/* Setup Instructions - dynamic */}
      <div className="glass-card p-6">
        <h3 className="text-sm font-medium text-slate-300 mb-3">Setup Instructions</h3>
        <div className="bg-slate-800/50 rounded-lg p-4 font-mono text-xs text-slate-300 space-y-2">
          <p className="text-slate-500"># 1. Go to your GitHub repo settings</p>
          <p>{repoUrl}/settings/hooks/new</p>
          <p className="text-slate-500 mt-3"># 2. Set Payload URL to:</p>
          <p className="text-blue-400">{webhookUrl}</p>
          <p className="text-slate-500 mt-3"># 3. Set Content type to:</p>
          <p>application/json</p>
          <p className="text-slate-500 mt-3"># 4. Select events:</p>
          <p>Workflow runs, Workflow jobs, Pull requests, Pushes</p>
          <p className="text-slate-500 mt-3"># 5. Add MONITOR_WEBHOOK_URL to repo secrets:</p>
          <p>Settings &gt; Secrets &gt; Actions &gt; New secret</p>
          <p>Name: MONITOR_WEBHOOK_URL</p>
          <p className="text-blue-400">Value: {webhookUrl}</p>
        </div>
      </div>

      {/* Bottom save bar for long pages */}
      {dirty && (
        <div className="sticky bottom-4 flex justify-end">
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-sm font-medium shadow-lg shadow-blue-500/25 transition-all"
          >
            {saving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Save className="w-4 h-4" />
            )}
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      )}
    </div>
  );
}
