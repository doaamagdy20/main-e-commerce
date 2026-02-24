import { useState, useEffect } from "react";

function Cart({ cart, setCart }) {
  const [total, setTotal] = useState(0);

 
  useEffect(() => {
    const sum = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
    setTotal(sum);
  }, [cart]);

  const handleQuantity = (id, delta) => {
    setCart(
      cart.map(item =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const handleRemove = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  return (
    <div className="container py-5">
      <h2 className="mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <p>No products in cart</p>
      ) : (
        <>
          {cart.map((item) => (
            <div key={item.id} className="card mb-3 p-3">
              <div className="d-flex align-items-center">
                <img src={item.image} width="80" alt={item.title} />
                <div className="ms-3 flex-grow-1">
                  <h5>{item.title}</h5>
                  <p>${item.price}</p>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => handleQuantity(item.id, -1)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => handleQuantity(item.id, 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleRemove(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <div className="text-end fw-bold fs-5 mt-3">
            Total: ${total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
}

export default Cart;
