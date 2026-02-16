import cron, { ScheduledTask } from "node-cron";
import { getAllClients } from "../config/clients";
import { emailService } from "./email";
import * as fs from "fs";
import * as path from "path";

interface ClientScheduledTask {
  name: string;
  schedule: ScheduledTask;
}

export class SchedulerService {
  private tasks: Map<string, ClientScheduledTask> = new Map();
  private isInitialized = false;

  /**
   * Initialize all scheduled tasks
   */
  initialize(): void {
    if (this.isInitialized) {
      console.log("Scheduler already initialized");
      return;
    }

    console.log("Initializing scheduler service...");

    // Load automation config for each client
    const clients = getAllClients();

    clients.forEach((client) => {
      this.setupClientTasks(client.slug);
    });

    this.isInitialized = true;
    console.log("Scheduler service initialized successfully");
  }

  /**
   * Setup automated tasks for a specific client
   */
  private setupClientTasks(clientSlug: string): void {
    const configPath = path.join(process.cwd(), "automation-config", `${clientSlug}.json`);

    // Load client-specific config if it exists
    let config: any = null;
    if (fs.existsSync(configPath)) {
      try {
        config = JSON.parse(fs.readFileSync(configPath, "utf-8"));
      } catch (error) {
        console.error(`Error loading automation config for ${clientSlug}:`, error);
        return;
      }
    }

    if (!config) {
      console.log(`No automation config found for ${clientSlug}, skipping`);
      return;
    }

    // Monthly Report
    if (config.schedules?.monthlyReport?.enabled) {
      const taskName = `${clientSlug}-monthly-report`;
      const schedule = cron.schedule(config.schedules.monthlyReport.cronTime, async () => {
        console.log(`Running monthly report for ${clientSlug}...`);
        await this.generateMonthlyReport(clientSlug, config.schedules.monthlyReport.recipients);
      });

      this.tasks.set(taskName, { name: taskName, schedule });
      console.log(
        `✓ Scheduled monthly report for ${clientSlug}: ${config.schedules.monthlyReport.cronTime}`
      );
    }

    // Weekly Data Refresh
    if (config.schedules?.weeklyDataRefresh?.enabled) {
      const taskName = `${clientSlug}-weekly-refresh`;
      const schedule = cron.schedule(config.schedules.weeklyDataRefresh.cronTime, async () => {
        console.log(`Running weekly data refresh for ${clientSlug}...`);
        await this.refreshData(clientSlug, config.schedules.monthlyReport?.recipients || []);
      });

      this.tasks.set(taskName, { name: taskName, schedule });
      console.log(
        `✓ Scheduled weekly data refresh for ${clientSlug}: ${config.schedules.weeklyDataRefresh.cronTime}`
      );
    }

    // Daily Data Refresh
    if (config.schedules?.dailyDataRefresh?.enabled) {
      const taskName = `${clientSlug}-daily-refresh`;
      const schedule = cron.schedule(config.schedules.dailyDataRefresh.cronTime, async () => {
        console.log(`Running daily data refresh for ${clientSlug}...`);
        await this.refreshData(clientSlug, config.schedules.monthlyReport?.recipients || []);
      });

      this.tasks.set(taskName, { name: taskName, schedule });
      console.log(
        `✓ Scheduled daily data refresh for ${clientSlug}: ${config.schedules.dailyDataRefresh.cronTime}`
      );
    }

    // Monthly Snapshot
    if (config.schedules?.monthlySnapshot?.enabled) {
      const taskName = `${clientSlug}-monthly-snapshot`;
      const schedule = cron.schedule(config.schedules.monthlySnapshot.cronTime, async () => {
        // Only create snapshot on the last day of the month
        const today = new Date();
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);

        // If tomorrow is the 1st of next month, today is the last day
        if (tomorrow.getDate() === 1) {
          console.log(`Running monthly snapshot for ${clientSlug}...`);
          await this.createMonthlySnapshot(clientSlug);
        }
      });

      this.tasks.set(taskName, { name: taskName, schedule });
      console.log(
        `✓ Scheduled monthly snapshot for ${clientSlug}: ${config.schedules.monthlySnapshot.cronTime}`
      );
    }
  }

  /**
   * Generate and email monthly report
   */
  private async generateMonthlyReport(clientSlug: string, recipients: string[]): Promise<void> {
    try {
      // Call API to generate report
      const response = await fetch(
        `http://localhost:${process.env.PORT || 3000}/api/${clientSlug}/generate-report`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to generate report: ${response.statusText}`);
      }

      const pdfBuffer = Buffer.from(await response.arrayBuffer());
      const reportDate = new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" });

      // Get client name
      const clients = getAllClients();
      const client = clients.find((c) => c.slug === clientSlug);
      const clientName = client?.name || clientSlug;

      // Send email
      await emailService.sendMonthlyReport(clientName, recipients, pdfBuffer, reportDate);

      console.log(`✓ Monthly report generated and sent for ${clientSlug}`);
    } catch (error) {
      console.error(`Error generating monthly report for ${clientSlug}:`, error);
    }
  }

  /**
   * Refresh data from Google Sheets
   */
  private async refreshData(clientSlug: string, recipients: string[]): Promise<void> {
    try {
      // Fetch data before refresh
      const beforeResponse = await fetch(
        `http://localhost:${process.env.PORT || 3000}/api/${clientSlug}/data`
      );
      const beforeData = await beforeResponse.json();

      // Trigger data refresh (this would call your existing scraping logic)
      const response = await fetch(
        `http://localhost:${process.env.PORT || 3000}/api/${clientSlug}/refresh`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to refresh data: ${response.statusText}`);
      }

      // Fetch data after refresh
      const afterResponse = await fetch(
        `http://localhost:${process.env.PORT || 3000}/api/${clientSlug}/data`
      );
      const afterData = await afterResponse.json();

      // Detect changes
      const newInfluencers = afterData.influencers.length - beforeData.influencers.length;
      const significantChanges: string[] = [];

      // Check for significant metric changes (>20% change)
      const metricChanges = this.detectSignificantChanges(beforeData.metrics, afterData.metrics);
      significantChanges.push(...metricChanges);

      // Send notification if there are recipients and changes
      if (recipients.length > 0 && (newInfluencers > 0 || significantChanges.length > 0)) {
        const clients = getAllClients();
        const client = clients.find((c) => c.slug === clientSlug);
        const clientName = client?.name || clientSlug;

        await emailService.sendDataRefreshNotification(clientName, recipients, {
          newInfluencers,
          updatedMetrics: Object.keys(afterData.metrics).length,
          significantChanges,
        });
      }

      console.log(`✓ Data refresh completed for ${clientSlug}`);
    } catch (error) {
      console.error(`Error refreshing data for ${clientSlug}:`, error);
    }
  }

  /**
   * Create monthly snapshot
   */
  private async createMonthlySnapshot(clientSlug: string): Promise<void> {
    try {
      const response = await fetch(
        `http://localhost:${process.env.PORT || 3000}/api/${clientSlug}/snapshot/create`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error(`Failed to create snapshot: ${response.statusText}`);
      }

      const result = await response.json();
      console.log(`✓ Monthly snapshot created for ${clientSlug}:`, result.date);
    } catch (error) {
      console.error(`Error creating snapshot for ${clientSlug}:`, error);
    }
  }

  /**
   * Detect significant changes in metrics
   */
  private detectSignificantChanges(beforeMetrics: any, afterMetrics: any): string[] {
    const changes: string[] = [];
    const threshold = 0.2; // 20% change

    const metricsToCheck = ["totalEngagement", "totalViews", "earnedMediaValue"];

    metricsToCheck.forEach((metric) => {
      const before = beforeMetrics[metric] || 0;
      const after = afterMetrics[metric] || 0;

      if (before === 0) return;

      const percentChange = Math.abs((after - before) / before);

      if (percentChange >= threshold) {
        const direction = after > before ? "increased" : "decreased";
        const percent = (percentChange * 100).toFixed(1);
        changes.push(`${metric} ${direction} by ${percent}%`);
      }
    });

    return changes;
  }

  /**
   * Stop all scheduled tasks
   */
  stopAll(): void {
    this.tasks.forEach((task) => {
      task.schedule.stop();
    });
    this.tasks.clear();
    this.isInitialized = false;
    console.log("All scheduled tasks stopped");
  }

  /**
   * Get all active tasks
   */
  getActiveTasks(): string[] {
    return Array.from(this.tasks.keys());
  }
}

// Export singleton instance
export const schedulerService = new SchedulerService();
