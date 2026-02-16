import { NextRequest, NextResponse } from "next/server";
import { getClient } from "@/config/clients";
import { GoogleSheetsService } from "@/services/google-sheets";
import { getBenchmarkComparison, formatBenchmarkValue } from "@/config/benchmarks";
import PptxGenJS from "pptxgenjs";

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ clientSlug: string }> }
) {
  try {
    const { clientSlug } = await params;
    const client = getClient(clientSlug);

    if (!client) {
      return NextResponse.json({ error: "Client not found" }, { status: 404 });
    }

    const sheetsService = new GoogleSheetsService();

    // Fetch data
    const [metrics, influencers] = await Promise.all([
      sheetsService.getMetrics(client),
      sheetsService.getInfluencers(client),
    ]);

    // Filter hidden users
    const hiddenUsers = ["jamesgmin", "inked_keifer93", "michaeljosephhardwick"];
    const filteredInfluencers = influencers.filter(
      (inf: any) => !hiddenUsers.includes(inf.username)
    );

    // Derived data
    const topByEngagement = [...filteredInfluencers]
      .sort((a: any, b: any) => b.totalEngagements - a.totalEngagements)
      .slice(0, 5);
    const topByReach = [...filteredInfluencers]
      .sort((a: any, b: any) => b.postViews - a.postViews)
      .slice(0, 5);
    const totalFollowers = filteredInfluencers.reduce(
      (sum: number, inf: any) => sum + inf.followers,
      0
    );
    const totalStories = filteredInfluencers.reduce(
      (sum: number, inf: any) => sum + inf.stories,
      0
    );
    const totalPosts = filteredInfluencers.filter((inf: any) => inf.postLive).length;

    // Benchmark comparisons
    const engagementComparison = getBenchmarkComparison("engagementRate", metrics.engagementRate);
    const cpvComparison = getBenchmarkComparison("costPerView", metrics.costPerView);
    const cpeComparison = getBenchmarkComparison("costPerEngagement", metrics.costPerEngagement);

    // Create presentation
    const pptx = new PptxGenJS();
    pptx.author = "Bark Social";
    pptx.title = `${client.name} - Influencer Marketing Report`;
    pptx.subject = "Campaign Performance Report";

    // Define colors
    const orange = "F97316";
    const darkGray = "1F2937";
    const lightGray = "6B7280";
    const green = "22C55E";

    // Slide 1: Title
    const slide1 = pptx.addSlide();
    slide1.addText(client.name, {
      x: 0.5,
      y: 2,
      w: "90%",
      h: 1,
      fontSize: 44,
      bold: true,
      color: darkGray,
      align: "center",
    });
    slide1.addText("Influencer Marketing Campaign", {
      x: 0.5,
      y: 3,
      w: "90%",
      h: 0.5,
      fontSize: 24,
      color: orange,
      align: "center",
    });
    slide1.addText(new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" }), {
      x: 0.5,
      y: 3.7,
      w: "90%",
      h: 0.4,
      fontSize: 16,
      color: lightGray,
      align: "center",
    });

    // Slide 2: Key Metrics
    const slide2 = pptx.addSlide();
    slide2.addText("Campaign Performance", {
      x: 0.5,
      y: 0.3,
      w: "90%",
      h: 0.7,
      fontSize: 32,
      bold: true,
      color: darkGray,
    });

    const metricsData = [
      { label: "Total Audience Reach", value: metrics.impressions.toLocaleString() },
      { label: "Total Views", value: metrics.totalViews.toLocaleString() },
      { label: "Total Engagement", value: metrics.totalEngagement.toLocaleString() },
      { label: "Live Influencers", value: filteredInfluencers.length.toString() },
    ];

    metricsData.forEach((metric, i) => {
      const col = i % 2;
      const row = Math.floor(i / 2);
      const x = 0.5 + col * 4.5;
      const y = 1.2 + row * 2;

      slide2.addShape("rect", {
        x,
        y,
        w: 4,
        h: 1.6,
        fill: { color: orange },
        shadow: { type: "outer", blur: 3, offset: 2, angle: 45, opacity: 0.3 },
      });
      slide2.addText(metric.label, {
        x,
        y: y + 0.2,
        w: 4,
        h: 0.4,
        fontSize: 14,
        color: "FFFFFF",
        align: "center",
      });
      slide2.addText(metric.value, {
        x,
        y: y + 0.6,
        w: 4,
        h: 0.7,
        fontSize: 28,
        bold: true,
        color: "FFFFFF",
        align: "center",
      });
    });

    // Slide 3: Performance vs Industry
    const slide3 = pptx.addSlide();
    slide3.addText("Performance vs Industry", {
      x: 0.5,
      y: 0.3,
      w: "90%",
      h: 0.7,
      fontSize: 32,
      bold: true,
      color: darkGray,
    });

    const benchmarkData = [
      {
        label: "Engagement Rate",
        value: `${metrics.engagementRate.toFixed(2)}%`,
        benchmark: formatBenchmarkValue("engagementRate"),
        comparison: engagementComparison,
      },
      {
        label: "Cost Per View",
        value: `£${metrics.costPerView.toFixed(2)}`,
        benchmark: formatBenchmarkValue("costPerView"),
        comparison: cpvComparison,
      },
      {
        label: "Cost Per Engagement",
        value: `£${metrics.costPerEngagement.toFixed(2)}`,
        benchmark: formatBenchmarkValue("costPerEngagement"),
        comparison: cpeComparison,
      },
    ];

    benchmarkData.forEach((item, i) => {
      const x = 0.5 + i * 3.2;

      slide3.addShape("rect", {
        x,
        y: 1.2,
        w: 2.9,
        h: 3,
        fill: { color: "F3F4F6" },
        line: { color: "E5E7EB", width: 1 },
      });
      slide3.addText(item.label, {
        x,
        y: 1.4,
        w: 2.9,
        h: 0.4,
        fontSize: 12,
        color: lightGray,
        align: "center",
      });
      slide3.addText(item.value, {
        x,
        y: 1.9,
        w: 2.9,
        h: 0.6,
        fontSize: 24,
        bold: true,
        color: darkGray,
        align: "center",
      });
      if (item.comparison?.isBetter) {
        slide3.addText(`↑ ${Math.round(item.comparison.percentageDiff)}% better`, {
          x,
          y: 2.6,
          w: 2.9,
          h: 0.4,
          fontSize: 14,
          color: green,
          align: "center",
        });
      }
      slide3.addText(`Industry avg: ${item.benchmark}`, {
        x,
        y: 3.1,
        w: 2.9,
        h: 0.3,
        fontSize: 10,
        color: lightGray,
        align: "center",
      });
    });

    // Slide 4: Top Performers
    const slide4 = pptx.addSlide();
    slide4.addText("Top Performers", {
      x: 0.5,
      y: 0.3,
      w: "90%",
      h: 0.7,
      fontSize: 32,
      bold: true,
      color: darkGray,
    });

    slide4.addText("Highest Engagement", {
      x: 0.5,
      y: 1.1,
      w: 4.5,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: orange,
    });

    topByEngagement.slice(0, 5).forEach((inf: any, i: number) => {
      slide4.addText(`#${i + 1}  @${inf.username}`, {
        x: 0.5,
        y: 1.6 + i * 0.6,
        w: 3,
        h: 0.4,
        fontSize: 12,
        color: darkGray,
      });
      slide4.addText(`${inf.totalEngagements.toLocaleString()} engagements`, {
        x: 3.5,
        y: 1.6 + i * 0.6,
        w: 1.5,
        h: 0.4,
        fontSize: 10,
        color: lightGray,
        align: "right",
      });
    });

    slide4.addText("Best Reach", {
      x: 5.2,
      y: 1.1,
      w: 4.5,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: orange,
    });

    topByReach.slice(0, 5).forEach((inf: any, i: number) => {
      slide4.addText(`#${i + 1}  @${inf.username}`, {
        x: 5.2,
        y: 1.6 + i * 0.6,
        w: 3,
        h: 0.4,
        fontSize: 12,
        color: darkGray,
      });
      slide4.addText(`${inf.postViews.toLocaleString()} views`, {
        x: 8.2,
        y: 1.6 + i * 0.6,
        w: 1.3,
        h: 0.4,
        fontSize: 10,
        color: lightGray,
        align: "right",
      });
    });

    // Slide 5: Content Performance
    const slide5 = pptx.addSlide();
    slide5.addText("Content Performance", {
      x: 0.5,
      y: 0.3,
      w: "90%",
      h: 0.7,
      fontSize: 32,
      bold: true,
      color: darkGray,
    });

    // Stories box
    slide5.addShape("rect", {
      x: 0.5,
      y: 1.2,
      w: 4.3,
      h: 2.8,
      fill: { color: "9333EA" },
    });
    slide5.addText("Instagram Stories", {
      x: 0.5,
      y: 1.4,
      w: 4.3,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: "FFFFFF",
      align: "center",
    });
    slide5.addText(metrics.storyViews.toLocaleString(), {
      x: 0.5,
      y: 2,
      w: 4.3,
      h: 0.6,
      fontSize: 28,
      bold: true,
      color: "FFFFFF",
      align: "center",
    });
    slide5.addText("Story Views", {
      x: 0.5,
      y: 2.6,
      w: 4.3,
      h: 0.3,
      fontSize: 12,
      color: "E9D5FF",
      align: "center",
    });
    slide5.addText(`${totalStories} stories posted`, {
      x: 0.5,
      y: 3.2,
      w: 4.3,
      h: 0.3,
      fontSize: 12,
      color: "E9D5FF",
      align: "center",
    });

    // Posts box
    slide5.addShape("rect", {
      x: 5.2,
      y: 1.2,
      w: 4.3,
      h: 2.8,
      fill: { color: "2563EB" },
    });
    slide5.addText("Posts & Reels", {
      x: 5.2,
      y: 1.4,
      w: 4.3,
      h: 0.4,
      fontSize: 16,
      bold: true,
      color: "FFFFFF",
      align: "center",
    });
    slide5.addText(metrics.postViews.toLocaleString(), {
      x: 5.2,
      y: 2,
      w: 4.3,
      h: 0.6,
      fontSize: 28,
      bold: true,
      color: "FFFFFF",
      align: "center",
    });
    slide5.addText("Post Views", {
      x: 5.2,
      y: 2.6,
      w: 4.3,
      h: 0.3,
      fontSize: 12,
      color: "BFDBFE",
      align: "center",
    });
    slide5.addText(`${totalPosts} posts live`, {
      x: 5.2,
      y: 3.2,
      w: 4.3,
      h: 0.3,
      fontSize: 12,
      color: "BFDBFE",
      align: "center",
    });

    // Slide 6: Summary
    const slide6 = pptx.addSlide();
    slide6.addText("Campaign Summary", {
      x: 0.5,
      y: 0.3,
      w: "90%",
      h: 0.7,
      fontSize: 32,
      bold: true,
      color: darkGray,
      align: "center",
    });

    const summaryData = [
      { label: "Influencers", value: filteredInfluencers.length.toString() },
      { label: "Total Views", value: metrics.totalViews.toLocaleString() },
      { label: "Engagements", value: metrics.totalEngagement.toLocaleString() },
      { label: "Audience Reached", value: totalFollowers.toLocaleString() },
    ];

    summaryData.forEach((item, i) => {
      const x = 0.5 + i * 2.4;
      slide6.addText(item.value, {
        x,
        y: 1.5,
        w: 2.2,
        h: 0.7,
        fontSize: 24,
        bold: true,
        color: orange,
        align: "center",
      });
      slide6.addText(item.label, {
        x,
        y: 2.2,
        w: 2.2,
        h: 0.4,
        fontSize: 12,
        color: lightGray,
        align: "center",
      });
    });

    slide6.addText("Powered by Bark Social", {
      x: 0.5,
      y: 4.5,
      w: "90%",
      h: 0.4,
      fontSize: 12,
      color: lightGray,
      align: "center",
    });

    // Generate the file
    const buffer = (await pptx.write({ outputType: "nodebuffer" })) as Buffer;

    // Return as downloadable file
    const filename = `${client.name.replace(/\s+/g, "-")}-Campaign-Report-${new Date().toISOString().split("T")[0]}.pptx`;

    // Convert Buffer to Uint8Array for NextResponse
    const uint8Array = new Uint8Array(buffer);

    return new NextResponse(uint8Array, {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        "Content-Disposition": `attachment; filename="${filename}"`,
      },
    });
  } catch (error: any) {
    console.error("Error generating PowerPoint:", error);
    return NextResponse.json({ error: "Failed to generate PowerPoint" }, { status: 500 });
  }
}
