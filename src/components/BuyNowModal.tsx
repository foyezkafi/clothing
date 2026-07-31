import React, { useState } from 'react';
import { Product, OrderDetails, OrderConfirmation } from '../types';
import { X, CheckCircle, ShieldCheck, Banknote, Smartphone, Copy, Check } from 'lucide-react';

interface BuyNowModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onOrderComplete: (confirmation: OrderConfirmation) => void;
}

export const BuyNowModal: React.FC<BuyNowModalProps> = ({
  product,
  isOpen,
  onClose,
  onOrderComplete,
}) => {
  if (!isOpen || !product) return null;

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0] || 'L');
  const [selectedColor, setSelectedColor] = useState(product.colors[0] || 'Black');

  // Customer Details Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Inside Dhaka');
  const [district, setDistrict] = useState('Dhaka');
  const [orderNotes, setOrderNotes] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash'>('cod');
  const [transactionId, setTransactionId] = useState('');
  const [copiedNumber, setCopiedNumber] = useState(false);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<OrderConfirmation | null>(null);

  const bkashNumber = '01712-345678';

  // Calculations
  const shippingFee = city === 'Inside Dhaka' ? 70 : 130;
  const subtotal = product.price * quantity;
  const totalAmount = subtotal + shippingFee;

  const handleCopyBkash = () => {
    navigator.clipboard.writeText(bkashNumber.replace('-', ''));
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2000);
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !phone.trim() || !address.trim()) {
      alert('Please fill in your name, phone number, and delivery address.');
      return;
    }

    if (paymentMethod === 'bkash' && !transactionId.trim()) {
      alert('Please enter your bKash Transaction ID (TrxID) to confirm your order.');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const orderDetails: OrderDetails = {
        fullName,
        phone,
        email,
        address,
        city,
        district,
        orderNotes,
        paymentMethod,
        transactionId: paymentMethod === 'bkash' ? transactionId.trim() : undefined,
      };

      const confirmation: OrderConfirmation = {
        orderId: `ZEN-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'short',
          day: 'numeric',
        }),
        items: [
          {
            product,
            quantity,
            selectedSize,
            selectedColor,
          },
        ],
        subtotal,
        shipping: shippingFee,
        total: totalAmount,
        customerDetails: orderDetails,
      };

      setIsSubmitting(false);
      setCompletedOrder(confirmation);
      onOrderComplete(confirmation);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white border border-zinc-200 rounded-2xl shadow-2xl text-black overflow-hidden my-6">
        
        {/* Header with Brand Logo Z & Name ZEN */}
        <div className="bg-zinc-50 border-b border-zinc-200 p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-black text-white font-black text-lg rounded-md flex items-center justify-center">
              Z
            </div>
            <div>
              <h2 className="font-extrabold text-xl tracking-widest text-black leading-tight">
                ZEN
              </h2>
              <p className="text-[10px] text-zinc-500 font-medium tracking-wider uppercase">
                EXPRESS ORDER CHECKOUT
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setCompletedOrder(null);
              onClose();
            }}
            className="p-2 text-zinc-500 hover:text-black rounded-full hover:bg-zinc-200 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Body */}
        {completedOrder ? (
          /* Order Confirmation Screen */
          <div className="p-6 sm:p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-black text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
              <CheckCircle size={36} />
            </div>

            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                ORDER SUCCESSFUL
              </span>
              <h3 className="text-2xl font-black text-black mt-1">
                Thank You, {completedOrder.customerDetails.fullName}!
              </h3>
              <p className="text-sm text-zinc-600 mt-2">
                Your order <span className="font-mono font-bold text-black">{completedOrder.orderId}</span> has been received and is being prepared for dispatch.
              </p>
            </div>

            {/* Order Summary Box */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 text-left text-sm space-y-2">
              <div className="flex justify-between border-b border-zinc-200 pb-2 font-semibold">
                <span>Product:</span>
                <span className="text-black">{product.name} ({quantity}x)</span>
              </div>
              <div className="flex justify-between border-b border-zinc-200 pb-2">
                <span>Delivery Address:</span>
                <span className="text-zinc-700 text-right max-w-xs">{completedOrder.customerDetails.address}, {completedOrder.customerDetails.city}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-200 pb-2">
                <span>Payment Method:</span>
                <span className="text-black uppercase font-bold">{completedOrder.customerDetails.paymentMethod === 'bkash' ? 'bKash / Nagad' : 'Cash on Delivery'}</span>
              </div>
              {completedOrder.customerDetails.transactionId && (
                <div className="flex justify-between border-b border-zinc-200 pb-2">
                  <span>Transaction ID (TrxID):</span>
                  <span className="text-black font-mono font-bold">{completedOrder.customerDetails.transactionId}</span>
                </div>
              )}
              <div className="flex justify-between text-base font-black pt-1">
                <span>Total Payable:</span>
                <span className="text-black">৳{completedOrder.total.toLocaleString()}</span>
              </div>
            </div>

            <button
              onClick={() => {
                setCompletedOrder(null);
                onClose();
              }}
              className="w-full bg-black text-white font-extrabold py-3.5 rounded-xl uppercase tracking-wider text-sm hover:bg-zinc-800 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          /* Checkout Form */
          <form onSubmit={handleSubmitOrder} className="p-5 sm:p-6 space-y-6 max-h-[80vh] overflow-y-auto">
            
            {/* Item Config Box */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4 items-center">
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-24 object-cover rounded-lg bg-zinc-100 shrink-0"
              />
              <div className="flex-1 min-w-0 space-y-2 text-center sm:text-left">
                <h4 className="font-bold text-sm text-black line-clamp-1">{product.name}</h4>
                <div className="flex items-center justify-center sm:justify-start gap-2">
                  <span className="text-base font-black text-black">৳{product.price.toLocaleString()}</span>
                  <span className="text-[10px] bg-black text-white px-1.5 py-0.5 rounded font-bold">{product.discountPercent}%</span>
                </div>

                {/* Size & Color Selector */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
                  <div>
                    <label className="text-[10px] uppercase text-zinc-500 font-bold block mb-1">Size</label>
                    <div className="flex gap-1">
                      {product.sizes.map((s) => (
                        <button
                          type="button"
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`px-2 py-0.5 text-xs font-bold rounded border ${
                            selectedSize === s
                              ? 'bg-black text-white border-black'
                              : 'bg-white text-zinc-700 border-zinc-200 hover:border-black'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase text-zinc-500 font-bold block mb-1">Quantity</label>
                    <div className="flex items-center bg-white border border-zinc-300 rounded px-2 py-0.5">
                      <button
                        type="button"
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="text-zinc-600 hover:text-black px-1 font-bold text-sm"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-black px-2">{quantity}</span>
                      <button
                        type="button"
                        onClick={() => setQuantity(quantity + 1)}
                        className="text-zinc-600 hover:text-black px-1 font-bold text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Customer Shipping Details */}
            <div className="space-y-4">
              <h3 className="text-xs font-extrabold text-zinc-500 uppercase tracking-wider border-b border-zinc-200 pb-2">
                1. Delivery Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-700 font-semibold mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Tanvir Ahmed"
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-xs text-zinc-700 font-semibold mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="01700000000"
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs text-zinc-700 font-semibold mb-1">
                  Full Street Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House no, Road no, Area name"
                  className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-zinc-700 font-semibold mb-1">
                    Delivery Zone
                  </label>
                  <select
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-sm text-black focus:outline-none focus:border-black"
                  >
                    <option value="Inside Dhaka">Inside Dhaka (৳70)</option>
                    <option value="Outside Dhaka">Outside Dhaka (৳130)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-zinc-700 font-semibold mb-1">
                    Order Note (Optional)
                  </label>
                  <input
                    type="text"
                    value={orderNotes}
                    onChange={(e) => setOrderNotes(e.target.value)}
                    placeholder="Special instructions..."
                    className="w-full bg-white border border-zinc-300 rounded-lg px-3 py-2 text-sm text-black placeholder-zinc-400 focus:outline-none focus:border-black"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method Selector */}
            <div className="space-y-4">
              <h3 className="text-xs font-extrabold text-zinc-500 uppercase tracking-wider border-b border-zinc-200 pb-2">
                2. Select Payment Method
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('cod')}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    paymentMethod === 'cod'
                      ? 'bg-black text-white border-black shadow-md'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-black'
                  }`}
                >
                  <Banknote size={22} />
                  <div>
                    <p className="text-xs font-bold">Cash on Delivery</p>
                    <p className="text-[10px] opacity-80">Pay with cash upon delivery</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('bkash')}
                  className={`p-3.5 rounded-xl border text-left flex items-center gap-3 transition-all ${
                    paymentMethod === 'bkash'
                      ? 'bg-black text-white border-black shadow-md'
                      : 'bg-white text-zinc-700 border-zinc-200 hover:border-black'
                  }`}
                >
                  <Smartphone size={22} />
                  <div>
                    <p className="text-xs font-bold">bKash / Nagad Payment</p>
                    <p className="text-[10px] opacity-80">Send Money & TrxID</p>
                  </div>
                </button>
              </div>

              {/* bKash Payment Details Box */}
              {paymentMethod === 'bkash' && (
                <div className="bg-zinc-50 border-2 border-black rounded-xl p-4 space-y-4 shadow-sm animate-fadeIn">
                  <div className="flex items-center justify-between border-b border-zinc-200 pb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 bg-pink-600 text-white font-extrabold text-xs rounded-md flex items-center justify-center">
                        bK
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold text-black">bKash / Nagad Payment Instructions</h4>
                        <p className="text-[10px] text-zinc-500">Send Money / Cash Out to the number below</p>
                      </div>
                    </div>
                  </div>

                  {/* Number & Copy Box */}
                  <div className="bg-white border border-zinc-300 rounded-lg p-3 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-500 uppercase font-bold block">Personal bKash Number</span>
                      <span className="text-base font-mono font-black text-black tracking-wider">{bkashNumber}</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleCopyBkash}
                      className="flex items-center gap-1.5 bg-black text-white hover:bg-zinc-800 text-xs font-bold px-3 py-1.5 rounded-md transition-colors"
                    >
                      {copiedNumber ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                      <span>{copiedNumber ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>

                  {/* Step Instructions */}
                  <div className="text-[11px] text-zinc-600 space-y-1 pl-1">
                    <p>1. Open your bKash / Nagad app or dial *247#</p>
                    <p>2. Send <strong>৳{totalAmount.toLocaleString()}</strong> to <strong>{bkashNumber}</strong></p>
                    <p>3. Copy the <strong>Transaction ID (TrxID)</strong> from the confirmation SMS and paste below.</p>
                  </div>

                  {/* Transaction ID Input */}
                  <div className="pt-1">
                    <label className="block text-xs text-black font-bold mb-1">
                      bKash Transaction ID (TrxID) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={transactionId}
                      onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="e.g. 9J4K8L2P1X"
                      className="w-full bg-white border border-zinc-400 rounded-lg px-3.5 py-2.5 text-sm font-mono font-bold text-black uppercase tracking-wider placeholder-zinc-400 focus:outline-none focus:border-black focus:ring-1 focus:ring-black"
                    />
                    <p className="text-[10px] text-zinc-500 mt-1">
                      Order will be confirmed after entering a valid Transaction ID.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Price Total Summary */}
            <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-2 text-xs">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal ({quantity} item)</span>
                <span className="font-mono text-black font-bold">৳{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-zinc-600">
                <span>Delivery Charge ({city})</span>
                <span className="font-mono text-black font-bold">৳{shippingFee}</span>
              </div>
              <div className="flex justify-between text-base font-black text-black pt-2 border-t border-zinc-200">
                <span>Total Amount Payable</span>
                <span className="font-mono text-lg">৳{totalAmount.toLocaleString()}</span>
              </div>
            </div>

            {/* Confirm Order Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-black text-white font-extrabold text-sm py-4 rounded-xl hover:bg-zinc-800 transition-colors uppercase tracking-wider shadow-lg flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <span>PROCESSING ORDER...</span>
              ) : (
                <>
                  <ShieldCheck size={18} />
                  <span>CONFIRM ORDER (৳{totalAmount.toLocaleString()})</span>
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
