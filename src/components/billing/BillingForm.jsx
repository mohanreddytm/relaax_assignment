import { ArrowLeft } from 'lucide-react';
import Card from '../common/Card';
import InputField from '../common/InputField';
import SelectField from '../common/SelectField';
import Button from '../common/Button';
import { INDIAN_STATES } from '../../data/mockData';

export default function BillingForm({ formData, onChange, onSave, onCancel, cityOptions }) {
  const handleFieldChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...formData, [name]: value });
  };

  return (
    <div className="flex flex-col gap-4">
      <a
        href="#plans"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors w-fit"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2} />
        Back to plans
      </a>

      <Card className="flex flex-col">
        <div className="mb-6">
          <h1 className="text-xl sm:text-2xl font-bold text-gray-900 tracking-tight">
            Review your details
          </h1>
          <h2 className="mt-4 text-base font-semibold text-gray-800">
            Billing Information
          </h2>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave?.();
          }}
          className="flex flex-col gap-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <InputField
              label="Company Name"
              name="companyName"
              value={formData.companyName}
              onChange={handleFieldChange}
              placeholder="Enter company name"
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleFieldChange}
              placeholder="Enter email address"
            />
            <InputField
              label="GST Number"
              name="gstNumber"
              value={formData.gstNumber}
              onChange={handleFieldChange}
              placeholder="Enter GST number"
              optional
            />
            <InputField
              label="PAN Number"
              name="panNumber"
              value={formData.panNumber}
              onChange={handleFieldChange}
              placeholder="Enter PAN number"
              optional
            />
            <InputField
              label="Premise/House no."
              name="premise"
              value={formData.premise}
              onChange={handleFieldChange}
              placeholder="Enter premise/house number"
            />
            <InputField
              label="Street"
              name="street"
              value={formData.street}
              onChange={handleFieldChange}
              placeholder="Enter street"
            />
            <SelectField
              label="State"
              name="state"
              value={formData.state}
              onChange={handleFieldChange}
              options={INDIAN_STATES}
              placeholder="Select state"
            />
            <SelectField
              label="City"
              name="city"
              value={formData.city}
              onChange={handleFieldChange}
              options={cityOptions}
              placeholder="Select city"
              disabled={!formData.state}
            />
            <InputField
              label="Country"
              name="country"
              value={formData.country}
              onChange={handleFieldChange}
              disabled
            />
            <InputField
              label="Pin Code"
              name="pinCode"
              value={formData.pinCode}
              onChange={handleFieldChange}
              placeholder="Enter pin code"
            />
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2">
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={onCancel}
              className="w-full sm:w-auto min-w-[120px]"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto min-w-[140px]"
            >
              Save Details
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
