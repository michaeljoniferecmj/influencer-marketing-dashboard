import { cn } from "@/lib/utils";

describe("Utils", () => {
  describe("cn (className merger)", () => {
    it("should merge class names correctly", () => {
      const result = cn("text-red-500", "bg-blue-500");
      expect(result).toContain("text-red-500");
      expect(result).toContain("bg-blue-500");
    });

    it("should handle conditional classes", () => {
      const isActive = true;
      const result = cn("base-class", isActive && "active-class");
      expect(result).toContain("base-class");
      expect(result).toContain("active-class");
    });

    it("should filter out falsy values", () => {
      const result = cn("text-red-500", false, null, undefined, "bg-blue-500");
      expect(result).toContain("text-red-500");
      expect(result).toContain("bg-blue-500");
      expect(result).not.toContain("false");
      expect(result).not.toContain("null");
    });

    it("should override conflicting Tailwind classes", () => {
      const result = cn("text-red-500", "text-blue-500");
      // twMerge should keep only the last color
      expect(result).toBe("text-blue-500");
    });
  });
});
