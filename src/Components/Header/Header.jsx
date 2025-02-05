import React from "react";
import styles from "./Header.module.scss";
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.box}>
          <Link to={"/"}>
            <img src="logo.svg" width={35} height={39} alt="logo" />
          </Link>
          <ul className={styles.list}>
            <li className={styles.item}>
              <a href={"#home"}>Home</a>
            </li>
            <li className={styles.item}>
              <a href={"#about"}>About</a>
            </li>
            <li className={styles.item}>
              <a href={"#TechStack"}>TechStack</a>
            </li>
            <li className={styles.item}>
              <a href={"#lab"}>Lab</a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
};

export default Header;
