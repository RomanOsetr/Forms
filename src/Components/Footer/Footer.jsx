import "./Footer.css";
import logo from '../../assets/logo.png'
import links from '../../assets/links.png'
import map from '../../assets/map.png'
export default function Footer() {
    return (
        <footer>
            <img src={logo} alt="" className="logo" />
            <div className="cont1">
                <h3><span>Навчання</span></h3>
                <h3>Загальноосвітня школа</h3>
                <h3>Загальноосвітня школа</h3>
                <img src={links} alt="" className="links" />
            </div>

            <div className="contacts">
                <h3><span>Контакти</span></h3>
                <h3>вул. Ленкавського, 17б</h3>
                <p><span>(067) 699-57-76  (050) 488-99-51 if@itstep.org
                    ПН. - ПТ з 09.00 до 19.00 СБ. з 09.00 до 16.00</span></p>
                <h3>вул. Гузара, 49 (4 поверх)</h3>
                <div>
                    <img src={map} alt="" className="o" />
                    <img src={map} alt="" className="t" />
                </div>
            </div>
        </footer>
    );
}