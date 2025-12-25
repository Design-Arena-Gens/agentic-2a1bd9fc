"use client";

import { FormEvent, useMemo, useState } from "react";
import { generateViralPlan, ViralPlan } from "@/lib/viralGenerator";
import styles from "./ViralPlanner.module.css";

const DEFAULT_CATEGORY = "Fitness";

const copyToClipboard = async (content: string) => {
  try {
    await navigator.clipboard.writeText(content);
  } catch {
    // Best-effort copy. Ignore failures (e.g. unsupported browser permissions).
  }
};

const ActionButton = ({
  label,
  onClick,
  title,
}: {
  label: string;
  onClick: () => void;
  title: string;
}) => (
  <button type="button" className={styles.actionButton} onClick={onClick} title={title}>
    {label}
  </button>
);

const ResultHeader = ({ plan }: { plan: ViralPlan }) => (
  <header className={styles.resultHeader}>
    <div className={styles.resultHeaderTop}>
      <div>
        <p className={styles.resultLabel}>Auto Viral Blueprint</p>
        <h1 className={styles.resultTitle}>
          {plan.category} • {plan.script.totalDuration}s reel architecture
        </h1>
      </div>
      <div className={styles.resultActions}>
        <ActionButton
          label="Copy Captions"
          title="Copy captions to clipboard"
          onClick={() => copyToClipboard(plan.captions.join("\n\n"))}
        />
        <ActionButton
          label="Copy Hashtags"
          title="Copy hashtags to clipboard"
          onClick={() => copyToClipboard(plan.hashtags.join(" "))}
        />
        <ActionButton
          label="Copy Script"
          title="Copy narrated script"
          onClick={() =>
            copyToClipboard(plan.script.segments.map((segment) => segment.text).join(" "))
          }
        />
      </div>
    </div>
    <div className={styles.resultQuickStats}>
      <div>
        <p>Prime Drop</p>
        <strong>{plan.optimalPostTime}</strong>
      </div>
      <div>
        <p>Top Viral Title</p>
        <strong>{plan.viralTitles[0]}</strong>
      </div>
      <div>
        <p>Hot Keywords</p>
        <strong>{plan.keywords.slice(0, 4).join(" • ")}</strong>
      </div>
    </div>
  </header>
);

