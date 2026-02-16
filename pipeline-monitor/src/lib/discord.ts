/**
 * Discord Webhook Integration
 * Sends notifications to Discord channels for GitHub events
 */

interface DiscordEmbed {
  title?: string;
  description?: string;
  url?: string;
  color?: number;
  fields?: Array<{
    name: string;
    value: string;
    inline?: boolean;
  }>;
  author?: {
    name: string;
    icon_url?: string;
    url?: string;
  };
  footer?: {
    text: string;
    icon_url?: string;
  };
  timestamp?: string;
  thumbnail?: {
    url: string;
  };
}

interface DiscordWebhookPayload {
  content?: string;
  username?: string;
  avatar_url?: string;
  embeds?: DiscordEmbed[];
}

/**
 * Send a message to Discord webhook
 * Accepts an optional URL override; falls back to env var.
 */
export async function sendDiscordWebhook(payload: DiscordWebhookPayload, urlOverride?: string): Promise<boolean> {
  const webhookUrl = urlOverride || process.env.DISCORD_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn('DISCORD_WEBHOOK_URL is not configured - skipping Discord notification');
    return false;
  }

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Discord webhook failed: ${response.status} - ${errorText}`);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error sending Discord webhook:', error);
    return false;
  }
}

/**
 * Get color code based on status and conclusion
 */
function getStatusColor(status: string, conclusion?: string | null): number {
  if (status === 'in_progress') return 0x3b82f6; // Blue
  if (status === 'queued') return 0x6b7280; // Gray
  if (conclusion === 'success') return 0x10b981; // Green
  if (conclusion === 'failure') return 0xef4444; // Red
  if (conclusion === 'cancelled') return 0xf59e0b; // Orange
  return 0x6b7280; // Gray
}

/**
 * Get status emoji
 */
function getStatusEmoji(status: string, conclusion?: string | null): string {
  if (status === 'in_progress') return '🔄';
  if (status === 'queued') return '⏳';
  if (conclusion === 'success') return '✅';
  if (conclusion === 'failure') return '❌';
  if (conclusion === 'cancelled') return '⚠️';
  return '📋';
}

/**
 * Format duration in human-readable format
 */
function formatDuration(seconds: number | null | undefined): string {
  if (!seconds) return 'N/A';
  if (seconds < 60) return `${seconds}s`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins < 60) return `${mins}m ${secs}s`;
  const hours = Math.floor(mins / 60);
  const remainingMins = mins % 60;
  return `${hours}h ${remainingMins}m`;
}

/**
 * Notify Discord about a new Pull Request
 */
export async function notifyPullRequest(data: {
  action: 'opened' | 'closed' | 'reopened' | 'merged';
  prNumber: number;
  prTitle: string;
  prUrl: string;
  author: string;
  authorAvatar?: string;
  branch: string;
  baseBranch: string;
  description?: string;
  repository: string;
}) {
  const { action, prNumber, prTitle, prUrl, author, authorAvatar, branch, baseBranch, description, repository } = data;

  let title = '';
  let color = 0x6b7280;
  let emoji = '📋';

  if (action === 'opened') {
    title = '📝 New Pull Request Opened';
    color = 0x3b82f6; // Blue
    emoji = '📝';
  } else if (action === 'merged') {
    title = '✅ Pull Request Merged';
    color = 0x10b981; // Green
    emoji = '✅';
  } else if (action === 'closed') {
    title = '❌ Pull Request Closed';
    color = 0xef4444; // Red
    emoji = '❌';
  } else if (action === 'reopened') {
    title = '🔄 Pull Request Reopened';
    color = 0xf59e0b; // Orange
    emoji = '🔄';
  }

  const embed: DiscordEmbed = {
    title: `${emoji} PR #${prNumber}: ${prTitle}`,
    url: prUrl,
    color,
    description: description ? (description.length > 200 ? description.substring(0, 197) + '...' : description) : undefined,
    fields: [
      {
        name: '👤 Author',
        value: author,
        inline: true,
      },
      {
        name: '🔀 Branch',
        value: `\`${branch}\` → \`${baseBranch}\``,
        inline: true,
      },
      {
        name: '📦 Repository',
        value: repository,
        inline: true,
      },
    ],
    author: authorAvatar ? {
      name: author,
      icon_url: authorAvatar,
    } : undefined,
    timestamp: new Date().toISOString(),
    footer: {
      text: title,
    },
  };

  await sendDiscordWebhook({
    username: 'GitHub CI/CD Bot',
    embeds: [embed],
  });
}

