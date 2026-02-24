import aboutimg from "../../assets/photo-1556740738-b6a63e27c4df.jpeg";
function About() {
  return (
    <div className="container py-5">
      <div className="row align-items-center">
        
        <div className="col-md-6 mb-4">
          <h1 className="fw-bold text-primary mb-4">About Trendy Store</h1>
          <p className="text-muted fs-5">
            Trendy Store is a modern online shopping platform built with React and Bootstrap.
            Our goal is to provide a smooth, fast, and enjoyable shopping experience.
          </p>
          <p className="text-secondary">
            We focus on simplicity, clean design, and quality products that meet your needs.
            Whether you're looking for fashion, electronics, or accessories — we've got you covered.
          </p>

          <div className="mt-4">
            <h5 className="fw-bold text-primary">Our Mission</h5>
            <p className="text-muted">
              To make online shopping easy, accessible, and trustworthy for everyone.
            </p>
          </div>
        </div>

        <div className="col-md-6 text-center">
          <img
            src={aboutimg}
            alt="About us"
            className="img-fluid rounded shadow"
            style={{ maxHeight: "400px", objectFit: "cover" }}
          />
        </div>

      </div>
    </div>
  );
}

export default About;
