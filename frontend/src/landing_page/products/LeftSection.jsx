import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        {/* Product Image */}
        <div className="col-lg-6 col-md-6 col-12 text-center mb-4">
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            style={{ maxWidth: "90%" }}
          />
        </div>

        {/* Product Details */}
        <div className="col-lg-6 col-md-6 col-12">
          <h2 className="mb-3">{productName}</h2>

          <p className="text-muted" style={{ lineHeight: "1.8" }}>
            {productDescription}
          </p>

          <div className="mb-4">
            {tryDemo && (
              <a
                href={tryDemo}
                className="text-decoration-none me-4"
              >
                Try Demo →
              </a>
            )}

            {learnMore && (
              <a
                href={learnMore}
                className="text-decoration-none"
              >
                Learn More →
              </a>
            )}
          </div>

          <div>
            {googlePlay && (
              <a href={googlePlay}>
                <img
                  src="media/images/googlePlayBadge.svg"
                  alt="Google Play"
                  className="me-3"
                />
              </a>
            )}

            {appStore && (
              <a href={appStore}>
                <img
                  src="media/images/appstoreBadge.svg"
                  alt="App Store"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeftSection;