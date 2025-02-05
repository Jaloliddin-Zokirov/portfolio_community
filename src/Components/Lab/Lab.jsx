import React from "react";
import styles from "./Lab.module.scss";
import { Link } from "react-router-dom";

const Lab = () => {
  return (
    <section className={styles.lab} id="lab">
      <div className="container">
        <ul className={styles.list}>
          <li className={styles.item}>
            <div className={styles.textBox}>
              <span>Featured Project</span>
              <h3>Example Project</h3>
              <div className={styles.descriptionBox}>
                <p>
                  A web app for visualizing personalized Spotify data. View your
                  top artists, top tracks, recently played tracks, and detailed
                  audio information about each track. Create and save new
                  playlists of recommended tracks based on your existing
                  playlists and more.
                </p>
              </div>
              <div className={styles.btnBox}>
                <Link><img src="github.svg" width={31} height={31} alt="github icon" /></Link>
                <Link><img src="click.svg" width={31} height={31} alt="click icon" /></Link>
              </div>
            </div>
            <div className={styles.imageBox}>
              <span className={styles.gradient}></span>
              <span className={styles.bgColor}></span>
              <img src="https://picsum.photos/568/354" alt="" />
            </div>
          </li>
          <li className={styles.item}>
            <div className={styles.textBox}>
              <span>Featured Project</span>
              <h3>Example Project</h3>
              <div className={styles.descriptionBox}>
                <p>
                  A web app for visualizing personalized Spotify data. View your
                  top artists, top tracks, recently played tracks, and detailed
                  audio information about each track. Create and save new
                  playlists of recommended tracks based on your existing
                  playlists and more.
                </p>
              </div>
              <div className={styles.btnBox}>
                <Link><img src="github.svg" width={31} height={31} alt="github icon" /></Link>
                <Link><img src="click.svg" width={31} height={31} alt="click icon" /></Link>
              </div>
            </div>
            <div className={styles.imageBox}>
              <span className={styles.gradient}></span>
              <span className={styles.bgColor}></span>
              <img src="https://picsum.photos/568/354" alt="" />
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
};

export default Lab;