const StructuredTable = ({
  headers,
  rows,
}: {
  headers: string[];
  rows: (string | number)[][];
}) => (
  <div className={styles.table}>
    <div className={styles.tableHeader}>
      {headers.map((header) => (
        <div key={header}>{header}</div>
      ))}
    </div>
    <div className={styles.tableBody}>
      {rows.map((row, index) => (
        <div key={index} className={styles.tableRow}>
          {row.map((cell, cellIndex) => (
            <div key={cellIndex} data-label={headers[cellIndex]}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export const ViralPlanner = () => {
  const [category, setCategory] = useState(DEFAULT_CATEGORY);
  const [plan, setPlan] = useState<ViralPlan | null>(generateViralPlan(DEFAULT_CATEGORY));
  const [isGenerating, setIsGenerating] = useState(false);

  const subtitleBlob = useMemo(
    () =>
      plan
        ? plan.subtitles.map((line) => `${line.start} ${line.text}`).join("\n")
        : "",
    [plan],
  );

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const inputCategory = (form.get("category") as string) ?? "";
    setIsGenerating(true);
    requestAnimationFrame(() => {
      setPlan(generateViralPlan(inputCategory));
      setIsGenerating(false);
    });
  };

  return (
    <div className={styles.wrapper}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.inputCluster}>
          <label className={styles.formLabel} htmlFor="category">
            Category signal
          </label>
          <input
            id="category"
            name="category"
            required
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            placeholder="e.g. Fitness, Finance, Beauty, Mindset"
            className={styles.input}
          />
        </div>
        <button type="submit" className={styles.submitButton} disabled={isGenerating}>
          {isGenerating ? "Generating…" : "Generate Viral Playbook"}
        </button>
        <p className={styles.formNote}>
          Instantly spin up a 12–25 second short-form blueprint engineered for retention, emotional
          pull, and share velocity across Instagram Reels, YouTube Shorts, and TikTok.
        </p>
      </form>

      {plan && (
        <div className={styles.results}>
          <ResultHeader plan={plan} />

          <section className={styles.section}>
            <div className={styles.sectionTitle}>
              <span />
              <h2>Trending Topic Radar</h2>
            </div>
            <div className={styles.trendingGrid}>
              {plan.trendingTopics.map((topic, index) => (
                <article key={topic.title} className={styles.trendingCard}>
                  <p className={styles.trendBadge}>Trend {index + 1}</p>
                  <h3>{topic.title}</h3>
                  <p className={styles.trendAngle}>{topic.angle}</p>
                  <p className={styles.trendTrigger}>Viral trigger: {topic.viralityTrigger}</p>
                </article>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>
              <span />
              <h2>Script Architecture (12–25s)</h2>
            </div>
            <StructuredTable
              headers={["Beat", "Narration", "Duration", "Intent"]}
              rows={plan.script.segments.map((segment) => [
                segment.label,
                segment.text,
                `${segment.duration}s`,
                segment.label === "Hook"
                  ? "Pattern interrupt + irresistible promise"
                  : segment.label === "Curiosity"
                  ? "Open curiosity loop with proof"
                  : segment.label === "Emotion"
                  ? "Hit a raw feeling to bond instantly"
                  : segment.label === "Ending"
                  ? "Hard CTA to save/share/comment"
                  : "Deliver twist + micro-action viewer can execute fast",
              ])}
            />
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>
              <span />
              <h2>Voiceover Blueprint</h2>
            </div>
            <div className={styles.voiceGrid}>
              <div className={styles.voiceCard}>
                <h3>Energy & Delivery</h3>
                <p className={styles.voiceBody}>
                  Voice: {plan.voiceNarration.recommendedVoice}
                </p>
                <p className={styles.voiceBody}>Pacing: {plan.voiceNarration.pacing}</p>
                <ul className={styles.voiceList}>
                  {plan.voiceNarration.guidance.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className={styles.voiceCard}>
                <h3>Timestamped Read</h3>
                <ul className={styles.voiceList}>
                  {plan.voiceNarration.segments.map((segment) => (
                    <li key={segment.timestamp}>
                      <strong>{segment.timestamp}</strong> {segment.text}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>
              <span />
              <h2>Visual & Editing Direction</h2>
            </div>
            <div className={styles.visualGrid}>
              <div className={styles.visualColumn}>
                <h3>Scene by Scene Visuals</h3>
                <ul>
                  {plan.visualPlan.map((visual, index) => (
                    <li key={visual.line}>
                      <strong>Scene {index + 1}.</strong> {visual.visualIdea}
                    </li>
                  ))}
                </ul>
              </div>
              <div className={styles.visualColumn}>
                <h3>Editing Beats</h3>
                <ul>
                  {plan.editingPlan.map((beat) => (
                    <li key={beat.timestamp}>
                      <strong>{beat.timestamp}.</strong> {beat.actions}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>
              <span />
              <h2>Word-by-Word Captions</h2>
            </div>
            <div className={styles.subtitleBox}>
              <p className={styles.subtitleHint}>
                Paste directly into Descript, CapCut, or After Effects for perfectly timed kinetic
                captions.
              </p>
              <textarea value={subtitleBlob} readOnly className={styles.subtitleArea} />
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>
              <span />
              <h2>Publishing Stack</h2>
            </div>
            <div className={styles.publishGrid}>
              <div>
                <h3>Viral Titles</h3>
                <ul>
                  {plan.viralTitles.map((title) => (
                    <li key={title}>{title}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Captions</h3>
                <ul>
                  {plan.captions.map((caption) => (
                    <li key={caption}>{caption}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>Auto Replies</h3>
                <ul>
                  {plan.autoReplies.map((reply) => (
                    <li key={reply}>{reply}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className={styles.publishExtras}>
              <div>
                <h3>Hashtags</h3>
                <p>{plan.hashtags.join(" ")}</p>
              </div>
              <div>
                <h3>Thumbnail Prompt</h3>
                <p>{plan.thumbnailPrompt}</p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className={styles.sectionTitle}>
              <span />
              <h2>Keyword Heat Map</h2>
            </div>
            <div className={styles.keywordList}>
              {plan.keywords.map((keyword) => (
                <span key={keyword}>{keyword}</span>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
