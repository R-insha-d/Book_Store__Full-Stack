import React from "react";

function PaymentFailed() {
  return (
    <>
      <style>
        {`
          .payment-container {
            min-height: 100vh;
            background: linear-gradient(135deg, #ff9a9e, #fad0c4);
          }

          .failed-card {
            background: white;
            padding: 40px;
            border-radius: 20px;
            text-align: center;
            box-shadow: 0 10px 30px rgba(0,0,0,0.15);
            animation: fadeInUp 1s ease;
            max-width: 500px;
            width: 100%;
          }

          .error-circle {
            width: 100px;
            height: 100px;
            background: #dc3545;
            border-radius: 50%;
            margin: auto;
            position: relative;
            animation: pop 0.6s ease;
          }

          .cross {
            position: absolute;
            top: 50%;
            left: 50%;
            width: 45px;
            height: 45px;
            transform: translate(-50%, -50%);
          }

          .cross::before,
          .cross::after {
            content: "";
            position: absolute;
            width: 45px;
            height: 6px;
            background: white;
            border-radius: 5px;
            top: 20px;
            left: 0;
          }

          .cross::before {
            transform: rotate(45deg);
          }

          .cross::after {
            transform: rotate(-45deg);
          }

          .order-details {
            background: #f8f9fa;
            padding: 15px;
            border-radius: 12px;
          }

          @keyframes pop {
            from {
              transform: scale(0);
            }
            to {
              transform: scale(1);
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(40px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          .retry-btn:hover {
            transform: scale(1.05);
            transition: 0.3s;
          }
        `}
      </style>

      <div className="payment-container d-flex justify-content-center align-items-center">
        <div className="failed-card">
          
          {/* Error Icon */}
          <div className="error-circle">
            <div className="cross"></div>
          </div>

          <h2 className="text-danger fw-bold mt-3">
            Payment Failed!
          </h2>

          <p className="text-muted">
            Oops! Your payment could not be processed.
            Please try again.
          </p>

          {/* Transaction Details */}
          <div className="order-details mt-4">
            <p><strong>Transaction ID:</strong> #TXN123456</p>
            <p><strong>Amount:</strong> ₹2,499</p>
            <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
          </div>

          <button className="btn btn-danger mt-4 px-4 py-2 rounded-pill retry-btn">
            Retry Payment
          </button>
        </div>
      </div>
    </>
  );
}

export default PaymentFailed;