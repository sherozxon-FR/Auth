import React from "react";
import styles from "./Profile.module.css";

function Profile() {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <img
          src="https://via.placeholder.com/150"
          alt="Profile"
          className={styles.avatar}
        />

        <h2 className={styles.name}>Sherozxon</h2>
        <p className={styles.job}>Frontend Developer</p>

        <div className={styles.info}>
          <p><strong>Email:</strong> sheroz@example.com</p>
          <p><strong>Location:</strong> Tashkent, Uzbekistan</p>
        </div>

        <button className={styles.button}>Edit Profile</button>
      </div>
    </div>
  );
}

export default Profile;