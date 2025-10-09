import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import CharacterCard from '../components/CharacterCard'
import { fetchCharacters } from '../features/characters/charactersSlice'
import style from './charactersPage.module.css'
import Filters from '../components/Filters'
import { Pagination } from '../components/Pagination'

export const CharactersPage = () => {
  const dispatch = useDispatch()

  const { characters, status, filters } = useSelector(
    (state) => state.charactersReducer
  )

  console.log(characters)
  useEffect(() => {
    dispatch(fetchCharacters(filters))
  }, [dispatch, filters])

  if (status === 'loading') {
    return <p>Загрузка персонажей...</p>
  }

  return (
    <>
      <div>
        <Filters />
      </div>
      {characters.length !== 0 ? (
        <div className={style.charactersGrid}>
          {characters.map((c) => (
            <CharacterCard key={c.id} c={c} />
          ))}
        </div>
      ) : (
        <h1 style={{ margin: '0 auto', textAlign: 'center' }}>
          Таких персонажей не существует
        </h1>
      )}

      <div>
        <Pagination />
      </div>
    </>
  )
}
