"use client";

import { useState } from "react";

export default function Home() {
  const [tv, setTv] = useState("");
  const [radio, setRadio] = useState("");
  const [newspaper, setNewspaper] = useState("");
  const [prediction, setPrediction] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const predictSales = async () => {
    if (!tv || !radio || !newspaper) {
      setError("Please enter all three advertising budgets.");
      setPrediction(null);
      return;
    }

    setLoading(true);
    setError("");
    setPrediction(null);

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          tv: Number(tv),
          radio: Number(radio),
          newspaper: Number(newspaper),
        }),
      });

      if (!response.ok) {
        throw new Error("Prediction failed");
      }

      const data = await response.json();
      setPrediction(data.prediction);
    } catch {
      setError("Unable to generate prediction. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(135deg, #f8fafc 0%, #eef2ff 50%, #ffffff 100%)",
        color: "#111827",
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
      }}
    >
      {/* NAVBAR */}
      <nav
        style={{
          maxWidth: "1180px",
          margin: "0 auto",
          padding: "22px 28px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "20px",
        }}
      >
        {/* LOGO */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "13px",
              background: "linear-gradient(135deg, #2563eb, #7c3aed)",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
            }}
          >
            AI
          </div>

          <div>
            <div style={{ fontWeight: 850, fontSize: "17px" }}>
              SalesPredict AI
            </div>

            <div style={{ fontSize: "11px", color: "#64748b" }}>
              Intelligent Sales Forecasting
            </div>
          </div>
        </div>

        {/* NAV LINKS */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <a
            href="#how-it-works"
            style={{
              textDecoration: "none",
              color: "#475569",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            How It Works
          </a>

          <a
            href="#technology"
            style={{
              textDecoration: "none",
              color: "#475569",
              fontSize: "14px",
              fontWeight: 600,
            }}
          >
            Technology
          </a>

          <a
            href="/login"
            style={{
              border: "1px solid #c7d2fe",
              background: "#ffffff",
              color: "#4338ca",
              padding: "10px 16px",
              borderRadius: "10px",
              fontWeight: 700,
              cursor: "pointer",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Sign In
          </a>

          <a
            href="/signup"
            style={{
              border: "none",
              background: "linear-gradient(90deg,#2563eb,#7c3aed)",
              color: "white",
              padding: "11px 17px",
              borderRadius: "10px",
              fontWeight: 700,
              cursor: "pointer",
              textDecoration: "none",
              fontSize: "14px",
            }}
          >
            Sign Up
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        style={{
          maxWidth: "1050px",
          margin: "0 auto",
          padding: "70px 28px 45px",
          textAlign: "center",
        }}
      >
        <div
          style={{
            display: "inline-block",
            padding: "8px 15px",
            borderRadius: "999px",
            background: "#eef2ff",
            color: "#4f46e5",
            border: "1px solid #c7d2fe",
            fontSize: "13px",
            fontWeight: 800,
            marginBottom: "18px",
          }}
        >
          ✦ MACHINE LEARNING POWERED
        </div>

        <h1
          style={{
            fontSize: "clamp(42px, 7vw, 70px)",
            lineHeight: 1.03,
            letterSpacing: "-3px",
            margin: "0 auto 22px",
            maxWidth: "850px",
            fontWeight: 900,
          }}
        >
          Predict Your Sales
          <br />

          <span
            style={{
              background: "linear-gradient(90deg,#2563eb,#7c3aed)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Before You Spend.
          </span>
        </h1>

        <p
          style={{
            maxWidth: "680px",
            margin: "0 auto",
            color: "#64748b",
            fontSize: "18px",
            lineHeight: 1.7,
          }}
        >
          A modern machine-learning application that estimates product sales
          from TV, Radio, and Newspaper advertising budgets.
        </p>
      </section>

      {/* PREDICTOR */}
      <section
        style={{
          maxWidth: "1050px",
          margin: "20px auto 80px",
          padding: "0 28px",
        }}
      >
        <div
          style={{
            background: "white",
            border: "1px solid #e2e8f0",
            borderRadius: "28px",
            overflow: "hidden",
            boxShadow: "0 25px 70px rgba(15,23,42,0.10)",
            display: "grid",
            gridTemplateColumns: "1fr 0.85fr",
          }}
        >
          {/* FORM */}
          <div style={{ padding: "42px" }}>
            <div style={{ marginBottom: "28px" }}>
              <div
                style={{
                  color: "#4f46e5",
                  fontSize: "12px",
                  fontWeight: 850,
                  letterSpacing: "1px",
                  textTransform: "uppercase",
                  marginBottom: "8px",
                }}
              >
                Sales Forecast
              </div>

              <h2
                style={{
                  margin: 0,
                  fontSize: "29px",
                  letterSpacing: "-1px",
                }}
              >
                Enter campaign data
              </h2>

              <p
                style={{
                  color: "#64748b",
                  lineHeight: 1.6,
                  marginTop: "9px",
                }}
              >
                Enter your advertising budgets and let the model estimate your
                expected sales.
              </p>
            </div>

            <label
              style={{
                display: "block",
                fontWeight: 750,
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              📺 TV Advertising Budget
            </label>

            <input
              type="number"
              min="0"
              value={tv}
              onChange={(e) => setTv(e.target.value)}
              placeholder="e.g. 100"
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "15px",
                border: "1px solid #dbe3ef",
                borderRadius: "12px",
                fontSize: "16px",
                marginBottom: "20px",
                background: "#f8fafc",
              }}
            />

            <label
              style={{
                display: "block",
                fontWeight: 750,
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              📻 Radio Advertising Budget
            </label>

            <input
              type="number"
              min="0"
              value={radio}
              onChange={(e) => setRadio(e.target.value)}
              placeholder="e.g. 20"
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "15px",
                border: "1px solid #dbe3ef",
                borderRadius: "12px",
                fontSize: "16px",
                marginBottom: "20px",
                background: "#f8fafc",
              }}
            />

            <label
              style={{
                display: "block",
                fontWeight: 750,
                fontSize: "14px",
                marginBottom: "8px",
              }}
            >
              📰 Newspaper Advertising Budget
            </label>

            <input
              type="number"
              min="0"
              value={newspaper}
              onChange={(e) => setNewspaper(e.target.value)}
              placeholder="e.g. 20"
              style={{
                width: "100%",
                boxSizing: "border-box",
                padding: "15px",
                border: "1px solid #dbe3ef",
                borderRadius: "12px",
                fontSize: "16px",
                marginBottom: "25px",
                background: "#f8fafc",
              }}
            />

            <button
              onClick={predictSales}
              disabled={loading}
              style={{
                width: "100%",
                padding: "16px",
                border: "none",
                borderRadius: "12px",
                background: loading
                  ? "#94a3b8"
                  : "linear-gradient(90deg,#2563eb,#7c3aed)",
                color: "white",
                fontSize: "16px",
                fontWeight: 800,
                cursor: loading ? "not-allowed" : "pointer",
              }}
            >
              {loading ? "Analyzing Campaign..." : "Predict Sales →"}
            </button>

            {error && (
              <p
                style={{
                  color: "#dc2626",
                  textAlign: "center",
                  marginTop: "15px",
                }}
              >
                {error}
              </p>
            )}
          </div>

          {/* RESULT */}
          <div
            style={{
              padding: "42px",
              background: "linear-gradient(145deg,#111827,#1e1b4b)",
              color: "white",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                color: "#a5b4fc",
                fontSize: "12px",
                fontWeight: 850,
                letterSpacing: "1px",
                marginBottom: "10px",
              }}
            >
              PREDICTION RESULT
            </div>

            <h2
              style={{
                fontSize: "30px",
                margin: "0 0 10px",
              }}
            >
              Estimated Sales
            </h2>

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: 1.6,
              }}
            >
              Your machine-learning model has analyzed the campaign data.
            </p>

            <div
              style={{
                marginTop: "20px",
                padding: "28px",
                borderRadius: "20px",
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
            >
              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "12px",
                  marginBottom: "8px",
                }}
              >
                PREDICTED SALES
              </div>

              <div
                style={{
                  fontSize: "48px",
                  fontWeight: 900,
                }}
              >
                {prediction !== null ? prediction.toFixed(2) : "--"}
              </div>

              <div
                style={{
                  color: "#a5b4fc",
                  fontSize: "13px",
                  marginTop: "7px",
                }}
              >
                Model-generated estimate
              </div>
            </div>

            <div
              style={{
                display: "flex",
                gap: "8px",
                flexWrap: "wrap",
                marginTop: "20px",
              }}
            >
              <span
                style={{
                  padding: "7px 11px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.08)",
                  fontSize: "12px",
                }}
              >
                Polynomial Regression
              </span>

              <span
                style={{
                  padding: "7px 11px",
                  borderRadius: "999px",
                  background: "rgba(255,255,255,0.08)",
                  fontSize: "12px",
                }}
              >
                ML Powered
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        style={{
          maxWidth: "1050px",
          margin: "0 auto",
          padding: "0 28px 80px",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: "35px" }}>
          <div
            style={{
              color: "#4f46e5",
              fontSize: "12px",
              fontWeight: 850,
              letterSpacing: "1px",
            }}
          >
            SIMPLE PROCESS
          </div>

          <h2
            style={{
              fontSize: "36px",
              margin: "8px 0",
            }}
          >
            How It Works
          </h2>

          <p style={{ color: "#64748b" }}>
            Three simple steps from advertising budget to sales forecast.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: "18px",
          }}
        >
          {[
            [
              "01",
              "Enter Your Budget",
              "Provide your planned TV, Radio and Newspaper advertising spend.",
            ],
            [
              "02",
              "Machine Learning",
              "The trained Polynomial Regression model processes your inputs.",
            ],
            [
              "03",
              "Get Your Forecast",
              "Receive an estimated sales result instantly.",
            ],
          ].map(([number, title, text]) => (
            <div
              key={number}
              style={{
                background: "white",
                border: "1px solid #e2e8f0",
                borderRadius: "18px",
                padding: "26px",
              }}
            >
              <div
                style={{
                  width: "42px",
                  height: "42px",
                  borderRadius: "11px",
                  background: "#eef2ff",
                  color: "#4f46e5",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  marginBottom: "18px",
                }}
              >
                {number}
              </div>

              <h3 style={{ margin: "0 0 9px" }}>{title}</h3>

              <p
                style={{
                  color: "#64748b",
                  lineHeight: 1.6,
                  margin: 0,
                  fontSize: "14px",
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TECHNOLOGY */}
      <section
        id="technology"
        style={{
          background: "#111827",
          color: "white",
          padding: "75px 28px",
        }}
      >
        <div
          style={{
            maxWidth: "1050px",
            margin: "0 auto",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div
              style={{
                color: "#a5b4fc",
                fontSize: "12px",
                fontWeight: 850,
                letterSpacing: "1px",
              }}
            >
              TECHNOLOGY STACK
            </div>

            <h2
              style={{
                fontSize: "36px",
                margin: "8px 0",
              }}
            >
              Built With Modern Technology
            </h2>

            <p style={{ color: "#94a3b8" }}>
              A complete machine-learning web application.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5,1fr)",
              gap: "14px",
            }}
          >
            {[
              ["Python", "ML & Data"],
              ["scikit-learn", "Regression"],
              ["Flask", "API"],
              ["Next.js", "Frontend"],
              ["TypeScript", "Interface"],
            ].map(([name, description]) => (
              <div
                key={name}
                style={{
                  padding: "22px 15px",
                  borderRadius: "15px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.09)",
                  textAlign: "center",
                }}
              >
                <div style={{ fontWeight: 800 }}>{name}</div>

                <div
                  style={{
                    color: "#94a3b8",
                    fontSize: "12px",
                    marginTop: "6px",
                  }}
                >
                  {description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODEL */}
      <section
        style={{
          maxWidth: "1050px",
          margin: "0 auto",
          padding: "80px 28px",
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg,#eef2ff,#f5f3ff)",
            border: "1px solid #ddd6fe",
            borderRadius: "24px",
            padding: "40px",
          }}
        >
          <div
            style={{
              color: "#4f46e5",
              fontWeight: 850,
              fontSize: "12px",
              letterSpacing: "1px",
            }}
          >
            ABOUT THE MODEL
          </div>

          <h2
            style={{
              fontSize: "32px",
              margin: "10px 0",
            }}
          >
            Polynomial Regression
          </h2>

          <p
            style={{
              maxWidth: "750px",
              color: "#475569",
              lineHeight: 1.7,
            }}
          >
            This application uses a trained Polynomial Regression model to
            estimate sales based on advertising budgets across three channels:
            TV, Radio and Newspaper.
          </p>

          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              marginTop: "25px",
            }}
          >
            {["3 Input Features", "Sales Prediction", "Machine Learning"].map(
              (item) => (
                <span
                  key={item}
                  style={{
                    padding: "9px 14px",
                    borderRadius: "999px",
                    background: "white",
                    border: "1px solid #ddd6fe",
                    color: "#4338ca",
                    fontSize: "13px",
                    fontWeight: 700,
                  }}
                >
                  ✓ {item}
                </span>
              )
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          borderTop: "1px solid #e2e8f0",
          background: "white",
          padding: "30px 28px",
          textAlign: "center",
          color: "#64748b",
          fontSize: "13px",
        }}
      >
        <strong style={{ color: "#111827" }}>SalesPredict AI</strong>

        <div style={{ marginTop: "6px" }}>
          Machine Learning Sales Forecasting Application
        </div>

        <div
          style={{
            marginTop: "8px",
            color: "#94a3b8",
          }}
        >
          Built with Next.js • Flask • Python • scikit-learn
        </div>
      </footer>
    </main>
  );
}