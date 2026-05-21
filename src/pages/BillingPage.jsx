import { useState, useMemo } from 'react';
import Header from '../components/layout/Header';
import BillingForm from '../components/billing/BillingForm';
import OrderSummary from '../components/billing/OrderSummary';
import {
  INITIAL_BILLING_FORM,
  CITIES_BY_STATE,
  COUPONS,
} from '../data/mockData';

export default function BillingPage() {
  const [formData, setFormData] = useState(INITIAL_BILLING_FORM);
  const [selectedCoupon, setSelectedCoupon] = useState('WELCOME20');
  const [couponCode, setCouponCode] = useState('WELCOME20');
  const [couponOpen, setCouponOpen] = useState(true);
  const [walletApplied, setWalletApplied] = useState(false);

  const cityOptions = useMemo(() => {
    if (!formData.state) return [];
    return CITIES_BY_STATE[formData.state] || CITIES_BY_STATE.default;
  }, [formData.state]);

  const handleFormChange = (updated) => {
    if (updated.state !== formData.state) {
      setFormData({ ...updated, city: '' });
    } else {
      setFormData(updated);
    }
  };

  const handleApplyCoupon = () => {
    const match = COUPONS.find(
      (c) => c.code.toLowerCase() === couponCode.trim().toLowerCase()
    );
    if (match) {
      setSelectedCoupon(match.id);
    }
  };

  const handleSelectCoupon = (id) => {
    setSelectedCoupon(id);
    const coupon = COUPONS.find((c) => c.id === id);
    if (coupon) setCouponCode(coupon.code);
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />

      <main className="flex-1 mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px] xl:grid-cols-[1fr_420px] gap-6 lg:gap-8 items-start">
          <BillingForm
            formData={formData}
            onChange={handleFormChange}
            onSave={() => {}}
            onCancel={() => setFormData(INITIAL_BILLING_FORM)}
            cityOptions={cityOptions}
          />

          <div className="lg:sticky lg:top-24">
            <OrderSummary
              walletApplied={walletApplied}
              onApplyWallet={() => setWalletApplied((prev) => !prev)}
              couponOpen={couponOpen}
              onToggleCoupon={() => setCouponOpen((prev) => !prev)}
              couponCode={couponCode}
              onCouponCodeChange={setCouponCode}
              selectedCoupon={selectedCoupon}
              onSelectCoupon={handleSelectCoupon}
              onApplyCoupon={handleApplyCoupon}
              onProceedPayment={() => {}}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
