import { describe, expect, it } from "vitest";
import { certificates } from "../components/portfolio/Certifications";

describe("featured certifications", () => {
  it("keeps Power BI first and Azure Data Fundamentals second with its requested details", () => {
    const featured = certificates.filter((certificate) => certificate.featured);
    expect(featured.map((certificate) => certificate.title)).toEqual([
      "Microsoft Certified: Power BI Data Analyst Associate",
      "Microsoft Certified: Azure Data Fundamentals",
    ]);

    expect(featured[1]).toMatchObject({
      issuer: "Microsoft · DP-900",
      date: "Nov 2026",
      verify:
        "https://learn.microsoft.com/en-us/users/khaleilaya51301903-0899/credentials/certification/azure-data-fundamentals?tab=credentials-tab",
      description:
        "Microsoft's official credential validating foundational knowledge of core data concepts, relational and non-relational data, and analytics workloads on Microsoft Azure.",
      featuredTags: ["Azure Data Services", "Core Data Concepts", "Data Analytics Workloads"],
      certificatePdf: "/microsoft-azure-data-fundamentals.pdf",
    });
  });
});