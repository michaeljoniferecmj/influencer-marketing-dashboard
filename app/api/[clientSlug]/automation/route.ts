import { NextRequest, NextResponse } from 'next/server';
import { getClient } from '@/config/clients';
import * as fs from 'fs';
import * as path from 'path';
import { defaultAutomationConfig } from '@/config/automation';

const AUTOMATION_CONFIG_DIR = path.join(process.cwd(), 'automation-config');

// Ensure automation config directory exists
if (!fs.existsSync(AUTOMATION_CONFIG_DIR)) {
  fs.mkdirSync(AUTOMATION_CONFIG_DIR, { recursive: true });
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    const configPath = path.join(AUTOMATION_CONFIG_DIR, `${clientSlug}.json`);

    // Return default config if file doesn't exist
    if (!fs.existsSync(configPath)) {
      return NextResponse.json({
        ...defaultAutomationConfig,
        clientSlug,
      });
    }

    const config = JSON.parse(fs.readFileSync(configPath, 'utf-8'));

    return NextResponse.json(config);
  } catch (error) {
    console.error('Error reading automation config:', error);
    return NextResponse.json(
      { error: 'Failed to read automation config' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: 'Client not found' }, { status: 404 });
    }

    const config = await request.json();
    config.clientSlug = clientSlug;

    const configPath = path.join(AUTOMATION_CONFIG_DIR, `${clientSlug}.json`);

    // Save config
    fs.writeFileSync(configPath, JSON.stringify(config, null, 2), 'utf-8');

    // Reload scheduler (in production, this would be handled by the scheduler service)
    console.log(`Automation config updated for ${clientSlug}`);

    return NextResponse.json({
      success: true,
      message: 'Automation config updated successfully',
      config,
    });
  } catch (error) {
    console.error('Error updating automation config:', error);
    return NextResponse.json(
      { error: 'Failed to update automation config' },
      { status: 500 }
    );
  }
}
