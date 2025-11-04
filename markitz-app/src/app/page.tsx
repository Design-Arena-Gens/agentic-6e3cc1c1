import Link from "next/link";
import styles from "./page.module.css";

const highlights = [
  { label: "Campaigns launched", value: "420+" },
  { label: "Avg. ROI", value: "312%" },
  { label: "Brands scaled", value: "110" },
];

const services = [
  "Full-funnel launch strategy",
  "Social-first storytelling",
  "Paid media engineered for scale",
  "Conversion design & CRO ops",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <div className={styles.card}>
        <span className={styles.backdrop} aria-hidden />
        <div className={styles.header}>
          <span className={styles.tag}>Markitz Media</span>
          <h1>
            Ignite demand.
            <span className={styles.titleAccent}> Dominate feeds.</span>
          </h1>
          <p>
            We pair culture-shaping creative with ruthless performance science so your
            brand becomes the one everyone saves, shares, and buys from.
          </p>
          <span className={styles.badge}>Trusted growth partner since 2013</span>
        </div>

        <div className={styles.metrics}>
          {highlights.map((stat) => (
            <div key={stat.label} className={styles.metric}>
              <span className={styles.metricValue}>{stat.value}</span>
              <span className={styles.metricLabel}>{stat.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.services}>
          {services.map((service) => (
            <div key={service} className={styles.serviceChip}>
              <span className={styles.spark} aria-hidden />
              {service}
            </div>
          ))}
        </div>

        <div className={styles.ctaRow}>
          <Link className={styles.ctaButton} href="#schedule" scroll={false}>
            Launch a campaign
          </Link>
          <span className={styles.ctaNote}>Book a 20-minute blueprint call</span>
        </div>

        <div className={styles.ticker}>
          <div className={styles.tickerTrack}>
            {["Paid Social", "Brand Strategy", "Influencer Ops", "Conversion Labs"].map(
              (item) => (
                <span key={item} className={styles.tickerItem}>
                  {item}
                </span>
              ),
            )}
            {["Paid Social", "Brand Strategy", "Influencer Ops", "Conversion Labs"].map(
              (item, index) => (
                <span key={`repeat-${item}-${index}`} className={styles.tickerItem}>
                  {item}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
