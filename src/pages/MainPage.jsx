import style from './MainPage.module.css'

export const MainPage = () => {
  return (
    <div className={style.mainPage}>
      <div className={style.content}>
        <h1 className={style.title}>Добро пожаловать в мир Rick and Morty!</h1>
        <p className={style.description}>
          Этот сайт посвящен персонажам из культового анимационного сериала{' '}
          <strong>Rick and Morty</strong>. Здесь вы можете просматривать всех
          персонажей, узнавать их статус, вид, пол, локацию и многое другое.
        </p>
        <p className={style.description}>
          Используйте фильтры, чтобы найти любимых героев или открыть для себя
          новых. Каждая карточка персонажа интерактивна, с красивой анимацией и
          детальной информацией.
        </p>
        <p className={style.description}>
          Погрузитесь в мир приключений Рика и Морти и изучайте их вселенную
          вместе с нами!
        </p>
      </div>
    </div>
  )
}
