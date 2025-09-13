import React from "react";
import styles from "./styles/Hero.module.css";
import sparkle from "./asserts/spark.svg"; // ✨ Add sparkle icon (must place file yourself)

const Hero = () => {
  return (
    <section className={styles.hero} id="home">
      {/* Sparkles */}
      
      <img src={sparkle} className={`${styles.sparkle} ${styles.center}`} alt="sparkle" />
      <img src={sparkle} className={`${styles.sparkle} ${styles.bottomCenter}`} alt="sparkle" />

      <div className={styles.textContent}>
        <h1>
          Choose the Right  <img src={sparkle} className={`${styles.sparkle} ${styles.topRightCenter}`} alt="sparkle" /><br />
          <span className={styles.gradientText}>Course for Your Goal</span>
        </h1>
        <p>
          We believe the world is more beautiful as each person gets better. We
          believe the world is more beautiful as each person gets better. Person
          gets better.
        </p>
        <button className={styles.ctaBtn}>Get Started</button>
      </div>

      <div className={styles.imageContent}>
        {/* Replace this with an actual image or animation */}
        <div className={styles.placeholderImg}>{/*3D ICON */}</div>
      </div>
    </section>
  );
};

export default Hero;
