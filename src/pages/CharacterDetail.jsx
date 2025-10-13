import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import style from "./characterDetail.module.css";
import { NotFound } from "./NotFound";

export const CharacterDetail = () => {
  const { characters } = useSelector((state) => state.charactersReducer);
  const { id } = useParams();

  const character = characters.find((c) => c.id === +id);
  if (!character) {
    return <NotFound />;
  }
  return (
    <div className={style["character-detail"]}>
      <h1>{character.name}</h1>
      <img src={character.image} alt={character.name} />

      <dl className={style["character-meta"]}>
        <div>
          <dt>Status:</dt>
          <dd>{character.status}</dd>
        </div>
        <div>
          <dt>Species:</dt>
          <dd>{character.species}</dd>
        </div>
        <div>
          <dt>Gender:</dt>
          <dd>{character.gender}</dd>
        </div>
        <div>
          <dt>Location:</dt>
          <dd>{character.location?.name}</dd>
        </div>
      </dl>

      <Link to="/characters" className={style["btn-back"]}>
        Назад к списку
      </Link>
    </div>
  );
};