/**
 * Notify Discord about a workflow/pipeline run
 */
export async function notifyWorkflowRun(data: {
  workflowName: string;
  status: string;
  conclusion?: string | null;
  branch: string;
  author?: string | null;
  avatarUrl?: string | null;
  htmlUrl?: string | null;
  prNumber?: number | null;
  prTitle?: string | null;
  duration?: number | null;
  commitSha?: string;
  event?: string | null;
}) {
  const {
    workflowName,
    status,
    conclusion,
    branch,
    author,
    avatarUrl,
    htmlUrl,
    prNumber,
    prTitle,
    duration,
    commitSha,
    event,
  } = data;

  // Only send notifications for completed workflows or failures
  if (status !== 'completed' && conclusion !== 'failure') {
    return;
  }

  const emoji = getStatusEmoji(status, conclusion);
  const color = getStatusColor(status, conclusion);

  let statusText = status;
  if (conclusion) {
    statusText = conclusion.charAt(0).toUpperCase() + conclusion.slice(1);
  }

  const fields: Array<{ name: string; value: string; inline?: boolean }> = [
    {
      name: '📊 Status',
      value: `${emoji} ${statusText}`,
      inline: true,
    },
    {
      name: '🌿 Branch',
      value: `\`${branch}\``,
      inline: true,
    },
  ];

  if (duration) {
    fields.push({
      name: '⏱️ Duration',
      value: formatDuration(duration),
      inline: true,
    });
  }

  if (prNumber && prTitle) {
    fields.push({
      name: '🔗 Pull Request',
      value: `#${prNumber}: ${prTitle}`,
      inline: false,
    });
  }

  if (commitSha) {
    fields.push({
      name: '📝 Commit',
      value: `\`${commitSha.substring(0, 7)}\``,
      inline: true,
    });
  }

  if (event) {
    fields.push({
      name: '🎯 Event',
      value: event,
      inline: true,
    });
  }

  const embed: DiscordEmbed = {
    title: `${emoji} ${workflowName}`,
    url: htmlUrl || undefined,
    color,
    fields,
    author: author && avatarUrl ? {
      name: author,
      icon_url: avatarUrl,
    } : undefined,
    timestamp: new Date().toISOString(),
    footer: {
      text: 'GitHub Actions',
      icon_url: 'https://github.githubassets.com/images/modules/logos_page/GitHub-Mark.png',
    },
  };

  await sendDiscordWebhook({
    username: 'GitHub CI/CD Bot',
    embeds: [embed],
  });
}

/**
 * Notify Discord about deployment events
 */
export async function notifyDeployment(data: {
  environment: string;
  status: 'started' | 'success' | 'failure';
  version?: string;
  deployedBy?: string;
  deployUrl?: string;
}) {
  const { environment, status, version, deployedBy, deployUrl } = data;

  let emoji = '🚀';
  let color = 0x3b82f6;
  let statusText = 'Deployment Started';

  if (status === 'success') {
    emoji = '✅';
    color = 0x10b981;
    statusText = 'Deployment Successful';
  } else if (status === 'failure') {
    emoji = '❌';
    color = 0xef4444;
    statusText = 'Deployment Failed';
  }

  const fields: Array<{ name: string; value: string; inline?: boolean }> = [
    {
      name: '🌍 Environment',
      value: environment,
      inline: true,
    },
    {
      name: '📊 Status',
      value: `${emoji} ${statusText}`,
      inline: true,
    },
  ];

  if (version) {
    fields.push({
      name: '🏷️ Version',
      value: version,
      inline: true,
    });
  }

  if (deployedBy) {
    fields.push({
      name: '👤 Deployed By',
      value: deployedBy,
      inline: true,
    });
  }

  const embed: DiscordEmbed = {
    title: `${emoji} ${statusText}`,
    url: deployUrl,
    color,
    fields,
    timestamp: new Date().toISOString(),
    footer: {
      text: 'Deployment Notification',
    },
  };

  await sendDiscordWebhook({
    username: 'GitHub CI/CD Bot',
    embeds: [embed],
  });
}
