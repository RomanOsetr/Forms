import './Home.css'
import sec1main from '../../assets/sec1main.png'
import links from '../../assets/links.png'
import logo from '../../assets/logo.png'
import sec1_3 from '../../assets/sec1_3.png'
import sec1_2 from '../../assets/sec1_2.png'
import group from '../../assets/group.png'
import group2 from '../../assets/group2.png'
import rec from '../../assets/rec.png'

export default function Home() {
  const styles = {
    '--background-url': `url(${rec})`
  }

  return (
    <>
      <section>
        <div>
          <img src={sec1main} alt="" />
          <img className='links' src={links} alt="" />
        </div>

        <div className='sec2'>
          <div>
            <h1>НАДІЙНА ШКОЛА, ЩО ПРАЦЮЄ ЗА БУДЬ ЯКИХ УМОВ</h1>
            <img src={logo} alt="" />
          </div>
        </div>

        <div className="sec3">
          <div className='div'>
            <div>
              <h3>1-4 клас</h3>
              <h1>Початкова школа</h1>
            </div>
            <img src={sec1_3} alt="" />
          </div>
          <div className='div'>
            <div>
              <h3>5-11 клас</h3>
              <h1>Загальноосвітня школа</h1>
            </div>
            <img src={sec1_2} alt="" />
          </div>
        </div>

        <div className="sec4">
          <img src={group} alt="" />
        </div>

        <div className="sec5">
          <img src={group2} alt="" />
        </div>

        <div className="sec6" style={styles}>
          <div className="cont">
            <h1>Хочете навчатися в IT STEP SCHOOL?</h1>
            <h4>Запишіться на індивідуальну консультацію,
              де ми зможемо відповісти на ваші запитання
              та перейти до наступних кроків</h4>
          </div>
          <div className='form'>
            <input type="text" placeholder='ПІБ' />
            <input type='text' placeholder='+380991166155' />
            <button>Зареєструватись</button>
          </div>
        </div>
      </section>
    </>
  );
}
