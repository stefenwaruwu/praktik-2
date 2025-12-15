import React from "react";

function ProductCard({ name, price, isAvailable }) {
  // Format "Rp. 1.000.000"
  const formatHarga = (angka) => {
    return `Rp ${angka.toLocaleString("id-ID")}`;
  };

  return (
    <>
      {/*Fragment*/}
      <div className="product-card">
        <h2>{name}</h2>

        {/*Conditional Rendering*/}
        {isAvailable ? (
          <p className="price">{formatHarga(price)}</p>
        ) : (
          <p className="out-of-stock">Stok Habis</p>
        )}
      </div>
    </>
  );
}

export default ProductCard;
