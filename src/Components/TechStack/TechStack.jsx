import React from "react";
import styles from "./TechStack.module.scss";

const TechStack = () => {
  return (
    <section className={styles.TechStack} id="TechStack">
      <div className="container">
        <div className={styles.box}>
          <h2>
            I’m currently looking to join a <span>cross-functional</span> team
          </h2>
          <p>
            that values enhancing user experiences through innovative and
            efficient web development.
          </p>
          <img
            src="TechStack.png"
            width={895}
            height={657}
            alt="techstack icons"
          />
        </div>
      </div>
    </section>
  );
};

export default TechStack;
