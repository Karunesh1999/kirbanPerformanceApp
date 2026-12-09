import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { CheckCircle2, CreditCard, Lock, Truck } from 'lucide-react';
import { MainLayout } from '../../components/layout/MainLayout';
import { useCartStore } from '../../store/useCartStore';
import { useAuthStore } from '../../store/useAuthStore';
import { PrimaryButton, SecondaryButton } from '../../components/common/Buttons';
import { EmptyState } from '../../components/common/StateViews';

const checkoutSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(7, 'Enter a valid phone number'),
  fullName: z.string().min(2, 'Full name is required'),
  street: z.string().min(4, 'Street address is required'),
  city: z.string().min(2, 'City is required'),
  state: z.string().min(2, 'State / Province is required'),
  zip: z.string().min(3, 'ZIP / Postal code is required'),
  country: z.string().min(2, 'Country is required'),
  shippingMethod: z.enum(['usps_standard', 'custom_carrier']),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { items, getSubtotal, getDiscountAmount, clearCart } = useCartStore();
  const { user, addresses, addOrderRecord } = useAuthStore();

  const defaultAddr = addresses[0];
  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(() => {
    if (location.pathname.endsWith('/address')) return 2;
    if (location.pathname.endsWith('/shipping')) return 3;
    if (location.pathname.endsWith('/review')) return 4;
    return 1;
  });
  const [submitting, setSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'paypal' | 'cod'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [upiId, setUpiId] = useState('');
  const [paypalEmail, setPaypalEmail] = useState('');

  const {
    register,
    handleSubmit,
    trigger,
    watch,
    formState: { errors },
  } = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: user?.email ?? '',
      phone: user?.phone ?? defaultAddr?.phone ?? '',
      fullName: defaultAddr?.fullName ?? '',
      street: defaultAddr?.street ?? '',
      city: defaultAddr?.city ?? '',
      state: defaultAddr?.state ?? '',
      zip: defaultAddr?.zip ?? '',
      country: defaultAddr?.country ?? 'United States',
      shippingMethod: 'usps_standard',
    },
  });

  const values = watch();
  const subtotal = getSubtotal();
  const discount = getDiscountAmount();
  const total = Math.max(0, subtotal - discount);

  if (items.length === 0) {
    return (
      <MainLayout title="Checkout" showBack hideBottomNav>
        <div className="px-3.5 pt-6">
          <EmptyState
            title="No Items in Cart"
            description="Add parts to your cart before starting checkout."
            actionLabel="Browse Parts"
            onAction={() => navigate('/shop')}
          />
        </div>
      </MainLayout>
    );
  }

  const goNext = async () => {
    if (step === 1) {
      const ok = await trigger(['email', 'phone']);
      if (ok) setStep(2);
    } else if (step === 2) {
      const ok = await trigger([
        'fullName',
        'street',
        'city',
        'state',
        'zip',
        'country',
      ]);
      if (ok) setStep(3);
    } else if (step === 3) {
      setStep(4);
    } else if (step === 4) {
      setStep(5);
    }
  };

  const onSubmitPlaceholderOrder = (data: CheckoutFormValues) => {
    setSubmitting(true);
    setTimeout(() => {
      const orderId = `ord-${Date.now()}`;
      addOrderRecord({
        id: orderId,
        orderNumber: `KP-DEMO-${String(Date.now()).slice(-4)}`,
        date: new Date().toISOString().slice(0, 10),
        status: 'pending_payment',
        items: items.map((i) => ({
          productId: i.product.id,
          name: i.product.name,
          partNumber: i.product.partNumber,
          price: i.product.price,
          quantity: i.quantity,
          image: i.product.images[0],
        })),
        subtotal,
        discount,
        shippingCost: null,
        shippingMethod:
          data.shippingMethod === 'usps_standard'
            ? 'USPS Standard (Rate Confirmed via Backend)'
            : 'Custom Carrier Request (Call 215-766-1611)',
        total,
        shippingAddress: {
          id: 'checkout-addr',
          label: 'Shipping',
          fullName: data.fullName,
          street: data.street,
          city: data.city,
          state: data.state,
          zip: data.zip,
          country: data.country,
          phone: data.phone,
        },
        notes:
          'Demo checkout submission — payment gateway & live order fulfillment require backend configuration.',
      });
      clearCart();
      setSubmitting(false);
      navigate('/order-confirmation', { state: { orderId } });
    }, 500);
  };

  return (
    <MainLayout title="Checkout" showBack hideBottomNav>
      <div className="space-y-4 px-3.5 pt-3">
        {/* Stepper */}
        <div className="grid grid-cols-5 gap-1.5">
          {['Info', 'Address', 'Shipping', 'Review', 'Payment'].map((lbl, i) => {
            const num = i + 1;
            return (
              <div
                key={lbl}
                className={`rounded-xl border px-2 py-1.5 text-center text-[10px] font-bold ${
                  step === num
                    ? 'border-[#C9232D] bg-[#C9232D] text-white'
                    : step > num
                      ? 'border-[#27834A]/40 bg-[#27834A]/10 text-[#27834A]'
                      : 'border-[#E7E7E7] bg-white text-[#707070]'
                }`}
              >
                {num}. {lbl}
              </div>
            );
          })}
        </div>

        <form
          onSubmit={handleSubmit(onSubmitPlaceholderOrder)}
          className="space-y-4"
        >
          {/* Step 1: Customer Information */}
          {step === 1 && (
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
              <h2 className="text-base font-bold text-[#202124]">
                Customer Information
              </h2>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#202124]">
                  Email Address *
                </label>
                <input
                  type="email"
                  {...register('email')}
                  placeholder="you@example.com"
                  className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                />
                {errors.email && (
                  <p className="mt-1 text-xs text-[#C9232D]">
                    {errors.email.message}
                  </p>
                )}
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#202124]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  {...register('phone')}
                  placeholder="215-555-0199"
                  className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[#C9232D]">
                    {errors.phone.message}
                  </p>
                )}
              </div>
              <PrimaryButton fullWidth type="button" onClick={goNext}>
                Continue to Shipping Address
              </PrimaryButton>
            </div>
          )}

          {/* Step 2: Shipping Address */}
          {step === 2 && (
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
              <h2 className="text-base font-bold text-[#202124]">
                Shipping Address
              </h2>
              {[
                { name: 'fullName', label: 'Full Name *', placeholder: 'Alex Mercer' },
                { name: 'street', label: 'Street Address *', placeholder: '9000 Ogden Ave' },
                { name: 'city', label: 'City *', placeholder: 'Brookfield' },
              ].map((field) => (
                <div key={field.name}>
                  <label className="mb-1 block text-xs font-semibold text-[#202124]">
                    {field.label}
                  </label>
                  <input
                    type="text"
                    {...register(field.name as keyof CheckoutFormValues)}
                    placeholder={field.placeholder}
                    className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                  />
                  {errors[field.name as keyof CheckoutFormValues] && (
                    <p className="mt-1 text-xs text-[#C9232D]">
                      {errors[field.name as keyof CheckoutFormValues]?.message}
                    </p>
                  )}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#202124]">
                    State / Province *
                  </label>
                  <input
                    type="text"
                    {...register('state')}
                    placeholder="IL"
                    className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                  />
                  {errors.state && (
                    <p className="mt-1 text-xs text-[#C9232D]">
                      {errors.state.message}
                    </p>
                  )}
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-[#202124]">
                    ZIP / Postal *
                  </label>
                  <input
                    type="text"
                    {...register('zip')}
                    placeholder="60513"
                    className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                  />
                  {errors.zip && (
                    <p className="mt-1 text-xs text-[#C9232D]">
                      {errors.zip.message}
                    </p>
                  )}
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-[#202124]">
                  Country *
                </label>
                <input
                  type="text"
                  {...register('country')}
                  className="h-11 w-full rounded-xl border border-[#E7E7E7] px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <SecondaryButton type="button" onClick={() => setStep(1)}>
                  Back
                </SecondaryButton>
                <PrimaryButton type="button" onClick={goNext}>
                  Continue
                </PrimaryButton>
              </div>
            </div>
          )}

          {/* Step 3: Shipping Method */}
          {step === 3 && (
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-3">
              <h2 className="text-base font-bold text-[#202124]">
                Shipping Method
              </h2>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E7E7E7] p-3 has-[:checked]:border-[#C9232D] has-[:checked]:bg-[#C9232D]/5">
                <input
                  type="radio"
                  value="usps_standard"
                  {...register('shippingMethod')}
                  className="mt-1 accent-[#C9232D]"
                />
                <div className="text-xs">
                  <p className="font-bold text-[#202124]">
                    USPS Standard Shipping
                  </p>
                  <p className="mt-0.5 text-[#707070]">
                    Exact USPS shipping rate is calculated at backend order confirmation.
                  </p>
                </div>
              </label>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#E7E7E7] p-3 has-[:checked]:border-[#C9232D] has-[:checked]:bg-[#C9232D]/5">
                <input
                  type="radio"
                  value="custom_carrier"
                  {...register('shippingMethod')}
                  className="mt-1 accent-[#C9232D]"
                />
                <div className="text-xs">
                  <p className="font-bold text-[#202124]">
                    Other Carrier / International Request
                  </p>
                  <p className="mt-0.5 text-[#707070]">
                    Per Kirban policy, please call 215-766-1611 BEFORE finalizing non-USPS carrier requests.
                  </p>
                </div>
              </label>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <SecondaryButton type="button" onClick={() => setStep(2)}>
                  Back
                </SecondaryButton>
                <PrimaryButton type="button" onClick={goNext}>
                  Review Order
                </PrimaryButton>
              </div>
            </div>
          )}

          {/* Step 4: Order Review */}
          {step === 4 && (
            <div className="space-y-3">
              <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-2.5">
                <h2 className="text-base font-bold text-[#202124]">
                  Order Review
                </h2>
                <div className="divide-y divide-[#E7E7E7]">
                  {items.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center justify-between py-2 text-xs"
                    >
                      <span className="pr-3 font-medium text-[#202124]">
                        {item.quantity} × {item.product.name}
                      </span>
                      <span className="shrink-0 font-bold tabular-nums">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[#E7E7E7] pt-2.5 space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#707070]">Subtotal</span>
                    <span className="font-semibold">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#27834A]">
                      <span>Discount</span>
                      <span>-${discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-[#707070]">Shipping & Tax</span>
                    <span className="text-[#707070]">Confirmed by backend</span>
                  </div>
                  <div className="flex justify-between pt-1 text-sm font-extrabold text-[#202124]">
                    <span>Items Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 text-xs text-[#707070]">
                <p className="font-bold text-[#202124]">Ship To</p>
                <p className="mt-1">
                  {values.fullName} • {values.street}, {values.city},{' '}
                  {values.state} {values.zip}, {values.country}
                </p>
                <p className="mt-0.5">
                  {values.email} • {values.phone}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <SecondaryButton type="button" onClick={() => setStep(3)}>
                  Back
                </SecondaryButton>
                <PrimaryButton type="button" onClick={goNext}>
                  Proceed to Payment
                </PrimaryButton>
              </div>
            </div>
          )}

          {/* Step 5: Payment Method */}
          {step === 5 && (
            <div className="rounded-2xl border border-[#E7E7E7] bg-white p-4 space-y-4">
              <div className="flex items-center gap-2 text-[#C9232D]">
                <CreditCard className="h-5 w-5" />
                <h2 className="text-base font-bold text-[#202124]">
                  Select Payment Method
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'card', label: 'Credit / Debit Card' },
                  { id: 'upi', label: 'UPI' },
                  { id: 'paypal', label: 'PayPal' },
                  { id: 'cod', label: 'Cash on Delivery' },
                ].map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() =>
                      setPaymentMethod(method.id as 'card' | 'upi' | 'paypal' | 'cod')
                    }
                    className={`rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors ${
                      paymentMethod === method.id
                        ? 'border-[#C9232D] bg-[#C9232D]/10 text-[#C9232D]'
                        : 'border-[#E7E7E7] bg-[#FAFAFA] text-[#202124] hover:border-[#C9232D]/40'
                    }`}
                  >
                    {method.label}
                  </button>
                ))}
              </div>

              {paymentMethod === 'card' && (
                <div className="space-y-2.5 rounded-xl border border-[#E7E7E7] bg-[#FAFAFA] p-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold text-[#202124]">
                      Card Number
                    </label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="1234 5678 9012 3456"
                      className="h-10 w-full rounded-xl border border-[#E7E7E7] bg-white px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#202124]">
                        Expiry (MM/YY)
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="08/28"
                        className="h-10 w-full rounded-xl border border-[#E7E7E7] bg-white px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-semibold text-[#202124]">
                        CVV
                      </label>
                      <input
                        type="password"
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value)}
                        placeholder="123"
                        maxLength={4}
                        className="h-10 w-full rounded-xl border border-[#E7E7E7] bg-white px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              {paymentMethod === 'upi' && (
                <div className="rounded-xl border border-[#E7E7E7] bg-[#FAFAFA] p-3">
                  <label className="mb-1 block text-xs font-semibold text-[#202124]">
                    UPI ID
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="yourname@upi"
                    className="h-10 w-full rounded-xl border border-[#E7E7E7] bg-white px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                  />
                </div>
              )}

              {paymentMethod === 'paypal' && (
                <div className="rounded-xl border border-[#E7E7E7] bg-[#FAFAFA] p-3">
                  <label className="mb-1 block text-xs font-semibold text-[#202124]">
                    PayPal Email
                  </label>
                  <input
                    type="email"
                    value={paypalEmail}
                    onChange={(e) => setPaypalEmail(e.target.value)}
                    placeholder="you@paypal.com"
                    className="h-10 w-full rounded-xl border border-[#E7E7E7] bg-white px-3 text-sm focus:border-[#C9232D] focus:outline-none"
                  />
                </div>
              )}

              {paymentMethod === 'cod' && (
                <div className="rounded-xl border border-[#E7E7E7] bg-[#FAFAFA] p-3 text-xs text-[#555555]">
                  Pay in cash or card when your order is delivered.
                </div>
              )}

              <div className="flex items-center gap-2 text-xs text-[#707070]">
                <Lock className="h-4 w-4 text-[#27834A]" />
                <span>256-bit SSL encrypted checkout</span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <SecondaryButton type="button" onClick={() => setStep(4)}>
                  Back
                </SecondaryButton>
                <PrimaryButton type="submit" loading={submitting}>
                  Place Order
                </PrimaryButton>
              </div>
            </div>
          )}
        </form>
      </div>
    </MainLayout>
  );
};

export const OrderConfirmationPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const orderId = (location.state as { orderId?: string } | null)?.orderId;

  return (
    <MainLayout title="Order Saved" hideBottomNav>
      <div className="px-4 pt-8">
        <div className="rounded-2xl border border-[#E7E7E7] bg-white p-6 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#27834A]/10 text-[#27834A]">
            <CheckCircle2 className="h-7 w-7" />
          </div>
          <h1 className="text-lg font-extrabold text-[#202124]">
            Demonstration Order Recorded
          </h1>
          <p className="mt-2 text-xs leading-relaxed text-[#707070]">
            Your order details have been saved locally as a demonstration record. Live payment processing and USPS shipping confirmation require connecting the Kirban Performance backend.
          </p>
          <div className="mt-5 flex flex-col gap-2.5">
            {orderId && (
              <PrimaryButton onClick={() => navigate(`/orders/${orderId}`)}>
                <Truck className="h-4 w-4" />
                View Order Record
              </PrimaryButton>
            )}
            <SecondaryButton onClick={() => navigate('/')}>
              Return to Home
            </SecondaryButton>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};
