import type {FC} from "react";
import "./Products.scss";
import { Link } from "react-router-dom";
import type { IProduct } from "../../types/index";

interface IProductCard {
    product: IProduct;
}

const ProductItem: FC<IProductCard> = ({ product }) => {
    const discount = (product.price - (product.price * product.discountPercentage) / 100).toFixed(2);

    return (
        <Link
            to={`/product/${product.id}`}
            className="products-card"
        >
            <div className="products-card__image-wrap">
                <img
                    src={product.thumbnail}
                    alt="img"
                    className="products-card__img"
                />
                {product.discountPercentage > 0 && (
                    <span className="products-card__span">
                        −{product.discountPercentage.toFixed(0)}%
                    </span>
                )}
            </div>
            <div className="products-card__info">
                <h2 className="products-card__title">{product.title}</h2>
                <p className="products-card__desc">{product.description}</p>
                <div className="products-card__prices">
                    <span className="products-card__price-old">
                        {product.price.toFixed(2)} $
                    </span>
                    <span className="products-card__price-new">
                        {discount} $
                    </span>
                </div>
                <p className="products-card__amount">Stock: {product.stock}</p>
            </div>
        </Link>
    );
};

export default ProductItem;