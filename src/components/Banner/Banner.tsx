import { Link } from "react-router-dom";
import { playSt, woman, speakers, perfume } from "../../utils/imgs";
import "./Banner.scss";

const Banner = () => {
  return (
    <div className="banner">
      <p className="banner__mark">
        <span className="banner__mark-symbol" />
        <span className="banner__mark-text">Coming soon</span>
      </p>
      <div className="banner__grid">
        <div className="banner__card banner__card-1">
          <img
            src={playSt}
            alt="play station"
            className="banner__card-img"
          />
          <div className="banner__card-content">
            <h3 className="banner__card-title">PlayStation 5</h3>
            <p className="banner__card-desc">
              Black and White version of the PS5 coming out on sale.
            </p>
            <Link to="#products" className="banner__card-link">
              View more
            </Link>
          </div>
        </div>

        <div className="banner__card banner__card-2">
          <img
            src={woman}
            alt="woman"
            className="banner__card-img"
          />
          <div className="banner__card-content">
            <h3 className="banner__card-title">Women&apos;s Collections</h3>
            <p className="banner__card-desc">
              Featured woman collections that give you another vibe.
            </p>
            <Link to="#products" className="banner__card-link">
              View more
            </Link>
          </div>
        </div>

        <div className="banner__subgrid">
          <div className="banner__card banner__card-3">
            <img
              src={speakers}
              alt="speakers"
              className="banner__card-img"
            />
            <div className="banner__card-content">
              <h3 className="banner__card-title">Speakers</h3>
              <p className="banner__card-desc">Amazon wireless speakers</p>
              <Link to="#products" className="banner__card-link">
                View more
              </Link>
            </div>
          </div>

          <div className="banner__card banner__card-3">
            <img
              src={perfume}
              alt="perfume"
              className="banner__card-img"
            />
            <div className="banner__card-content">
              <h3 className="banner__card-title">Perfume</h3>
              <p className="banner__card-desc">GUCCI INTENSE OUD EDP</p>
              <Link to="#products" className="banner__card-link">
                View more
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
