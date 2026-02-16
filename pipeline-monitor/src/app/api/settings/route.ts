import { NextRequest, NextResponse } from 'next/server';
import { getProjectConfig, updateProjectConfig } from '@/lib/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const config = await getProjectConfig();

  // Mask sensitive fields for the frontend
  return NextResponse.json({
    githubOwner: config.githubOwner,
    githubRepo: config.githubRepo,
    githubToken: config.githubToken ? '••••••••' + config.githubToken.slice(-4) : '',
    webhookSecret: config.webhookSecret ? '••••••••' : '',
    discordWebhookUrl: config.discordWebhookUrl ? '••••••••' + config.discordWebhookUrl.slice(-8) : '',
    notifyFailures: config.notifyFailures,
    notifyDeployments: config.notifyDeployments,
    notifySecurityAlerts: config.notifySecurityAlerts,
    // Expose unmasked owner/repo for sidebar & dynamic UI
    _owner: config.githubOwner,
    _repo: config.githubRepo,
  });
}

export async function PUT(request: NextRequest) {
  const body = await request.json();

  // Only update fields that were actually changed (not masked placeholders)
  const updates: Record<string, unknown> = {};

  if (body.githubOwner !== undefined) updates.githubOwner = body.githubOwner;
  if (body.githubRepo !== undefined) updates.githubRepo = body.githubRepo;
  if (body.githubToken !== undefined && !body.githubToken.startsWith('••••')) {
    updates.githubToken = body.githubToken;
  }
  if (body.webhookSecret !== undefined && body.webhookSecret !== '••••••••') {
    updates.webhookSecret = body.webhookSecret;
  }
  if (body.discordWebhookUrl !== undefined && !body.discordWebhookUrl.startsWith('••••')) {
    updates.discordWebhookUrl = body.discordWebhookUrl;
  }
  if (body.notifyFailures !== undefined) updates.notifyFailures = body.notifyFailures;
  if (body.notifyDeployments !== undefined) updates.notifyDeployments = body.notifyDeployments;
  if (body.notifySecurityAlerts !== undefined) updates.notifySecurityAlerts = body.notifySecurityAlerts;

  const config = await updateProjectConfig(updates);

  return NextResponse.json({
    success: true,
    githubOwner: config.githubOwner,
    githubRepo: config.githubRepo,
    githubToken: config.githubToken ? '••••••••' + config.githubToken.slice(-4) : '',
    webhookSecret: config.webhookSecret ? '••••••••' : '',
    discordWebhookUrl: config.discordWebhookUrl ? '••••••••' + config.discordWebhookUrl.slice(-8) : '',
    notifyFailures: config.notifyFailures,
    notifyDeployments: config.notifyDeployments,
    notifySecurityAlerts: config.notifySecurityAlerts,
    _owner: config.githubOwner,
    _repo: config.githubRepo,
  });
}
