import { useEffect, useMemo, useState } from "react";
import ReactPaginate from "react-paginate";
import { getProducts } from "../../api/products";
import type { ProductSortBy, SortOrder } from "../../api/products";
import ProductCard from "./ProductCard";
import "./Products.scss";

interface IProductsSort {
  sortBy?: ProductSortBy;
  order?: SortOrder;
}

const Products = ({ sortBy, order }: IProductsSort) => {
  const [page, setPage] = useState(1);
  const limit = 12;

  const { data, isLoading, isError, error } = getProducts(page, limit, sortBy, order);
  const products = data?.products ?? [];
  const displayProducts = useMemo(() => {
    if (!sortBy || sortBy == "default" || !order) {
      return products;
    }

    const sorted = [...products].sort((left, right) => {
      if (sortBy == "title") {
        return left.title.localeCompare(right.title, undefined, { sensitivity: "base" });
      }

      if (sortBy == "price") {
        const leftDiscountedPrice = left.price * (1 - left.discountPercentage / 100);
        const rightDiscountedPrice = right.price * (1 - right.discountPercentage / 100);
        return leftDiscountedPrice - rightDiscountedPrice;
      }

      if (sortBy == "stock") {
        return left.stock - right.stock;
      }

      return 0;
    });

    return order == "desc" ? sorted.reverse() : sorted;
  }, [products, sortBy, order]);
  const totalPages = data?.total ? Math.ceil(data.total / limit) : 0;

  useEffect(() => {
    setPage(1);
  }, [sortBy, order]);

  if (isLoading) {
    return <div className="products">Loading products...</div>;
  }

  if (isError) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return <div className="products">Failed to load products: {message}</div>;
  }

  return (
    <div className="products" id="products">
      <h2 className="products__title">
        <span className="products__title-mark" />
        <span className="products__title-text">Products</span>
      </h2>

      <div className="products__grid">
        {displayProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {totalPages > 1 && (
        <ReactPaginate
          pageCount={totalPages}
          pageRangeDisplayed={3}
          marginPagesDisplayed={1}
          previousLabel={
            <span className="products__paginate-arrow" aria-hidden>
              <i className="fas fa-chevron-left" />
            </span>
          }
          nextLabel={
            <span className="products__paginate-arrow" aria-hidden>
              <i className="fas fa-chevron-right" />
            </span>
          }
          previousAriaLabel="Previous page"
          nextAriaLabel="Next page"
          breakLabel="..."
          forcePage={page - 1}
          onPageChange={(selectedItem) => setPage(selectedItem.selected + 1)}
          containerClassName="products__paginate"
          pageClassName="products__paginate-item"
          pageLinkClassName="products__paginate-link"
          previousClassName="products__paginate-item"
          previousLinkClassName="products__paginate-link"
          nextClassName="products__paginate-item"
          nextLinkClassName="products__paginate-link"
          breakClassName="products__paginate-item"
          breakLinkClassName="products__paginate-link"
          activeClassName="is_active"
          disabledClassName="is_disabled"
        />
      )}
    </div>
  );
};

export default Products;