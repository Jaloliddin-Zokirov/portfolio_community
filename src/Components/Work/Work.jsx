import React from "react";
import styles from "./Work.module.scss";

const Work = () => {
  return (
    <section className={styles.work} id="about">
      <div className="container">
        <div className={styles.box}>
          <h2 className={styles.title}>Work Experience</h2>
          <ul className={styles.list}>
            <li className={styles.item}>
                <img src="Group_1.png" width={115} height={115} alt="" />
                <div className={styles.contentBox}>
                    <h3>CIB on the Mobile</h3>
                    <p>Take your client onboard seamlessly by our amazing tool of digital onboard process.</p>
                    <button>Learn More</button>
                </div>
            </li>
            <li className={styles.item}>
                <img src="Group_2.png" width={115} height={115} alt="" />
                <div className={styles.contentBox}>
                    <h3>CIB on the Mobile</h3>
                    <p>Take your client onboard seamlessly by our amazing tool of digital onboard process.</p>
                    <button>Learn More</button>
                </div>
            </li>
            <li className={styles.item}>
                <img src="Group_3.png" width={115} height={115} alt="" />
                <div className={styles.contentBox}>
                    <h3>CIB on the Mobile</h3>
                    <p>Take your client onboard seamlessly by our amazing tool of digital onboard process.</p>
                    <button>Learn More</button>
                </div>
            </li>
            <li className={styles.item}>
                <img src="Group_4.png" width={115} height={115} alt="" />
                <div className={styles.contentBox}>
                    <h3>CIB on the Mobile</h3>
                    <p>Take your client onboard seamlessly by our amazing tool of digital onboard process.</p>
                    <button>Learn More</button>
                </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Work;
