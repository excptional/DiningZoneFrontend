import { Image } from "../components/ui/Image";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Layout } from "../components/layout/Layout";
import { MobileHeader } from "../components/layout/MobileHeader";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { Stepper } from "../components/ui/Stepper";
import { useCart } from "../context/CartContext";
import { demoUser } from "../data/mockData";
import { orderService } from "../services/orderService";

export default function Cart() {
  const navigate = useNavigate();
  const { items, updateQuantity, removeItem, subtotal, tax, deliveryFee, discount, total, restaurantId, clearCart } = useCart();
  const [addressId, setAddressId] = useState(demoUser.addresses[0]?.id);
  const [paymentId, setPaymentId] = useState(demoUser.paymentMethods[0]?.id);
  const [promo, setPromo] = useState("");
  const [placing, setPlacing] = useState(false);

  const placeOrder = async () => {
    if (!restaurantId || items.length === 0) return;
    setPlacing(true);
    const order = await orderService.place({
      restaurantId,
      items,
      subtotal,
      tax,
      deliveryFee,
      discount,
      total,
    });
    setPlacing(false);
    clearCart();
    navigate(`/confirmation?type=order&id=${order.id}`);
  };

  if (items.length === 0) {
    return (
      <Layout>
        <div className="md:hidden">
          <MobileHeader showBack title="Your Cart" />
        </div>
        <div className="flex flex-col items-center justify-center py-24 px-margin-mobile text-center">
          <Icon name="shopping_cart" size={56} className="text-outline-variant mb-md" />
          <h2 className="text-headline-md text-on-background mb-2">Your cart is empty</h2>
          <p className="text-body-md text-on-surface-variant mb-lg">Browse restaurants and add some delicious food.</p>
          <Button onClick={() => navigate("/restaurants")}>Browse Restaurants</Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout showBottomNav={false}>
      <div className="md:hidden">
        <MobileHeader showBack title="Your Cart" />
      </div>

      <div className="max-w-5xl mx-auto md:px-lg px-margin-mobile mt-md md:mt-lg pb-32 md:pb-xl">
        <h1 className="hidden md:block text-headline-lg text-on-background mb-lg">Checkout</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
          <div className="md:col-span-2 space-y-lg">
            <div className="bg-white rounded-xl border border-surface-variant p-lg">
              <h3 className="font-semibold text-headline-md text-on-surface mb-md">Order Items</h3>
              <div className="space-y-4">
                {items.map((c) => (
                  <div key={c.menuItem.id} className="flex items-center gap-3">
                    <Image src={c.menuItem.image} className="w-16 h-16 rounded-lg object-cover" alt={c.menuItem.name} />
                    <div className="flex-1">
                      <h4 className="font-semibold text-body-lg text-on-surface">{c.menuItem.name}</h4>
                      <p className="text-label-sm text-on-surface-variant">₹{c.menuItem.price.toFixed(2)} each</p>
                    </div>
                    <Stepper
                      value={c.quantity}
                      onIncrement={() => updateQuantity(c.menuItem.id, c.quantity + 1)}
                      onDecrement={() => updateQuantity(c.menuItem.id, c.quantity - 1)}
                      size="sm"
                    />
                    <button onClick={() => removeItem(c.menuItem.id)} className="text-outline hover:text-error transition-colors">
                      <Icon name="close" size={18} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2 mt-lg pt-lg border-t border-surface-variant">
                <Icon name="local_offer" className="text-primary" size={20} />
                <input
                  value={promo}
                  onChange={(e) => setPromo(e.target.value)}
                  placeholder="Enter promo code"
                  className="flex-1 bg-surface-container-low rounded-lg px-3 py-2 text-body-md"
                />
                <Button size="sm" variant="secondary">Apply</Button>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-surface-variant p-lg">
              <h3 className="font-semibold text-headline-md text-on-surface mb-md">Delivery Address</h3>
              <div className="space-y-3">
                {demoUser.addresses.map((a) => (
                  <label
                    key={a.id}
                    className={`flex items-center gap-3 border rounded-xl p-3 cursor-pointer transition-colors ${
                      addressId === a.id ? "border-primary bg-primary/5" : "border-surface-variant"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={addressId === a.id}
                      onChange={() => setAddressId(a.id)}
                      className="accent-primary"
                    />
                    <Icon name="location_on" className="text-primary" size={20} />
                    <div>
                      <p className="font-semibold text-body-md text-on-surface">{a.label}</p>
                      <p className="text-label-sm text-on-surface-variant">{a.fullAddress}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl border border-surface-variant p-lg">
              <h3 className="font-semibold text-headline-md text-on-surface mb-md">Payment Method</h3>
              <div className="space-y-3">
                {demoUser.paymentMethods.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center gap-3 border rounded-xl p-3 cursor-pointer transition-colors ${
                      paymentId === p.id ? "border-primary bg-primary/5" : "border-surface-variant"
                    }`}
                  >
                    <input
                      type="radio"
                      checked={paymentId === p.id}
                      onChange={() => setPaymentId(p.id)}
                      className="accent-primary"
                    />
                    <Icon name={p.icon} className="text-primary" size={20} />
                    <div>
                      <p className="font-semibold text-body-md text-on-surface">{p.label}</p>
                      <p className="text-label-sm text-on-surface-variant">{p.detail}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary */}
          <div className="md:col-span-1">
            <div className="md:sticky md:top-24 bg-white rounded-xl border border-surface-variant p-lg">
              <h3 className="font-semibold text-headline-md text-on-surface mb-md">Bill Summary</h3>
              <div className="space-y-2 text-body-md text-on-surface-variant mb-md">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Tax</span><span>₹{tax.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Delivery Fee</span><span>₹{deliveryFee.toFixed(2)}</span></div>
                {discount > 0 && (
                  <div className="flex justify-between text-primary"><span>Discount</span><span>-₹{discount.toFixed(2)}</span></div>
                )}
              </div>
              <div className="flex justify-between font-bold text-headline-md text-on-surface mb-lg pt-md border-t border-surface-variant">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
              <Button fullWidth size="lg" disabled={placing} onClick={placeOrder} className="hidden md:flex">
                {placing ? "Placing Order..." : "Place Order"}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full px-margin-mobile py-3 bg-white shadow-floating z-40">
        <Button fullWidth size="lg" disabled={placing} onClick={placeOrder}>
          {placing ? "Placing Order..." : `Place Order \u2022 ₹${total.toFixed(2)}`}
        </Button>
      </div>
    </Layout>
  );
}
