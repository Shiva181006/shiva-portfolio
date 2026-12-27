import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { personalInfo } from "@/data/personal";
import { SceneFallback } from "@/components/three/SceneFallback";

describe("portfolio centralized data integrity", () => {
  it("features DocuCheck as the primary featured project", () => {
    const featured = projects.filter((p) => p.featured);
    expect(featured).toHaveLength(1);
    expect(featured[0]?.name).toBe("DocuCheck");
    expect(featured[0]?.technologies).toContain("Gemini API");
  });

  it("includes all 7 required skill categories with no empty lists", () => {
    expect(skillCategories).toHaveLength(7);
    skillCategories.forEach((cat) => {
      expect(cat.skills.length).toBeGreaterThan(0);
    });
  });

  it("uses verified resume positioning and 200+ LeetCode stat", () => {
    expect(personalInfo.name).toBe("Shiva Kasaudhan");
    expect(personalInfo.heroHeading).toBe(
      "Engineering Intelligent Digital Experiences.",
    );
    const dsa = personalInfo.highlights.find((h) => h.label === "DSA Solved");
    expect(dsa?.value).toBe("200+");
  });
});

describe("SceneFallback", () => {
  it("renders accessible static fallback markup", () => {
    render(<SceneFallback />);
    expect(
      screen.getByRole("img", {
        name: /interactive 3d terminal glass cube/i,
      }),
    ).toBeInTheDocument();
  });
});
