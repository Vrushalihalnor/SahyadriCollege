import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import styles from "./NaacAbout.module.css";

function NaacAbout() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className={styles.naacAbout}>
      <h3 className={styles.rightTitle} data-aos="fade-up">
        Welcome To NAAC / IQAC
      </h3>
      {/* <hr className={styles.hr} data-aos="fade-up" /> */}

      <section className={styles.gray} data-aos="fade-up">
        <div className={styles.th}>About NAAC / IQAC</div>
        <div className={styles.break}></div>
        <p>
          As per the guidelines by The National Assessment and Accreditation
          Council (NAAC), the institution formed the Internal Quality Assurance
          Cell (IQAC) on 21st June, 2005 with the aim of quality sustenance and
          enhancement. The IQAC is actively involved in developing mechanisms
          for conscious, consistent and catalytic improvement in the overall
          performance of the institution.
        </p>
      </section>

      <section className={styles.gray} data-aos="fade-up">
        <h4 className={styles.th}>Quality Policy of IQAC</h4>
        <div className={styles.break}></div>
        <ul>
          <li>
            Ensuring timely, efficient and progressive performance of academic,
            administrative and financial tasks;
          </li>
          <li>
            The relevance and quality of academic and research programmes;
          </li>
          <li>
            Equitable access to and affordability of academic programmes for
            various sections of society;
          </li>
          <li>
            Optimization and integration of modern methods of teaching and
            learning;
          </li>
          <li>The credibility of evaluation procedures;</li>
          <li>
            Ensuring the adequacy, maintenance and proper allocation of support
            structure and services;
          </li>
          <li>
            Sharing of research findings and networking with other institutions.
          </li>
        </ul>
      </section>
    </div>
  );
}

export default NaacAbout;
