import React from "react";

function RightSection({
  imageURL,
  productName,
  productDescription,
  learnMore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Product Details */}
        <div className="col-lg-6 col-md-6 col-12 mb-4">
          <h2 className="mb-3">{productName}</h2>

          <p className="text-muted" style={{ lineHeight: "1.8" }}>
            {productDescription}
          </p>

          {learnMore && (
            <a href={learnMore} className="text-decoration-none">
              Learn More →
            </a>
          )}
        </div>

        {/* Product Image */}
        <div className="col-lg-6 col-md-6 col-12 text-center">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>
      </div>
    </div>
  );
}

export default RightSection;