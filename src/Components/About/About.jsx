import React from "react";
import styles from "./About.module.scss";

const About = () => {
  return (
    <section className={styles.about} id="home">
      <div className="container">
        <div className={styles.box}>
          <div className={styles.top}>
            <div className={styles.imageBg}>
              <p className={styles.name}>
                Hello! I Am <span>Jaloliddin Zokirov</span>
              </p>
              <img
                className={styles.avatar}
                src="avatar.png"
                width={165}
                height={223}
                alt="avatar image"
              />
              <span className={styles.ellipse}></span>
              <span className={styles.gradient}></span>
            </div>
            <div className={styles.me}>
              <p className={styles.subtitle}>A Developer who</p>
              <h1>
                Judges a book by its <span>cover</span> ...
              </h1>
              <p className={styles.question}>
                Because if the cover does not impress you what else can?
              </p>
            </div>
          </div>
          <div className={styles.centre}>
            <h2>I'm a Software Engineer.|</h2>
            <p>
              Currently, I'm a Software Engineer at{" "}
              <a
                href="https://www.linkedin.com/in/jaloliddin-zokirov-4869b0276/"
                target="_blank"
              >
                LinkedIn
              </a>
            </p>
          </div>
          <p className={styles.bottom}>
            A self-taught Front-End Developer with a passion for creating
            engaging and efficient digital experiences. With expertise in modern
            web technologies, I build clean, responsive, and user-friendly
            interfaces that balance usability and performance. Currently
            expanding into full-stack development to deliver even more complete
            solutions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
