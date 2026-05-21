import { Tag, ChevronDown, ChevronUp } from 'lucide-react';
import InputField from '../common/InputField';
import Button from '../common/Button';
import { COUPONS } from '../../data/mockData';

function CouponOption({ coupon, isSelected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(coupon.id)}
      className={[
        'w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-colors duration-200',
        isSelected
          ? 'border-blue-500 bg-blue-50/60 ring-1 ring-blue-500/30'
          : 'border-gray-200 bg-white hover:border-gray-300 hover:bg-gray-50',
      ].join(' ')}
    >
      <span
        className={[
          'mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 transition-colors',
          isSelected ? 'border-blue-600 bg-blue-600' : 'border-gray-300 bg-white',
        ].join(' ')}
        aria-hidden
      >
        {isSelected && (
          <span className="h-1.5 w-1.5 rounded-full bg-white" />
        )}
      </span>
      <span className="flex flex-col gap-0.5 min-w-0">
        <span className="text-sm font-semibold text-gray-900">{coupon.code}</span>
        <span className="text-xs text-gray-500">{coupon.description}</span>
      </span>
    </button>
  );
}

export default function CouponSection({
  isOpen,
  onToggle,
  couponCode,
  onCouponCodeChange,
  selectedCoupon,
  onSelectCoupon,
  onApplyCoupon,
}) {
  return (
    <div className="border-t border-gray-100 pt-5">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-2 text-left group"
      >
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-gray-900">
          <Tag className="h-4 w-4 text-gray-600" strokeWidth={2} />
          Apply Coupon
        </span>
        {isOpen ? (
          <ChevronUp className="h-4 w-4 text-gray-500 group-hover:text-gray-700 transition-colors" />
        ) : (
          <ChevronDown className="h-4 w-4 text-gray-500 group-hover:text-gray-700 transition-colors" />
        )}
      </button>

      {isOpen && (
        <div className="mt-4 flex flex-col gap-4">
          <InputField
            name="couponCode"
            value={couponCode}
            onChange={(e) => onCouponCodeChange(e.target.value)}
            placeholder="Enter coupon code"
            rightElement={
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onApplyCoupon}
                className="!h-8 !px-3 text-xs font-semibold"
              >
                Apply
              </Button>
            }
          />

          <div className="flex flex-col gap-2">
            {COUPONS.map((coupon) => (
              <CouponOption
                key={coupon.id}
                coupon={coupon}
                isSelected={selectedCoupon === coupon.id}
                onSelect={onSelectCoupon}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
