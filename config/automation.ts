export interface AutomationConfig {
  schedules: {
    monthlyReport: {
      enabled: boolean;
      cronTime: string; // e.g., "0 9 1 * *" = 9am on 1st of every month
      recipients: string[];
    };
    weeklyDataRefresh: {
      enabled: boolean;
      cronTime: string; // e.g., "0 8 * * 1" = 8am every Monday
    };
    dailyDataRefresh: {
      enabled: boolean;
      cronTime: string; // e.g., "0 6 * * *" = 6am every day
    };
    monthlySnapshot: {
      enabled: boolean;
      cronTime: string; // e.g., "0 23 28-31 * *" = 11pm on last days of month
    };
  };
}

export const defaultAutomationConfig: AutomationConfig = {
  schedules: {
    monthlyReport: {
      enabled: false,
      cronTime: "0 9 1 * *", // 9am on 1st of every month
      recipients: [],
    },
    weeklyDataRefresh: {
      enabled: false,
      cronTime: "0 8 * * 1", // 8am every Monday
    },
    dailyDataRefresh: {
      enabled: false,
      cronTime: "0 6 * * *", // 6am every day
    },
    monthlySnapshot: {
      enabled: false,
      cronTime: "0 23 28-31 * *", // 11pm on last 4 days of month (ensures it runs on last day)
    },
  },
};

// Per-client automation config
export interface ClientAutomationConfig extends AutomationConfig {
  clientSlug: string;
}
