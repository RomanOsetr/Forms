import sec2main from '../../assets/sec2main.png'
import group3 from '../../assets/group3.png'
import teach from '../../assets/teach.png'
import last from '../../assets/last.png'
import './About.css'

export default function About() {
  const styles = {
    backgroundImage: `url(${sec2main})`,
    height: '100vh',
    backgroundPosition: 'center'
  }

  return (
    <section>
      <div className="main" style={styles}>
        <button>Про нас</button>
      </div>

      <div className='sec2'>
        <div className="cont">
          <h2>Чому так круто з нами</h2>
          <p>Ми вміємо насолоджуватися моментом, який називається “зараз”!
            «Життя полягає не в тому, щоб чекати, поки мине шторм; це в тому,
            щоб навчитися танцювати під дощем» - Вівіан Грін</p>
        </div>
        <img src={group3} alt="" />
        <div className="cont">
          <h2>НАШІ титани освіти</h2>
          <p>Наші вчителі мудрі, розумні наставники,
            тай вони колись також були малими дітьми,
            такими неслухняними та непосидючими як ми.</p>
        </div>
        <img src={teach} alt="" className='teach' />
        <div className="cont">
          <h2>Наш девіз: «Все можливо, коли поруч є люди, які тебе підтримають», - М. Коупленд.</h2>
        </div>
        <img src={last} alt=""  className='last'/>
      </div>
    </section>
  );
}
