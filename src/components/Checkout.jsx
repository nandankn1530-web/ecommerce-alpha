import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

export default function Checkout({ onBackToStore, initialStep = 'address', buyNowProduct = null }) {
  const { cart, clearCart } = useCart();
  const [step, setStep] = useState(initialStep); // 'address' | 'payment' | 'success'
  const [loading, setLoading] = useState(false);

  // Address State
  const [address, setAddress] = useState({ fullName: '', street: '', city: '', zip: '' });

  // Payment State
  const [payment, setPayment] = useState({ card: '', expiry: '', cvv: '' });

  const itemsToCheckout = buyNowProduct ? [buyNowProduct] : cart;
  const totalAmount = itemsToCheckout.reduce((total, item) => total + item.price, 0);

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate payment processing delay
    setTimeout(() => {
      setLoading(false);
      setStep('success');
      if (!buyNowProduct) {
        clearCart();
      }
    }, 2000);
  };

  if (step === 'success') {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="glass-panel p-12 rounded-3xl max-w-lg w-full text-center animate-[fade-in_0.5s_ease-out]">
          <div className="text-7xl mb-6">🎉</div>
          <h2 className="text-4xl font-black text-sky-900 mb-4">Payment Successful!</h2>
          <p className="text-sky-800/80 font-medium mb-8 text-lg">
            {address.fullName ? `Thank you for your order, ${address.fullName}. Your toys are being prepared for shipment to ${address.city}.` : "Thank you for your order! Your toys are being prepared for fast shipment."}
          </p>
          <button 
            onClick={onBackToStore}
            className="w-full bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-sky-500 hover:to-blue-700 shadow-lg shadow-sky-500/30 transition-all hover:-translate-y-1"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto py-10 animate-[fade-in_0.3s_ease-out]">
      <button 
        onClick={onBackToStore}
        className="mb-8 text-sky-800 font-bold hover:text-sky-600 flex items-center gap-2 transition-colors"
      >
        ← Back to Store
      </button>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Left Form Area */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Step Indicator */}
          <div className="flex gap-4 mb-8">
            <div className={`flex-1 py-3 text-center rounded-xl font-bold ${step === 'address' ? 'bg-sky-500 text-white shadow-lg' : 'bg-white/50 text-sky-800'}`}>
              1. Shipping Address
            </div>
            <div className={`flex-1 py-3 text-center rounded-xl font-bold ${step === 'payment' ? 'bg-sky-500 text-white shadow-lg' : 'bg-white/50 text-sky-800'}`}>
              2. Secure Payment
            </div>
          </div>

          {step === 'address' && (
            <form onSubmit={handleAddressSubmit} className="glass-card p-8 rounded-3xl">
              <h3 className="text-2xl font-black text-sky-900 mb-6">Shipping Details</h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-sky-900 mb-2">Full Name</label>
                  <input required type="text" placeholder="John Doe" 
                    value={address.fullName} onChange={e => setAddress({...address, fullName: e.target.value})}
                    className="w-full p-4 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-sky-900 mb-2">Street Address</label>
                  <input required type="text" placeholder="123 Tech Lane" 
                    value={address.street} onChange={e => setAddress({...address, street: e.target.value})}
                    className="w-full p-4 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 outline-none" />
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-sky-900 mb-2">City</label>
                    <input required type="text" placeholder="Mumbai" 
                      value={address.city} onChange={e => setAddress({...address, city: e.target.value})}
                      className="w-full p-4 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-sky-900 mb-2">Zip Code</label>
                    <input required type="text" placeholder="400001" 
                      value={address.zip} onChange={e => setAddress({...address, zip: e.target.value})}
                      className="w-full p-4 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 outline-none" />
                  </div>
                </div>
                <button type="submit" className="w-full mt-6 bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:from-sky-500 hover:to-blue-700 shadow-lg transition-all hover:-translate-y-1">
                  Continue to Payment
                </button>
              </div>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handlePaymentSubmit} className="glass-card p-8 rounded-3xl">
              <h3 className="text-2xl font-black text-sky-900 mb-6 flex items-center gap-2">
                <span>🔒</span> Secure Dummy Payment
              </h3>
              <div className="space-y-5">
                <div>
                  <label className="block text-sm font-bold text-sky-900 mb-2">Card Number</label>
                  <input required type="text" placeholder="4111 1111 1111 1111" 
                    value={payment.card} onChange={e => setPayment({...payment, card: e.target.value})}
                    className="w-full p-4 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 outline-none font-mono" />
                </div>
                <div className="grid grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-sky-900 mb-2">Expiry Date</label>
                    <input required type="text" placeholder="MM/YY" 
                      value={payment.expiry} onChange={e => setPayment({...payment, expiry: e.target.value})}
                      className="w-full p-4 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 outline-none" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-sky-900 mb-2">CVV</label>
                    <input required type="password" placeholder="•••" 
                      value={payment.cvv} onChange={e => setPayment({...payment, cvv: e.target.value})}
                      className="w-full p-4 bg-white/50 border border-white/60 rounded-xl focus:ring-4 focus:ring-sky-200 outline-none" />
                  </div>
                </div>
                <button disabled={loading} type="submit" className="w-full mt-6 bg-gradient-to-r from-sky-400 to-blue-600 text-white py-4 rounded-xl font-black text-xl hover:from-sky-500 hover:to-blue-700 shadow-lg transition-all hover:-translate-y-1 disabled:opacity-50">
                  {loading ? "Processing Payment..." : `Pay ₹${totalAmount.toLocaleString()}`}
                </button>
              </div>
            </form>
          )}

        </div>

        {/* Right Order Summary */}
        <div className="glass-panel p-6 rounded-3xl h-fit sticky top-28">
          <h3 className="text-xl font-bold text-sky-900 mb-6 border-b border-sky-200/50 pb-4">Order Summary</h3>
          <div className="space-y-4 max-h-60 overflow-y-auto pr-2 hide-scrollbar">
            {itemsToCheckout.map((item, index) => (
              <div key={index} className="flex justify-between text-sm">
                <span className="text-sky-900 font-medium line-clamp-1 pr-4">{item.name}</span>
                <span className="text-sky-700 font-bold whitespace-nowrap">₹{item.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-sky-200/50 flex justify-between items-center">
            <span className="text-lg font-bold text-sky-900">Total</span>
            <span className="text-2xl font-black text-gradient">₹{totalAmount.toLocaleString()}</span>
          </div>
        </div>

      </div>
    </div>
  );
}
