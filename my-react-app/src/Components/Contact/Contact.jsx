
function Contact() {
  return (
    <div className="bg-light py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h1 className="fw-bold text-primary">Contact Us</h1>
          <p className="text-muted">
            We'd love to hear from you. Send us a message!
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow border-0 p-4 rounded-4">
              
              <div className="mb-3">
                <label className="form-label fw-bold">Full Name</label>
                <input
                  type="text"
                  className="form-control rounded-pill"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Email</label>
                <input
                  type="email"
                  className="form-control rounded-pill"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold">Message</label>
                <textarea
                  className="form-control rounded-4"
                  rows="4"
                  placeholder="Write your message..."
                ></textarea>
              </div>

              <button className="btn btn-primary rounded-pill px-4">
                Send Message
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
