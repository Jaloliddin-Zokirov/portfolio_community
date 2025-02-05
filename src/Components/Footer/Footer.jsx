import React from "react";
import styles from "./Footer.module.scss";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.box}>
          <p className={styles.title}>Contact</p>
          <div className={styles.descriptionBox}>
            <p>
              I’m currently looking to join a cross-functional team that values
              improving people’s lives through efficient and user-friendly web
              development. Have a project in mind? Let’s connect!
            </p>
            <a href="mailto:jaloliddinzokirov.dev@gmail.com">
              jaloliddinzokirov.dev@gmail.com
            </a>
          </div>
          <div className={styles.iconBox}>
            <Link
              to={"https://www.linkedin.com/in/jaloliddin-zokirov-4869b0276/"}
              target="_blank"
            >
              <img
                src="LinkedIn.svg"
                width={18}
                height={18}
                alt="LinkedIn icon"
              />
            </Link>
            <Link to={"https://github.com/Jaloliddin-Zokirov"} target="_blank">
              <img src="github.svg" width={18} height={18} alt="Github icon" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
