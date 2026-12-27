import { ImageResponse } from "next/og";
import { getAllTopics, getTopicBySlug } from "@/lib/load-data";
import { CATEGORY_META } from "@/schema";

export async function generateStaticParams() {
  const topics = await getAllTopics();
  return topics.map((topic) => ({ slug: topic.slug }));
}

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = await getTopicBySlug(slug);

  if (!topic) {
    return new ImageResponse(
      (
        <div
          style={{
            height: "100%",
            width: "100%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "64px",
            backgroundColor: "#111113",
            color: "#f5f4f0",
            fontFamily: "sans-serif",
          }}
        >
          <div style={{ fontSize: 28, color: "#e04f3e", letterSpacing: 4 }}>
            REALITY — SURFACE VS. TRUTH
          </div>
          <div style={{ fontSize: 64, fontWeight: 700, marginTop: 20 }}>
            What You See vs. What It Costs
          </div>
        </div>
      ),
      size,
    );
  }

  const leadMetric = topic.metrics[0];
  const categoryLabel = CATEGORY_META[topic.category].label;

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#111113",
          color: "#f5f4f0",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 28,
                height: 28,
                display: "flex",
                border: "2px solid #f5f4f0",
              }}
            >
              <div style={{ width: "50%", height: "100%", backgroundColor: "#faf9f6" }} />
              <div style={{ width: "50%", height: "100%", backgroundColor: "#e04f3e" }} />
            </div>
            <span style={{ fontSize: 22, letterSpacing: 4, fontWeight: 700 }}>
              REALITY
            </span>
          </div>
          <span
            style={{
              fontSize: 18,
              color: "#eab308",
              border: "1px solid #2a2a31",
              padding: "6px 16px",
              borderRadius: 999,
            }}
          >
            {categoryLabel}
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", fontSize: 22, color: "#a1a1aa" }}>
            {`Everyday object: ${topic.everydayObject}`}
          </div>
          <div style={{ display: "flex", fontSize: 56, fontWeight: 700, lineHeight: 1.1 }}>
            {topic.title}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#d4d4d8", lineHeight: 1.35 }}>
            {topic.reality.headline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            borderTop: "1px solid #2a2a31",
            paddingTop: 28,
          }}
        >
          {leadMetric ? (
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span style={{ fontSize: 48, fontWeight: 700, color: "#e04f3e" }}>
                {leadMetric.value}
              </span>
              <span style={{ fontSize: 20, color: "#a1a1aa" }}>
                {leadMetric.label}
              </span>
            </div>
          ) : (
            <div style={{ display: "flex" }} />
          )}
          <div style={{ display: "flex", fontSize: 18, color: "#a1a1aa" }}>
            {`Primary open data · ${topic.citations.length} cited sources`}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
