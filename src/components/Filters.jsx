import { useDispatch, useSelector } from 'react-redux'
import { selectFilters } from '../features/characters/selectors'
import {
  setName,
  setSpecies,
  setStatus,
} from '../features/characters/charactersSlice'
import style from './filters.module.css'
import { useEffect, useState } from 'react'

export default function Filters() {
  const dispatch = useDispatch()
  const { name, status, species } = useSelector(selectFilters)

  const [localName, setLocalName] = useState(name)
  const [localSpecies, setLocalSpecies] = useState(species)

  useEffect(() => {
    const handler = setTimeout(() => {
      dispatch(setName(localName))
      dispatch(setSpecies(localSpecies))
    }, 500)
    return () => clearTimeout(handler)
  }, [localName, localSpecies, dispatch])

  return (
    <section className={style.filters}>
      <input
        className={style.input}
        placeholder="Поиск по имени..."
        value={localName}
        onChange={(e) => setLocalName(e.target.value)}
      />
      <select
        className={style.select}
        value={status}
        onChange={(e) => dispatch(setStatus(e.target.value))}
      >
        <option value="all">Статус: любой</option>
        <option value="alive">Живые</option>
        <option value="dead">Мертвые</option>
        <option value="unknown">Неизвестные</option>
      </select>
      <input
        className={style.input}
        placeholder="Species (человек, инопланетянин...)"
        value={localSpecies}
        onChange={(e) => setLocalSpecies(e.target.value)}
      />
    </section>
  )
}
