/**
 * Slide template configuration
 * Defines which template to use for each slide and where to position data overlays
 */

export interface DataOverlay {
  type: "text" | "image" | "list";
  dataKey: string; // e.g., 'metrics.totalViews', 'influencers[0].username'
  position: {
    top?: string; // CSS top position (e.g., '300px', '20%')
    left?: string; // CSS left position
    right?: string; // CSS right position
    bottom?: string; // CSS bottom position
  };
  style?: {
    fontSize?: string;
    fontWeight?: string;
    color?: string;
    textAlign?: "left" | "center" | "right";
    className?: string; // For custom Tailwind classes
  };
  format?: "number" | "currency" | "percentage" | "date"; // How to format the value
}

export interface SlideConfig {
  templateNumber: number; // Which PNG file to use (1, 5, 6, etc.)
  overlays: DataOverlay[];
}

export interface ClientSlideTemplateConfig {
  slidesFolder: string;
  slides: SlideConfig[];
}

// Keystone Cosmetics slide configuration
export const keystoneSlideConfig: ClientSlideTemplateConfig = {
  slidesFolder: "/slide-templates/keystone-cosmetics",
  slides: [
    // Slide 1: Title slide
    {
      templateNumber: 1,
      overlays: [
        // Date on the middle-left: "NOVEMBER 2025"
        {
          type: "text",
          dataKey: "currentDate",
          position: { top: "71%", left: "14.5%" },
          style: {
            fontSize: "1.9vw",
            color: "#FFFFFF",
            textAlign: "center",
            fontWeight: "300",
            className: "uppercase tracking-widest",
          },
          format: "date",
        },
      ],
    },

    // Slide 2: November Activity Stats (template 5)
    {
      templateNumber: 5,
      overlays: [
        // Row 1: Influencers Agreed
        {
          type: "text",
          dataKey: "metrics.totalAgreed",
          position: { top: "314px", left: "337px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Row 1: Influencers Live
        {
          type: "text",
          dataKey: "influencers.length",
          position: { top: "314px", left: "728px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Row 1: Total Audience Reach
        {
          type: "text",
          dataKey: "metrics.impressions",
          position: { top: "314px", left: "1118px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
        // Row 2: Stories Live
        {
          type: "text",
          dataKey: "totalStories",
          position: { top: "417px", left: "533px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Row 2: Posts Live
        {
          type: "text",
          dataKey: "postsLive",
          position: { top: "417px", left: "922px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Row 3: Est. Stories Views
        {
          type: "text",
          dataKey: "metrics.storyViews",
          position: { top: "527px", left: "533px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
        // Row 3: Est. Post Views
        {
          type: "text",
          dataKey: "metrics.postViews",
          position: { top: "527px", left: "922px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
        // Row 4: Total Estimated Views
        {
          type: "text",
          dataKey: "metrics.totalViews",
          position: { top: "635px", left: "533px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
        // Row 4: Total Engagement
        {
          type: "text",
          dataKey: "metrics.totalEngagement",
          position: { top: "635px", left: "922px" },
          style: {
            fontSize: "48px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
      ],
    },

    // Slide 3: Total Audience Reach (template 6)
    {
      templateNumber: 6,
      overlays: [
        // Big number: Total Audience Reach (impressions)
        {
          type: "text",
          dataKey: "metrics.impressions",
          position: { top: "13.43%", left: "17.71%" },
          style: {
            fontSize: "3.96vw",
            fontWeight: "bold",
            color: "#000000",
            textAlign: "center",
          },
          format: "number",
        },
        // Total Unique Audience
        {
          type: "text",
          dataKey: "totalFollowers",
          position: { top: "35.93%", left: "32.03%" },
          style: {
            fontSize: "1.88vw",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
        // Total Estimated Views
        {
          type: "text",
          dataKey: "metrics.totalViews",
          position: { top: "43.52%", left: "32.03%" },
          style: {
            fontSize: "1.88vw",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
      ],
    },

    // Slide 4: Outreach (template 7)
    {
      templateNumber: 7,
      overlays: [
        // Influencers Contacted
        {
          type: "text",
          dataKey: "metrics.totalContacts",
          position: { top: "297px", left: "520px" },
          style: {
            fontSize: "42px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
        // Total Agreed
        {
          type: "text",
          dataKey: "metrics.totalAgreed",
          position: { top: "364px", left: "520px" },
          style: {
            fontSize: "42px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Paid Only (placeholder - will need to calculate)
        {
          type: "text",
          dataKey: "paidOnly",
          position: { top: "432px", left: "520px" },
          style: {
            fontSize: "42px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Declined (placeholder - will need to calculate)
        {
          type: "text",
          dataKey: "declined",
          position: { top: "498px", left: "520px" },
          style: {
            fontSize: "42px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Response Rate (placeholder)
        {
          type: "text",
          dataKey: "responseRate",
          position: { top: "566px", left: "520px" },
          style: {
            fontSize: "42px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Pick Up Rate (placeholder)
        {
          type: "text",
          dataKey: "pickUpRate",
          position: { top: "633px", left: "520px" },
          style: {
            fontSize: "42px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
      ],
    },

    // Slide 5: Live Stories Stats (template 8)
    {
      templateNumber: 8,
      overlays: [
        // Stories Live
        {
          type: "text",
          dataKey: "totalStories",
          position: { top: "299px", left: "1050px" },
          style: {
            fontSize: "52px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
        },
        // Est. Stories Views
        {
          type: "text",
          dataKey: "metrics.storyViews",
          position: { top: "378px", left: "1050px" },
          style: {
            fontSize: "52px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
        // Total Stories Reach
        {
          type: "text",
          dataKey: "totalStoriesReach",
          position: { top: "458px", left: "1050px" },
          style: {
            fontSize: "52px",
            fontWeight: "bold",
            color: "#ffffff",
            textAlign: "center",
          },
          format: "number",
        },
      ],
    },

    // Add more slides as needed...
    // Slides 15, 16, 26, 27, 28, 29
  ],
};

// Helper function to get value from object using dot notation
export function getNestedValue(obj: any, path: string): any {
  return path.split(".").reduce((current, key) => current?.[key], obj);
}

// Helper function to format values
export function formatValue(value: any, format?: string): string {
  if (value === null || value === undefined) return "-";

  switch (format) {
    case "number":
      return typeof value === "number" ? value.toLocaleString() : String(value);
    case "currency":
      return typeof value === "number" ? `£${value.toFixed(2)}` : String(value);
    case "percentage":
      return typeof value === "number" ? `${value.toFixed(2)}%` : String(value);
    case "date":
      return new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });
    default:
      return String(value);
  }
}
