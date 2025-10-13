import { useDispatch, useSelector } from "react-redux";
import { selectFilters } from "../features/characters/selectors";
import {
  setName,
  setSpecies,
  setStatus,
} from "../features/characters/charactersSlice";
import style from "./filters.module.css";
import { useEffect, useState } from "react";

export default function Filters() {
  const dispatch = useDispatch();
  const { name, status, species } = useSelector(selectFilters);

  useEffect(() => {
    dispatch(setName(name));
    dispatch(setSpecies(species));
  }, [name, species]);

  return (
    <section className={style.filters}>
      <input
        className={style.input}
        placeholder="Поиск по имени..."
        value={name}
        onChange={(e) => dispatch(setName(e.target.value))}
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
        value={species}
        onChange={(e) => dispatch(setSpecies(e.target.value))}
      />
    </section>
  );
}
