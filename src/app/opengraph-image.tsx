import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Daylen Hicks — Software Engineer & AI Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 100px",
          backgroundColor: "#FAF9F6",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "40px",
          }}
        >
          <div
            style={{
              width: "24px",
              height: "2px",
              backgroundColor: "#1F3A8F",
            }}
          />
          <span
            style={{
              fontSize: "14px",
              fontWeight: 600,
              letterSpacing: "0.15em",
              textTransform: "uppercase" as const,
              color: "#1F3A8F",
            }}
          >
            Portfolio
          </span>
        </div>

        <h1
          style={{
            fontSize: "72px",
            fontWeight: 700,
            color: "#14161A",
            lineHeight: 1.1,
            margin: 0,
          }}
        >
          Daylen Hicks
        </h1>

        <p
          style={{
            fontSize: "36px",
            fontWeight: 500,
            color: "#1F3A8F",
            margin: "16px 0 0 0",
          }}
        >
          Software Engineer & AI Developer
        </p>

        <p
          style={{
            fontSize: "22px",
            color: "#5C6168",
            margin: "24px 0 0 0",
            maxWidth: "700px",
            lineHeight: 1.5,
          }}
        >
          Building full-stack apps and AI-powered solutions at NC A&T
        </p>

        <div
          style={{
            display: "flex",
            gap: "32px",
            marginTop: "48px",
            paddingTop: "32px",
            borderTop: "1px solid #DEDFE2",
          }}
        >
          {[
            { value: "1st", label: "HackNCAT 10.0" },
            { value: "500+", label: "I Got Next Users" },
            { value: "$10K", label: "HBCU Challenge Win" },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: "40px",
                  fontWeight: 900,
                  color: "transparent",
                  WebkitTextStroke: "2px #14161A",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  fontSize: "11px",
                  textTransform: "uppercase" as const,
                  letterSpacing: "0.15em",
                  color: "#5C6168",
                  marginTop: "4px",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            position: "absolute",
            bottom: "40px",
            right: "80px",
            fontSize: "16px",
            color: "#9298A0",
          }}
        >
          daylenhicks.com
        </div>
      </div>
    ),
    { ...size }
  );
}
