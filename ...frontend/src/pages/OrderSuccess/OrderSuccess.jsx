import "./OrderSuccess.css";
import { Link } from "react-router-dom";

const OrderSuccess = () => {
  return (
    <div className="order-success">
      <div className="success-card">
        <div className="success-icon">🎉</div>

        <h1>Order Placed Successfully!</h1>

        <p>
          Thank you for ordering with <span>Tastivo</span>.
        </p>

        <p>
          Your order has been received and is being prepared.
        </p>

        <div className="success-buttons">
          <Link to="/">
            <button>Continue Shopping</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;