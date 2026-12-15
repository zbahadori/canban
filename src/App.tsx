import type { ReactNode } from "react";

import styles from "./App.module.css";

export default function App(): ReactNode {
  return (
    <div className={styles.app}>
      <header>Header</header>
      <main>
        <div className={styles.header}>
          <h1 className={styles.title}>Board</h1>
          <button>Create</button>
        </div>
        <ul className={styles.boards}>
          <li>
            <div className={styles.board}>
              <div className={styles.cover}> </div>
              <div className={styles.content}>
                <div className={styles.header}>
                  <div className={styles.title}>Board 1</div>
                  <a href="/board">View</a>
                </div>
                <p className={styles.description}>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ad
                  aliquid aperiam architecto atque consequuntur corporis cumque
                  dicta, eos, eum excepturi expedita fuga id in incidunt ipsum
                  itaque laboriosam minima nam nemo non numquam officiis, porro
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className={styles.board}>
              <div className={styles.cover}> </div>
              <div className={styles.content}>
                <div className={styles.header}>
                  <div className={styles.title}>Board 2</div>
                  <a href="/board">View</a>
                </div>
                <p className={styles.description}>
                  quaerat qui quia rem repellat repellendus reprehenderit sed
                  tempora temporibus veritatis voluptates voluptatibus.
                  Excepturi, odio.
                </p>
              </div>
            </div>
          </li>
          <li>
            <div className={styles.board}>
              <div className={styles.cover}> </div>
              <div className={styles.content}>
                <div className={styles.header}>
                  <div className={styles.title}>Board 3</div>
                  <a href="/board">View</a>
                </div>
                <p className={styles.description}>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                  Exercitationem, nulla!{" "}
                </p>
              </div>
            </div>
          </li>
        </ul>
      </main>
      <footer>Footer</footer>
    </div>
  );
}
