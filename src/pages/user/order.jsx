// src/pages/user/order.jsx (Black & Gold Elegant Theme ✨)
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import PrimaryButton from '../../components/ui/PrimaryButton';

const AVAILABLE_CARS = ['Honda Civic', 'Tesla Model 3', 'Ford Mustang GT', 'Jeep Wrangler'];

const OrderPage = () => {
  const [searchParams] = useSearchParams();
  const modelFromUrl = searchParams.get('model');

  const [formData, setFormData] = useState({
    carModel: modelFromUrl || '',
    fullName: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'cash',
  });

  useEffect(() => {
    if (modelFromUrl) {
      setFormData((prev) => ({ ...prev, carModel: modelFromUrl }));
    }
  }, [modelFromUrl]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Order Submitted:', formData);
    alert(`Order for ${formData.carModel || 'a vehicle'} placed! We will contact you soon.`);
    setFormData({
      carModel: '',
      fullName: '',
      email: '',
      phone: '',
      address: '',
      paymentMethod: 'cash',
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-[#1a120b] py-16 px-6 lg:px-20 xl:px-32 text-white overflow-hidden relative">
      {/* Floating gold glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-yellow-600/10 via-transparent to-yellow-700/10 blur-3xl opacity-70 pointer-events-none"></div>

      {/* Title */}
      <div className="text-center mb-12 animate-fadeIn">
        <h1 className="text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(234,179,8,0.3)]">
          Place Your Order
        </h1>
        <p className="text-gray-400 text-lg italic">
          Secure your luxury drive with elegance and confidence.
        </p>
      </div>

      {/* Form Container */}
      <div className="max-w-3xl mx-auto bg-gradient-to-b from-black/70 via-[#0f0a05]/80 to-black/90 p-10 md:p-14 rounded-3xl border border-yellow-700/30 shadow-[0_0_40px_-10px_rgba(234,179,8,0.4)] backdrop-blur-lg transform hover:scale-[1.01] transition-all duration-500">
        <form onSubmit={handleSubmit} className="space-y-8">

          {/* Car Model Selection */}
          <div className="transition-transform hover:translate-x-1 duration-300">
            <label htmlFor="carModel" className="block text-lg font-semibold text-yellow-400 mb-2">
              Select Car Model
            </label>
            <select
              id="carModel"
              name="carModel"
              value={formData.carModel}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-black/60 border border-yellow-700/40 text-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300"
            >
              <option value="" disabled>-- Choose a Car --</option>
              {AVAILABLE_CARS.map((car) => (
                <option key={car} value={car} className="bg-black text-white">
                  {car}
                </option>
              ))}
            </select>
            {modelFromUrl && (
              <p className="text-sm text-yellow-500 mt-2 italic animate-pulse">
                Pre-selected from the Car Listing Page.
              </p>
            )}
          </div>

          <h2 className="text-2xl font-bold text-yellow-400 pt-6 border-t border-yellow-700/40">
            Your Details
          </h2>

          {/* Full Name */}
          <div className="transition-all hover:translate-x-1 duration-300">
            <label htmlFor="fullName" className="block text-lg font-semibold text-yellow-400 mb-2">
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-black/60 border border-yellow-700/40 text-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all duration-300"
            />
          </div>

          {/* Email & Phone */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="transition-all hover:translate-x-1 duration-300">
              <label htmlFor="email" className="block text-lg font-semibold text-yellow-400 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-black/60 border border-yellow-700/40 text-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
              />
            </div>

            <div className="transition-all hover:translate-x-1 duration-300">
              <label htmlFor="phone" className="block text-lg font-semibold text-yellow-400 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full p-3 rounded-xl bg-black/60 border border-yellow-700/40 text-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
              />
            </div>
          </div>

          {/* Address */}
          <div className="transition-all hover:translate-x-1 duration-300">
            <label htmlFor="address" className="block text-lg font-semibold text-yellow-400 mb-2">
              Delivery Address
            </label>
            <textarea
              id="address"
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              required
              className="w-full p-3 rounded-xl bg-black/60 border border-yellow-700/40 text-white focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
            ></textarea>
          </div>

          {/* Payment Method */}
          <div className="transition-all hover:translate-x-1 duration-300">
            <span className="block text-lg font-semibold text-yellow-400 mb-2">
              Payment Method
            </span>
            <div className="flex space-x-6 mt-2">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cash"
                  checked={formData.paymentMethod === 'cash'}
                  onChange={handleChange}
                  className="h-5 w-5 text-yellow-500 border-yellow-600 focus:ring-yellow-500 accent-yellow-500"
                />
                <span className="text-gray-300">Cash on Delivery</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="card"
                  checked={formData.paymentMethod === 'card'}
                  onChange={handleChange}
                  className="h-5 w-5 text-yellow-500 border-yellow-600 focus:ring-yellow-500 accent-yellow-500"
                />
                <span className="text-gray-300">Credit/Debit Card</span>
              </label>
            </div>
          </div>

          {/* Submit */}
          <div className="pt-8 text-center">
            <div className="inline-block transform hover:scale-105 transition-transform duration-300">
              <PrimaryButton
                text="Confirm Order"
                type="primary"
                className="bg-gradient-to-r from-yellow-500 to-yellow-700 hover:from-yellow-400 hover:to-yellow-600 text-black font-bold shadow-[0_0_20px_rgba(234,179,8,0.6)]"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderPage;
