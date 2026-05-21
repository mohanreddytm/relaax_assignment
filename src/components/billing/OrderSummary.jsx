import { Wallet } from 'lucide-react';
import Card from '../common/Card';
import Button from '../common/Button';
import CouponSection from './CouponSection';
import { SELECTED_PLAN, PRICING, WALLET_BALANCE } from '../../data/mockData';

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

function formatPrice(amount) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export default function OrderSummary({
  walletApplied,
  onApplyWallet,
  couponOpen,
  onToggleCoupon,
  couponCode,
  onCouponCodeChange,
  selectedCoupon,
  onSelectCoupon,
  onApplyCoupon,
  onProceedPayment,
}) {
  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      <Card>
        <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>

        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 p-4 border-2 border-blue-200 rounded-xl bg-blue-50/40">
          <div>
            <p className="text-2xl font-bold text-gray-900 tracking-tight">
              {formatPrice(SELECTED_PLAN.price)}
              <span className="text-base font-medium text-gray-600">
                {' '}
                /{SELECTED_PLAN.period}
              </span>
            </p>
            <p className="mt-1 text-sm text-gray-500">
              Includes {SELECTED_PLAN.credits} credits/mo.
            </p>
          </div>
          <div className="text-left sm:text-right shrink-0">
            <p className="text-[10px] font-bold tracking-wider text-blue-600 uppercase">
              Selected Plan
            </p>
            <p className="text-lg font-bold text-gray-900">{SELECTED_PLAN.name}</p>
          </div>
        </div>

        <Button
          variant="outline"
          size="full"
          className="mt-4 !border-blue-500 !text-blue-600 font-medium"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500">
            <span className="h-2 w-2 rounded-full bg-white" />
          </span>
          Upgrade to Growth Plan
        </Button>
      </Card>

      <Card className="flex flex-col gap-5">
        <div className="flex items-center justify-between gap-3 pb-5 border-b border-gray-100">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-600">
              <Wallet className="h-5 w-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-900">Wallet Balance</p>
              <p className="text-xs text-gray-500 truncate">
                {formatCurrency(WALLET_BALANCE)} available
              </p>
            </div>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onApplyWallet}
            className={`!font-semibold shrink-0 ${walletApplied ? '!text-green-600' : ''}`}
          >
            {walletApplied ? 'Applied' : 'Apply'}
          </Button>
        </div>

        <CouponSection
          isOpen={couponOpen}
          onToggle={onToggleCoupon}
          couponCode={couponCode}
          onCouponCodeChange={onCouponCodeChange}
          selectedCoupon={selectedCoupon}
          onSelectCoupon={onSelectCoupon}
          onApplyCoupon={onApplyCoupon}
        />

        <div className="flex flex-col gap-2.5 pt-1 border-t border-gray-100">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Subtotal</span>
            <span className="font-medium text-gray-900">
              {formatCurrency(PRICING.subtotal)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Tax (18% GST)</span>
            <span className="font-medium text-gray-900">
              {formatCurrency(PRICING.tax)}
            </span>
          </div>
          <div className="flex justify-between items-end pt-2">
            <span className="text-sm font-medium text-gray-700">Total due today</span>
            <span className="text-2xl font-bold text-blue-600 tracking-tight">
              {PRICING.total.toLocaleString('en-IN', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </span>
          </div>
        </div>

        <Button
          variant="primary"
          size="full"
          onClick={onProceedPayment}
          className="!h-12 !text-base font-semibold shadow-sm"
        >
          Proceed to Payment
        </Button>
      </Card>
    </div>
  );
}
