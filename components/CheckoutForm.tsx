'use client'
import { useState } from 'react'

export default function CheckoutForm() {
  const [step, setStep] = useState(1)
  const [selectedCard, setSelectedCard] = useState('mastercard')

  return (
    <div className="bg-zinc-700 text-white h-full min-h-screen flex relative">

      {/* Vertical Dots Navigation */}
      <div className="absolute left-6 top-28 flex flex-col gap-4 z-10">
        {[1, 2, 3].map((s) => (
          <button
            key={s}
            onClick={() => setStep(s)}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              step === s ? 'bg-yellow-500' : 'bg-gray-500'
            }`}
            aria-label={`Step ${s}`}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="flex flex-col justify-between w-full pl-16 pr-10">

        {/* Form Section */}
        <div className="pt-20 pb-8">
          <h2 className="text-3xl font-normal mb-16 text-yellow-500">
            Card Details
          </h2>

          {/* Card Type Selection */}
          <div className="mb-14">
            <label className="block text-sm text-gray-300 mb-6">
              Select Card Type
            </label>
            <div className="flex gap-4">
              {/* Mastercard */}
              <button
                onClick={() => setSelectedCard('mastercard')}
                className={`flex-1 py-3 px-4 rounded-lg transition ${
                  selectedCard === 'mastercard'
                    ? 'bg-zinc-600'
                    : 'bg-transparent hover:bg-zinc-600'
                }`}
              >
                <div className="flex items-center justify-center">
                  <div className="w-6 h-6 rounded-full bg-red-500"></div>
                  <div className="w-6 h-6 rounded-full bg-orange-400 -ml-3"></div>
                </div>
              </button>

              {/* VISA */}
              <button
                onClick={() => setSelectedCard('visa')}
                className={`flex-1 py-3 px-4 rounded-lg transition ${
                  selectedCard === 'visa'
                    ? 'bg-zinc-600'
                    : 'bg-transparent hover:bg-zinc-600'
                }`}
              >
                <span className="text-base font-semibold text-gray-400">
                  VISA
                </span>
              </button>

              {/* Verve */}
              <button
                onClick={() => setSelectedCard('verve')}
                className={`flex-1 py-3 px-4 rounded-lg transition ${
                  selectedCard === 'verve'
                    ? 'bg-zinc-600'
                    : 'bg-transparent hover:bg-zinc-600'
                }`}
              >
                <span className="text-base font-semibold text-gray-400">
                  Verve
                </span>
              </button>
            </div>
          </div>

          {/* Card Number */}
          <div className="mb-12">
            <label className="block text-sm text-gray-300 mb-4">
              Card Number
            </label>
            <input
              type="text"
              placeholder=""
              className="w-full bg-transparent border-b border-gray-500 focus:border-yellow-500 focus:outline-none pb-3 text-white placeholder-gray-500 transition"
            />
          </div>

          {/* Expiry Date and CVV */}
          <div className="grid grid-cols-2 gap-12">
            <div>
              <label className="block text-sm text-gray-300 mb-4">
                Expiry Date
              </label>
              <input
                type="text"
                placeholder="__ / __ / __"
                className="w-full bg-transparent border-b border-gray-500 focus:border-yellow-500 focus:outline-none pb-3 text-white placeholder-gray-600 transition"
              />
            </div>

            <div>
              <label className="block text-sm text-gray-300 mb-4">
                CVV
              </label>
              <input
                type="text"
                placeholder="___"
                className="w-full bg-transparent border-b border-gray-500 focus:border-yellow-500 focus:outline-none pb-3 text-white placeholder-gray-600 transition"
              />
            </div>
          </div>
        </div>

        {/* Checkout Button */}
        <button className="w-full bg-yellow-500 text-black font-semibold py-5 hover:bg-yellow-600 transition text-lg">
          Checkout
        </button>
      </div>

    </div>
  )
}
