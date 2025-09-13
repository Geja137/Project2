import React from 'react';
import styles from './styles/Navbar.module.css';
const Navbar = () => {
  return (
    <header className={styles.navbar}>
      <div className={styles.logo}>VDart</div>

      <nav className={styles.navLinks}>
        <a href="#" className={styles.active}>Home</a>
        <a href="#about-us">About Us</a>
        <div className={styles.dropdown}>
          <a href="#">Courses ▾</a>
          {/* Optional dropdown items */}
        </div>
        <a href="#">Blogs</a>
        <a href="#">Mentors</a>
        <a href="#">Contact Us</a>
      </nav>

      <button className={styles.loginBtn}>LOGIN</button>
    </header>
  );
};

export default Navbar;
