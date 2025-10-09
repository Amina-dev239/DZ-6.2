import { Link } from 'react-router-dom'
import styles from './characterCard.module.css'

export default function CharacterCard({ c }) {
  return (
    <article className={styles.card}>
      <div className={styles.cardThumb}>
        <img src={c?.image} alt={c?.name} loading="lazy" />
      </div>
      <div className={styles.cardBody}>
        <h3 className={styles.cardTitle}>{c?.name}</h3>
        <div className={styles.badgeRow}>
          <span
            className={`${styles.badge} ${styles[c?.status.toLowerCase()]}`}
          >
            {c?.status}
          </span>
          <span className={`${styles.badge} ${styles.ghost}`}>
            {c?.species}
          </span>
          {c?.type && (
            <span className={`${styles.badge} ${styles.ghost}`}>{c?.type}</span>
          )}
        </div>
        <dl className={styles.meta}>
          <div>
            <dt>Локация</dt>
            <dd style={{ marginLeft: '15px' }}>{c?.location?.name}</dd>
          </div>
          <div>
            <dt>Происхождение</dt>
            <dd style={{ marginLeft: '15px' }}>{c?.origin?.name}</dd>
          </div>
          <div>
            <dt>Эпизодов</dt>
            <dd style={{ marginLeft: '15px' }}>{c?.episode?.length ?? 0}</dd>
          </div>
        </dl>
        <Link className={styles.btn} to={`/character/${c?.id}`}>
          Подробнее
        </Link>
      </div>
    </article>
  )
}
