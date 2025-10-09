import { useDispatch, useSelector } from 'react-redux'
import { setPage } from '../features/characters/charactersSlice'
import { selectFilters, selectInfo } from '../features/characters/selectors'
import style from './Pagination.module.css'

export const Pagination = () => {
  const dispatch = useDispatch()
  const { page } = useSelector(selectFilters)
  const info = useSelector(selectInfo)

  const handlePrev = () => {
    if (page > 1) dispatch(setPage(page - 1))
  }

  const handleNext = () => {
    if (page < info.pages) dispatch(setPage(page + 1))
  }

  return (
    <div className={style.pagination}>
      <button
        className={style.button}
        onClick={handlePrev}
        disabled={page === 1}
      >
        Назад
      </button>
      <span className={style.pageInfo}>
        Страница {page} из {info.pages || 1}
      </span>
      <button
        className={style.button}
        onClick={handleNext}
        disabled={page === info.pages}
      >
        Вперед
      </button>
    </div>
  )
}
