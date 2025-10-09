import styles from './notFound.module.css'
import { useNavigate } from 'react-router-dom'

export const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className={styles.backgroundImg}>
      <div className={styles.space}></div>
      <div className={styles.wrapper}>
        <div className={styles.imgWrapper}>
          <span>44</span>
        </div>
        <p>
          The page you are trying to search has been <br />
          moved to another universe.
        </p>
        <button onClick={() => navigate('/')}>GET ME HOME</button>
      </div>
    </div>
  )
}
