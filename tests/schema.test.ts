import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  ContentWarningSchema,
  NormalizedDatasetSchema,
  type Topic,
  TopicSchema,
} from "../src/schema/index.js";

function makeValidTopic(): Topic {
  return {
    slug: "sample-topic",
    title: "Sample Everyday Item",
    everydayObject: "A common everyday consumer item",
    category: "food" as const,
    tags: ["sample"],
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    contentWarning: {
      required: false,
      severity: "none" as const,
      blurMediaByDefault: false,
    },
    surface: {
      headline: "Looks harmless on the shelf",
      summary: "Everyday marketing frames this product as clean, simple, and consequence-free.",
      commonPerceptions: [
        "Most shoppers assume low impact.",
        "Packaging highlights idealized imagery.",
      ],
    },
    reality: {
      headline: "Documented supply-chain impacts stay hidden",
      summary: "Independent reports document significant hidden costs across production and disposal.",
      keyFacts: [
        { statement: "Primary data documents measurable upstream harm.", citationId: "src-1" },
        { statement: "Secondary indicators confirm systemic scale.", citationId: "src-1" },
      ],
    },
    metrics: [
      {
        id: "metric-one",
        label: "Metric One",
        value: "50%",
        context: "Share documented by primary open dataset.",
        citationId: "src-1",
      },
      {
        id: "metric-two",
        label: "Metric Two",
        value: "10M",
        context: "Annual global volume in latest reported year.",
        citationId: "src-1",
      },
    ],
    supplyChain: [
      {
        order: 1,
        stage: "Extraction",
        whatHappens: "Raw inputs are extracted or farmed at industrial scale.",
        hiddenCost: "High environmental and welfare impact at origin.",
        citationId: "src-1",
      },
      {
        order: 2,
        stage: "Processing",
        whatHappens: "Materials are refined and assembled into finished goods.",
        hiddenCost: "Opaque lower-tier labor and pollution risks.",
        citationId: "src-1",
      },
      {
        order: 3,
        stage: "Retail & Waste",
        whatHappens: "Goods are packaged, sold cheaply, and quickly discarded.",
        hiddenCost: "Low end-of-life recovery leaves persistent waste.",
        citationId: "src-1",
      },
    ],
    charts: [
      {
        datasetId: "sample-dataset",
        title: "Sample Trend Over Time",
        subtitle: "Tracks global growth across reported years.",
        recommendedChart: "line" as const,
        defaultEntities: ["World"],
        seriesKeys: ["value"],
      },
    ],
    alternatives: [
      {
        title: "Reduce repeat consumption",
        description: "Choose durable or lower-impact alternatives where accessible.",
        impactLevel: "individual" as const,
      },
      {
        title: "Support transparency standards",
        description: "Back open supply-chain disclosure and enforceable protections.",
        impactLevel: "systemic" as const,
      },
    ],
    citations: [
      {
        id: "src-1",
        title: "Primary Open Dataset Report",
        publisher: "Example Open Research Org",
        year: 2025,
        url: "https://example.org/report",
        license: "CC-BY-4.0" as const,
        accessedAt: "2026-12-27",
      },
    ],
  };
}

describe("schema validation rules", () => {
  it("accepts a well-formed topic", () => {
    const result = TopicSchema.safeParse(makeValidTopic());
    assert.equal(result.success, true);
  });

  it("rejects dangling citationId references", () => {
    const topic = makeValidTopic();
    topic.metrics[0]!.citationId = "missing-citation";
    const result = TopicSchema.safeParse(topic);
    assert.equal(result.success, false);
  });

  it("rejects non-sequential supply chain ordering", () => {
    const topic = makeValidTopic();
    topic.supplyChain[1]!.order = 5;
    const result = TopicSchema.safeParse(topic);
    assert.equal(result.success, false);
  });

  it("requires content warning and blur when reality media is graphic", () => {
    const topic = makeValidTopic();
    topic.reality = {
      ...topic.reality,
      media: {
        url: "https://example.org/photo.jpg",
        alt: "Investigative photograph inside facility",
        credit: "Photographer / Archive",
        license: "CC-BY-4.0" as const,
        isGraphic: true,
      },
    };
    const result = TopicSchema.safeParse(topic);
    assert.equal(result.success, false);
  });

  it("requires severity and label when contentWarning.required is true", () => {
    const result = ContentWarningSchema.safeParse({
      required: true,
      severity: "none",
      blurMediaByDefault: true,
    });
    assert.equal(result.success, false);
  });

  it("rejects dataset records containing undeclared series keys", () => {
    const result = NormalizedDatasetSchema.safeParse({
      id: "bad-dataset",
      title: "Bad Dataset",
      description: "Contains an undeclared metric key in a record.",
      category: "tech",
      provenance: {
        provider: "our-world-in-data",
        sourceUrl: "https://ourworldindata.org/grapher/example",
        dataUrl: "https://ourworldindata.org/grapher/example.csv",
        attribution: "Example Attribution",
        license: "CC-BY-4.0",
        fetchedAt: "2026-12-27T00:00:00.000Z",
      },
      yearRange: { min: 2020, max: 2020 },
      entities: ["World"],
      series: [{ key: "declared", label: "Declared", unit: "%" }],
      records: [
        {
          entity: "World",
          code: "OWID_WRL",
          year: 2020,
          values: { undeclared: 12 },
        },
      ],
    });
    assert.equal(result.success, false);
  });
});
