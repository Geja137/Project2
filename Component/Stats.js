import React from "react";
import styles from "./styles/Stats.module.css";

// Import your actual icon images
import trainedIcon from "./asserts/trained.svg";
import classesIcon from "./asserts/classes.svg";
import satisfactionIcon from "./asserts/satisfaction.svg";
import communityIcon from "./asserts/community.svg";

const statsData = [
  { icon: trainedIcon, number: "15K+", label: "Successfully Trained" },
  { icon: classesIcon, number: "97K+", label: "Classes Completed" },
  { icon: satisfactionIcon, number: "102K+", label: "Satisfaction Rate" },
  { icon: communityIcon, number: "3K+", label: "Students Community" },
];

const Stats = () => {
  return (
    <section className={styles.statsSection}>
      <div className={styles.statsWrapper}>
        {statsData.map(({ icon, number, label }, idx) => (
          <div key={idx} className={styles.statItem}>
            <div className={styles.iconWrapper}>
              <img src={icon} alt={label} className={styles.iconImg} />
            </div>
            <div className={styles.textWrapper}>
              <div className={styles.statNumber}>{number}</div>
              <div className={styles.statLabel}>{label}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Stats;
