import { Link, NavLink } from 'react-router-dom'
import styles from './header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <Link to={'/'} className={styles.brand}>
        <span className={styles.brandMark} />
        <span>Rick & Morty Explorer</span>
      </Link>
      <nav className={styles.nav}>
        <NavLink
          to="/characters"
          end
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Персонажи
        </NavLink>
      </nav>
    </header>
  )
}
