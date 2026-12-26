import { useParams, Link } from 'react-router-dom'
import { useTasks } from '../../context/useTasks'
import Calendar from '../Calendar/Calendar'

function PopBrowse() {
  const { id } = useParams()
  const { tasks, isLoading, error } = useTasks()
  const card = tasks.find((task) => task._id === id)

  if (isLoading) {
    return (
      <div className="pop-browse" id="popBrowse">
        <div className="pop-browse__container">
          <div className="pop-browse__block">
            <h3 className="pop-browse__ttl">Загрузка...</h3>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="pop-browse" id="popBrowse">
        <div className="pop-browse__container">
          <div className="pop-browse__block">
            <h3 className="pop-browse__ttl">Ошибка: {error}</h3>
            <Link to="/" className="btn-browse__close _btn-bg _hover01">
              Закрыть
            </Link>
          </div>
        </div>
      </div>
    )
  }

  if (!card) {
    return (
      <div className="pop-browse" id="popBrowse">
        <div className="pop-browse__container">
          <div className="pop-browse__block">
            <h3 className="pop-browse__ttl">Карточка не найдена</h3>
            <Link to="/" className="btn-browse__close _btn-bg _hover01">
              Закрыть
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const themeColor =
    card.topic === 'Research' ? 'green' :
    card.topic === 'Copywriting' ? 'purple' :
    'orange'

  return (
    <div className="pop-browse" id="popBrowse">
      <div className="pop-browse__container">
        <div className="pop-browse__block">
          <div className="pop-browse__content">
            <div className="pop-browse__top-block">
              <h3 className="pop-browse__ttl">Задача №{id} — {card.title}</h3>
              <div className={`categories__theme theme-top _${themeColor} _active-category`}>
                <p className={`_${themeColor}`}>{card.topic}</p>
              </div>
            </div>

            <div className="pop-browse__status status">
              <p className="status__p subttl">Статус</p>
              <div className="status__themes">
                <div className="status__theme _gray">
                  <p className="_gray">{card.status}</p>
                </div>
              </div>
            </div>

            <div className="pop-browse__wrap">
              <form className="pop-browse__form form-browse" id="formBrowseCard" action="#">
                <div className="form-browse__block">
                  <label htmlFor="textArea01" className="subttl">Описание задачи</label>
                  <textarea
                    className="form-browse__area"
                    name="text"
                    id="textArea01"
                    readOnly
                    value={card.description || ''}
                    placeholder="Введите описание задачи..."
                  ></textarea>
                </div>
              </form>
              <Calendar />
            </div>

            <div className="theme-down__categories theme-down">
              <p className="categories__p subttl">Категория</p>
              <div className={`categories__theme _${themeColor} _active-category`}>
                <p className={`_${themeColor}`}>{card.topic}</p>
              </div>
            </div>

            <div className="pop-browse__btn-browse">
              <div className="btn-group">
                <button className="btn-browse__edit _btn-bor _hover03" type="button">
                  Редактировать задачу
                </button>
                <button className="btn-browse__delete _btn-bor _hover03" type="button">
                  Удалить задачу
                </button>
              </div>
              <Link to="/" className="btn-browse__close _btn-bg _hover01">
                Закрыть
              </Link>
            </div>

            <div className="pop-browse__btn-edit _hide">
              <div className="btn-group">
                <button className="btn-edit__edit _btn-bg _hover01" type="button">
                  Сохранить
                </button>
                <button className="btn-edit__edit _btn-bor _hover03" type="button">
                  Отменить
                </button>
                <button className="btn-edit__delete _btn-bor _hover03" id="btnDelete" type="button">
                  Удалить задачу
                </button>
              </div>
              <button className="btn-edit__close _btn-bg _hover01" type="button">
                Закрыть
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PopBrowse