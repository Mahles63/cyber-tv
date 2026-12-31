"use client";

import { useMemo, useState } from "react";

type Article = {
  id: number;
  title: string;
  headline: string;
  description: string;
  category: string;
  tags: string[];
  accent: "purple" | "orange";
};

const categories = [
  "All",
  "Cybersecurity",
  "AI",
  "Cloud",
  "IoT",
  "Zero Trust",
  "Emerging Tech",
  "Vulnerabilities",
];

const articles: Article[] = [
  {
    id: 1,
    title: "THE NEXT TECH ATTACK SURFACE",
    headline:
      "The Next Tech Attack Surface: Emerging Technologies and Cybersecurity Risks",
    description:
      "An exploration of how emerging technologies introduce new trust boundaries, data flows and security considerations.",
    category: "Emerging Tech",
    tags: [
      "AI Agents",
      "Wi-Fi 7",
      "Passkeys",
      "Edge AI",
      "Quantum",
    ],
    accent: "purple",
  },
  {
    id: 2,
    title: "AI AGENTS CAN ACT",
    headline:
      "AI Agents Are Becoming Operators: Understanding the Security Boundary",
    description:
      "Identity, tool permissions, data access, memory and prompt injection examined through a practical security perspective.",
    category: "AI",
    tags: ["Prompt Injection", "Tool Permissions"],
    accent: "purple",
  },
  {
    id: 3,
    title: "WI-FI 7 ATTACK SURFACE",
    headline:
      "Wi-Fi 7: Faster Networks and Emerging Security Considerations",
    description:
      "Exploring multi-link connectivity, device onboarding and security challenges in modern wireless environments.",
    category: "IoT",
    tags: ["Wireless", "Connectivity"],
    accent: "orange",
  },
  {
    id: 4,
    title: "PASSKEYS VS ACCOUNT TAKEOVER",
    headline:
      "Passkeys Change Authentication, but Account Recovery Still Matters",
    description:
      "Understanding phishing resistance, account recovery, device loss and session security.",
    category: "Zero Trust",
    tags: ["Authentication", "Identity"],
    accent: "purple",
  },
  {
    id: 5,
    title: "EDGE AI EVERYWHERE",
    headline:
      "Edge AI Devices: Security Challenges Beyond the Cloud",
    description:
      "Firmware integrity, exposed inference endpoints, model protection and physical access considerations.",
    category: "Cybersecurity",
    tags: ["Firmware", "Model Security"],
    accent: "orange",
  },
];

const risks = [
  {
    title: "AI Agents",
    description:
      "Excessive agency, prompt injection, unsafe tool calls and overprivileged identities.",
    color: "red",
  },
  {
    title: "Connected Devices",
    description:
      "Long-lived firmware, weak onboarding, exposed management interfaces and supply-chain dependencies.",
    color: "yellow",
  },
  {
    title: "Cloud & Data",
    description:
      "Identity sprawl, API authorization gaps, misconfiguration and third-party integrations.",
    color: "red",
  },
  {
    title: "Post-Quantum Transition",
    description:
      "Cryptographic agility, legacy algorithms, certificate inventories and sensitive data.",
    color: "green",
  },
];

function Thumbnail({
  article,
  featured = false,
}: {
  article: Article;
  featured?: boolean;
}) {
  return (
    <div className={`thumb ${article.accent}`}>
      <div className="grid" />
      <div className="orb" />
      <div className="orb2" />

      <h2>{article.title}</h2>

      <div className="tech">
        {article.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>

      {featured && (
        <span className="content-label">
          Technology Briefing
        </span>
      )}
    </div>
  );
}

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const filteredArticles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        category === "All" ||
        article.category === category ||
        (
          category === "Vulnerabilities" &&
          article.tags.some((tag) =>
            tag.toLowerCase().includes("security")
          )
        );

      const searchableText = [
        article.title,
        article.headline,
        article.description,
        article.category,
        ...article.tags,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        (!query || searchableText.includes(query))
      );
    });
  }, [category, search]);

  const featured = filteredArticles[0];
  const remaining = filteredArticles.slice(1);

  return (
    <>
      <header className="header">
        <div className="logo">
          <span>▶</span>
          CyberTechnology <small>TV</small>
        </div>

        <form
          className="search"
          onSubmit={(event) => event.preventDefault()}
          role="search"
        >
          <input
            type="search"
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            placeholder="Search cybersecurity intelligence..."
            aria-label="Search cybersecurity content"
          />

          <button type="submit" aria-label="Search">
            ⌕
          </button>
        </form>

        <div className="avatar" aria-hidden="true" />
      </header>

      <nav className="nav" aria-label="Content categories">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={`pill ${
              category === item ? "active" : ""
            }`}
            onClick={() => setCategory(item)}
            aria-pressed={category === item}
          >
            {item}
          </button>
        ))}
      </nav>

      <main className="content">
        <div className="intro">
          <p className="eyebrow">
            CYBERTECHNOLOGY TV
          </p>

                  <h1>
            Technology explained through a security lens.
          </h1>

          <p>
            Exploring cybersecurity, emerging technologies,
            digital threats and the security challenges
            shaping our connected world.
          </p>
        </div>

        <div className="status-banner">
          <strong>Development Preview</strong>
          <span>
            Editorial topics are demonstrations.
            Automated cybersecurity news integration is
            currently under development.
          </span>
        </div>

        {featured ? (
          <>
            <section className="result">
              <Thumbnail article={featured} featured />

              <div className="featured-details">
                <p className="eyebrow">{featured.category}</p>

                <h2 className="title">
                  {featured.headline}
                </h2>

                <div className="channel">
                  <i />
                  <b>CyberTechnology TV</b>
                </div>

                <p className="desc">
                  {featured.description}
                </p>

                <div className="tags">
                  {featured.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </section>

            {remaining.length > 0 && (
              <section className="sidegrid">
                {remaining.map((article) => (
                  <article className="mini" key={article.id}>
                    <Thumbnail article={article} />

                    <div>
                      <p className="eyebrow">
                        {article.category}
                      </p>

                      <h3 className="title">
                        {article.headline}
                      </h3>

                      <p className="desc">
                        {article.description}
                      </p>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </>
        ) : (
          <div className="empty-state" role="status">
            <h2>No matching content</h2>

            <p>
              Try another search term or category.
            </p>

            <button
              type="button"
              className="pill active"
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
            >
              Clear filters
            </button>
          </div>
        )}

        <section className="section">
          <h2>Security Areas Under Investigation</h2>

          <div className="riskbar">
            {risks.map((risk) => (
              <article className="risk" key={risk.title}>
                <strong className={risk.color}>
                  {risk.title}
                </strong>

                <p>{risk.description}</p>
              </article>
            ))}
          </div>
        </section>

        <footer className="footer">
          <p>CyberTechnology TV</p>

          <p>
            Global Cybersecurity Intelligence.
            Explained for Everyone.
          </p>

          <small>
            Independent development project by Mahles63.
          </small>
        </footer>
      </main>
    </>
  );
}