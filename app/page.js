import Grid from './components/Grid';
import styles from './page.module.css';

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={styles.title}>The Recursive Grid</h1>
        <p className={styles.subtitle}>Click a box to increment. Watch the ripples!</p>
        <Grid />
      </main>
    </div>
  );
}
