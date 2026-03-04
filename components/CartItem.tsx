interface CartItemProps {
  image: string
  title: string
  reference: string
  color: string
  quantity: number
  price: number
}

export default function CartItem({
  image,
  title,
  reference,
  color,
  quantity,
  price,
}: CartItemProps) {
  return (
    <div className="flex items-center justify-between bg-white p-6 rounded-3xl shadow-sm hover:shadow-md transition-shadow">
      {/* Left: Image and Title */}
      <div className="flex items-center gap-5 flex-1">
        <img
          src={image}
          alt={title}
          className="w-20 h-20 rounded-full object-cover bg-gray-50"
        />
        <div>
          <h3 className="font-medium text-gray-900 text-base mb-1">{title}</h3>
          <p className="text-xs text-gray-400">Ref: {reference}</p>
        </div>
      </div>

      {/* Right: Color, Quantity, Price, Delete */}
      <div className="flex items-center gap-8">
        {/* Color */}
        <div className="min-w-[60px] text-center">
          <p className="text-sm text-gray-700 font-medium">{color}</p>
        </div>

        {/* Quantity Controls */}
        <div className="flex flex-col items-center gap-1">
          <button 
            className="w-6 h-6 rounded-full bg-gray-300 hover:bg-gray-400 flex items-center justify-center text-gray-700 font-medium transition"
            aria-label="Increase quantity"
          >
            <span className="text-sm leading-none">+</span>
          </button>
          <span className="font-medium text-gray-900 text-base py-1 min-w-[24px] text-center">
            {quantity}
          </span>
          <button 
            className="w-6 h-6 rounded-full bg-gray-300 hover:bg-gray-400 flex items-center justify-center text-gray-700 font-medium transition"
            aria-label="Decrease quantity"
          >
            <span className="text-sm leading-none">−</span>
          </button>
        </div>

        {/* Price */}
        <p className="font-medium text-gray-900 min-w-[110px] text-right">
          {price.toFixed(2)} NGN
        </p>

        {/* Delete Button */}
        <button 
          className="text-gray-400 hover:text-red-500 transition text-xl"
          aria-label="Remove item"
        >
          ✕
        </button>
      </div>
    </div>
  )
}
