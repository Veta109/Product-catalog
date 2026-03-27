import { Link, useParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import { getProductById } from "../../api/products";
import "./ProductPage.scss";

const ProductPage = () => {
    const { id } = useParams();
    const { data: product, isLoading, isError, error } = getProductById(id);

    if (isLoading) {
        return <div className="product__page">Loading product...</div>;
    }

    if (isError || !product) {
        const message = error instanceof Error ? error.message : "Unknown error";
        return (
            <section className="product__page">
                <p>Failed to load product: {message}</p>
                <Link to="/#products" className="product__page-back">
                    Go back
                </Link>
            </section>
        );
    }

    const discountPrice = (product.price - (product.price * product.discountPercentage) / 100).toFixed(2);
    const slides = product.images?.length ? product.images : [product.thumbnail];

    return (
        <div className="product__page container">
            <div className="product__page-wrap">
                <div className="product__page-slider">
                    <Swiper
                        modules={[Navigation, Pagination]}
                        navigation
                        pagination={{ clickable: true }}
                        spaceBetween={12}
                        slidesPerView={1}
                    >
                        {slides.map((img, index) => (
                            <SwiperSlide key={`${product.id}-${index}`}>
                                <img src={img} alt={product.title} className="product__page-img" />
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                <div className="product__page-info">
                    <h1 className="product__page-info_title">{product.title}</h1>
                    <p className="product__page-info_desc">{product.description}</p>
                    
                    <div className="product__page-price_wrap">
                        <span className="product__page-price_old">{product.price.toFixed(2)} $</span>
                        <span className="product__page-price_new">{discountPrice} $</span>
                    </div>
                    <p className="product__page-stock">Stock: {product.stock}</p>
                    <button className="product__page-btn">
                        <Link to="/#products" className="product__page-btn_back">
                            Back to products
                        </Link>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
