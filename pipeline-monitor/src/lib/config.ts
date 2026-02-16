import { prisma } from './prisma';

export interface ProjectSettings {
  githubOwner: string;
  githubRepo: string;
  githubToken: string;
  webhookSecret: string;
  discordWebhookUrl: string;
  notifyFailures: boolean;
  notifyDeployments: boolean;
  notifySecurityAlerts: boolean;
}

/**
 * Get the current project config from DB, falling back to env vars.
 * Always returns a config object — creates the default row if missing.
 */
export async function getProjectConfig(): Promise<ProjectSettings> {
  let row = await prisma.projectConfig.findUnique({ where: { id: 'default' } });

  if (!row) {
    row = await prisma.projectConfig.create({
      data: {
        id: 'default',
        githubOwner: process.env.GITHUB_OWNER || '',
        githubRepo: process.env.GITHUB_REPO || '',
        githubToken: process.env.GITHUB_TOKEN || '',
        webhookSecret: process.env.GITHUB_WEBHOOK_SECRET || '',
        discordWebhookUrl: process.env.DISCORD_WEBHOOK_URL || '',
      },
    });
  }

  return {
    githubOwner: row.githubOwner || process.env.GITHUB_OWNER || '',
    githubRepo: row.githubRepo || process.env.GITHUB_REPO || '',
    githubToken: row.githubToken || process.env.GITHUB_TOKEN || '',
    webhookSecret: row.webhookSecret || process.env.GITHUB_WEBHOOK_SECRET || '',
    discordWebhookUrl: row.discordWebhookUrl || process.env.DISCORD_WEBHOOK_URL || '',
    notifyFailures: row.notifyFailures,
    notifyDeployments: row.notifyDeployments,
    notifySecurityAlerts: row.notifySecurityAlerts,
  };
}

/**
 * Update project config in the DB.
 * Only updates the fields that are provided.
 */
export async function updateProjectConfig(data: Partial<ProjectSettings>): Promise<ProjectSettings> {
  const row = await prisma.projectConfig.upsert({
    where: { id: 'default' },
    update: data,
    create: { id: 'default', ...data },
  });

  return {
    githubOwner: row.githubOwner,
    githubRepo: row.githubRepo,
    githubToken: row.githubToken,
    webhookSecret: row.webhookSecret,
    discordWebhookUrl: row.discordWebhookUrl,
    notifyFailures: row.notifyFailures,
    notifyDeployments: row.notifyDeployments,
    notifySecurityAlerts: row.notifySecurityAlerts,
  };
}
