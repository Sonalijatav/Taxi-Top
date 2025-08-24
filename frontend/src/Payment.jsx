import React, { useState } from 'react';

const PaymentPage = () => {
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [amount, setAmount] = useState(100); 
  const [paymentMethod, setPaymentMethod] = useState('creditCard');
  const [showQr, setShowQr] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Payment via ${paymentMethod} successful!`);
    navigate('/');
  };

  const isCardNumberValid = cardNumber.length === 16 && /^\d+$/.test(cardNumber);
  const isUPIValid = upiId.includes('@');

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center mb-6">Payment Details</h2>

        <form onSubmit={handleSubmit}>
          
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700">Choose Payment Method</label>
            <div className="flex flex-col space-y-2 mt-2">
              {['creditCard', 'upi', 'netBanking', 'wallet'].map((method) => (
                <label key={method} className="flex items-center">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value={method}
                    checked={paymentMethod === method}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="mr-2"
                  />
                  {method === 'creditCard' ? 'Credit/Debit Card' : method.charAt(0).toUpperCase() + method.slice(1)}
                </label>
              ))}
            </div>
          </div>

         
          {paymentMethod === 'creditCard' && (
            <>
              <div className="mb-4">
                <label htmlFor="cardNumber" className="block text-sm font-medium text-gray-700">Card Number</label>
                <input
                  type="text"
                  id="cardNumber"
                  value={cardNumber}
                  onChange={(e) => setCardNumber(e.target.value)}
                  className={`mt-2 p-3 w-full border rounded-md ${
                    isCardNumberValid ? 'border-gray-300' : 'border-red-500'
                  }`}
                  placeholder="1234 5678 9876 5432"
                  required
                />
              </div>
              <div className="flex space-x-4 mb-4">
                <div className="w-1/2">
                  <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700">Expiry Date</label>
                  <input
                    type="text"
                    id="expiryDate"
                    value={expiryDate}
                    onChange={(e) => setExpiryDate(e.target.value)}
                    className="mt-2 p-3 w-full border border-gray-300 rounded-md"
                    placeholder="MM/YY"
                    required
                  />
                </div>
                <div className="w-1/2">
                  <label htmlFor="cvv" className="block text-sm font-medium text-gray-700">CVV</label>
                  <input
                    type="text"
                    id="cvv"
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                    className="mt-2 p-3 w-full border border-gray-300 rounded-md"
                    placeholder="123"
                    required
                  />
                </div>
              </div>
            </>
          )}

          {paymentMethod === 'upi' && (
            <>
              <div className="mb-4">
                <label htmlFor="upiId" className="block text-sm font-medium text-gray-700">Enter UPI ID</label>
                <input
                  type="text"
                  id="upiId"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className={`mt-2 p-3 w-full border rounded-md ${
                    isUPIValid ? 'border-gray-300' : 'border-red-500'
                  }`}
                  placeholder="yourname@upi"
                  required
                />
              </div>
              <div className="mb-4">
                <button
                  type="button"
                  onClick={() => setShowQr(true)}
                  className="w-full bg-green-600 text-white py-3 rounded-md hover:bg-green-700"
                >
                  Generate UPI QR Code
                </button>
                {showQr && (
                  <div className="mt-4 text-center">
                    <p className="text-sm font-medium text-gray-700">Scan the QR code to complete payment</p>
                    <div className="bg-gray-200 p-4 rounded-md mt-2">[QR CODE]</div>
                  </div>
                )}
              </div>
            </>
          )}

          {paymentMethod === 'netBanking' && (
            <div className="mb-4">
              <label htmlFor="bankSelection" className="block text-sm font-medium text-gray-700">Select Your Bank</label>
              <select
                id="bankSelection"
                className="mt-2 p-3 w-full border border-gray-300 rounded-md"
                required
              >
                <option value="">Select Bank</option>
                <option value="bank1">Bank 1</option>
                <option value="bank2">Bank 2</option>
                <option value="bank3">Bank 3</option>
              </select>
            </div>
          )}

          {paymentMethod === 'wallet' && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700">Select Wallet</label>
              <div className="flex space-x-4 mt-2">
                {['Paytm', 'Google Pay'].map((wallet) => (
                  <button
                    key={wallet}
                    type="button"
                    className={`w-1/2 py-2 rounded-md text-white ${
                      wallet === 'Paytm' ? 'bg-red-600 hover:bg-red-700' : 'bg-blue-600 hover:bg-blue-700'
                    }`}
                  >
                    {wallet}
                  </button>
                ))}
              </div>
            </div>
          )}

        
          <div className="mb-4">
            <h3 className="text-lg font-semibold">Payment Summary</h3>
            <div className="flex justify-between py-2">
              <span className="text-sm text-gray-700">Amount</span>
              <span className="text-sm font-semibold text-gray-900">${amount}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-sm text-gray-700">Tax (5%)</span>
              <span className="text-sm font-semibold text-gray-900">${(amount * 0.05).toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-t border-b mt-2">
              <span className="text-sm text-gray-700">Total</span>
              <span className="text-sm font-semibold text-gray-900">${(amount * 1.05).toFixed(2)}</span>
            </div>
          </div>

         
          <button
            type="submit"
            disabled={!isCardNumberValid && paymentMethod === 'creditCard'}
            className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700"
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentPage;
