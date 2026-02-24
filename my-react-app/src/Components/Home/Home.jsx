import { Link } from 'react-router-dom';
import shoppingImg from "../../assets/ChatGPT Image Feb 11, 2026, 01_29_16 PM.png";

function Home() {
  return (
    <>
          <section
        className="d-flex align-items-center"
        style={{
          minHeight: "90vh",
          background: "linear-gradient(to right, #f8f9fa, #e9f2ff)"
        }}
      >
        <div className="container">
          <div className="row align-items-center">
            
            <div className="col-md-6 text-center text-md-start">
              <h1 className="fw-bold display-4 mb-3">
                Discover Your <span className="text-primary">Style</span>
              </h1>
              <p className="text-muted mb-4">
                Trendy Store brings you the best fashion and essentials
                with a smooth and modern shopping experience.
              </p>

              <Link
                to="/products"
                className="btn btn-primary btn-lg rounded-pill px-4 shadow"
              >
                Shop Now
              </Link>
            </div>

            <div className="col-md-6 text-center">
              <img
                src={shoppingImg}
                alt="Shopping"
                className="img-fluid"
                style={{ maxHeight: "420px" }}
              />
            </div>

          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-5">Why Shop With Us?</h2>

          <div className="row">
            <div className="col-md-4 mb-4">
              <div className="p-4 shadow-sm rounded-4 h-100">
                <h4>🚚 Fast Delivery</h4>
                <p className="text-muted">
                  Quick and reliable shipping to your doorstep.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="p-4 shadow-sm rounded-4 h-100">
                <h4>🔒 Secure Payment</h4>
                <p className="text-muted">
                  100% secure checkout and safe transactions.
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="p-4 shadow-sm rounded-4 h-100">
                <h4>⭐ Quality Products</h4>
                <p className="text-muted">
                  Carefully selected items with trusted quality.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

   
    </>
  );
}

export default Home;
