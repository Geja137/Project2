import React from "react";
import styles from "./styles/AboutUsSection.module.css";
import ArrowRightIcon from "./ArrowRightIcon"; // SVG icon component

export default function AboutUsSection() {
  return (
    <section id="about-us" className={styles.aboutSection}>
      <div className={styles.imageContainer}>
        <div className={styles.gradientCircle}></div>
        {/* 3D IMAGESSSSSS */}
      </div>

      <div className={styles.textContent}>
        <p className={styles.subtitle}>ABOUT US</p>

        <h2 className={styles.title}>
          Benefit From Our Online Learning Expertise Earn{" "}
          <span className={styles.gradientText}>Professional</span>
        </h2>

        <p className={styles.description}>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore.
        </p>

        <div className={styles.columns}>
          <div className={styles.column}>
            <p className={styles.columnTitle}>OUR MISSION:</p>
            <p className={styles.columnText}>
              Suspendisse ultrice gravida dictum fusce placerat ultricies
              integer quis auctor elit sed vulputate mi sit.
            </p>
          </div>
          <div className={styles.column}>
            <p className={styles.columnTitle}>OUR VISSION:</p>
            <p className={styles.columnText}>
              Suspendisse ultrice gravida dictum fusce placerat ultricies
              integer quis auctor elit sed vulputate mi sit.
            </p>
          </div>
        </div>

        <button className={styles.ctaButton}>
          Admission Open <ArrowRightIcon className={styles.icon} />
        </button>
      </div>
    </section>
  );
}
