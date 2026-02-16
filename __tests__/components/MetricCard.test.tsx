import { render, screen } from "@testing-library/react";
import MetricCard from "@/components/MetricCard";

describe("MetricCard", () => {
  it("should render the title correctly", () => {
    render(<MetricCard title="Total Posts" value="1,234" />);
    expect(screen.getByText("Total Posts")).toBeInTheDocument();
  });

  it("should render the value correctly", () => {
    render(<MetricCard title="Total Posts" value="1,234" />);
    expect(screen.getByText("1,234")).toBeInTheDocument();
  });

  it("should render numeric value with locale formatting", () => {
    render(<MetricCard title="Total Posts" value={1234} />);
    expect(screen.getByText("1,234")).toBeInTheDocument();
  });

  it("should format percentage values correctly", () => {
    render(<MetricCard title="Engagement Rate" value={5.67} format="percentage" />);
    expect(screen.getByText("5.67%")).toBeInTheDocument();
  });

  it("should format currency values correctly", () => {
    render(<MetricCard title="Cost" value={10.5} format="currency" />);
    expect(screen.getByText("£10.50")).toBeInTheDocument();
  });

  it("should display benchmark comparison when value is better than average", () => {
    render(
      <MetricCard
        title="Engagement Rate"
        value={5.0}
        format="percentage"
        benchmarkKey="engagementRate"
      />
    );
    // Should show "vs Avg" text when better than average
    expect(screen.getByText("vs Avg")).toBeInTheDocument();
  });
});
