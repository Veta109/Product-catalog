import type { FC } from "react";
import { useState } from "react";
import LayoutMain from "../../layouts/LayoutMain";
import Footer from "../../components/Footer/Footer";
import Banner from "../../components/Banner/Banner";
import Products from "../../components/Products/Products";
import type { ProductSortBy, SortOrder } from "../../api/products";
import "./Home.scss";

const Home: FC = () => {
    const [sortType, setSortType] = useState<ProductSortBy>("default");
    const [sortOrder, setSortOrder] = useState<SortOrder>("asc");

    return (
        <>
            <LayoutMain>
                <Banner />
                <div className="home__sorts container">
                    <label className="home__sorts-label">
                        Sort type:
                    </label>
                    <select
                        className="home__sorts-select"
                        value={sortType}
                        onChange={(event) => setSortType(event.target.value as ProductSortBy)}
                    >
                        <option value="default">Default</option>
                        <option value="title">Title</option>
                        <option value="price">Price</option>
                        <option value="stock">Stock</option>
                    </select>

                    <label className="home__sorts-label">
                        Order:
                    </label>
                    <select
                        className="home__sorts-select"
                        value={sortOrder}
                        onChange={(event) => setSortOrder(event.target.value as SortOrder)}
                        disabled={sortType == "default"}
                    >
                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>
                    </select>
                </div>
                <Products
                    sortBy={sortType == "default" ? undefined : sortType}
                    order={sortType == "default" ? undefined : sortOrder}
                />
            </LayoutMain>
            <Footer />
        </>
    );
};

export default Home;
