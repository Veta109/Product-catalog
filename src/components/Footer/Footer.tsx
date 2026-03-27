import { Link } from "react-router-dom";
import "./Footer.scss";
import { qr } from "../../utils/imgs";

const Footer = () => {
    return (
        <div className="footer" id="footer">
            <div className="container footer__wrap">
                <Link to="/" className="footer__logo">
                    E<span>x</span>clusive<span>.</span>
                </Link>

                <ul className="footer__list">
                    <li className="footer__list-item">
                        <a href="#" target="_blank" rel="noreferrer" className="footer__list-item_link">
                            <i className="fab fa-instagram"></i>
                        </a>
                    </li>
                    <li className="footer__list-item">
                        <a href="#" target="_blank" rel="noreferrer" className="footer__list-item_link">
                            <i className="fab fa-facebook"></i>
                        </a>
                    </li>
                    <li className="footer__list-item">
                        <a href="#" target="_blank" rel="noreferrer" className="footer__list-item_link">
                            <i className="fab fa-twitter"></i>
                        </a>
                    </li>
                    <li className="footer__list-item">
                        <a href="tel:+998901234567" className="footer__list-item_link">
                            <i className="fas fa-phone"></i>
                        </a>
                    </li>
                </ul>

                <div className="footer__app">
                    <h3 className="footer__app-title">Download App</h3>
                    <p className="footer__app-p">Save $3 with App New User Only</p>
                    <img src={qr} alt="qr" />
                </div>
            </div>
        </div>
    );
};

export default Footer