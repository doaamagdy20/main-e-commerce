function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container text-center">
        <h5 className="fw-bold mb-3">React Store</h5>
        <p className="mb-2">Your trusted online shop for quality products.</p>
        <p className="mb-0">© {new Date().getFullYear()} React Store. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
