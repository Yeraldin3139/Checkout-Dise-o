import CartItem from "@/components/CartItem"
import CheckoutForm from "@/components/CheckoutForm"

export default function Home() {
  return (
    <div className="h-screen flex flex-col lg:flex-row overflow-hidden">

      {/* Shopping Cart Section - Left Side */}
      <div className="flex-1 lg:w-[65%] bg-gray-100 p-8 lg:p-12 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="flex items-center gap-4 mb-10">
            <div className="w-12 h-12 rounded-full border-2 border-black flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-light leading-none">()</span>
            </div>
            <h1 className="text-2xl font-light text-gray-500">
              Your Shopping Cart
            </h1>
          </div>

          {/* Cart Items */}
          <div className="space-y-4 mb-16">
            <CartItem
              image="/shirt.jpg"
              title="Denim T-Shirt"
              reference="0038632"
              color="Blue"
              quantity={2}
              price={7500.00}
            />

            <CartItem
              image="/pants.jpg"
              title="Denim Pants"
              reference="0038633"
              color="Blue"
              quantity={3}
              price={9000.00}
            />

            <CartItem
              image="/watch.jpg"
              title="Sony Smartwat..."
              reference="0038620"
              color="Black"
              quantity={1}
              price={24500.00}
            />

            <CartItem
              image="/shoes.jpg"
              title="Cognac Oxford"
              reference="0038634"
              color="Brown"
              quantity={1}
              price={4500.00}
            />
          </div>

          {/* Footer */}
          <div className="flex justify-between items-center pt-8">
            <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-sm font-medium">Back to Shop</span>
            </button>

            <div className="text-right">
              <p className="text-sm text-gray-600 mb-1">Subtotal:</p>
              <p className="text-xl font-semibold text-gray-900">
                45500.00 NGN
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Checkout Form Section - Right Side */}
      <div className="lg:w-[35%] min-h-screen">
        <CheckoutForm />
      </div>

    </div>
  )
}
