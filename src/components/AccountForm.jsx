import React from 'react';
import { useForm } from 'react-hook-form';
import '../styles/AccountForm.css';

/** Industry options shared with the dummy-data generator */
export const INDUSTRIES = [
  'Real Estate Investment Trusts',
  'Hospital/Nursing Management',
  'EDP Services',
  'Automotive Aftermarket',
  'Industrial Specialties',
  'Package Goods/Cosmetics',
  'Industrial Machinery/Components',
  'n/a',
];

/**
 * Controlled form for creating or editing an account.
 * Uses React Hook Form for registration, validation and submission.
 *
 * Props:
 *  - defaultValues  {object}  Pre-fill fields when editing an existing record.
 *  - onSubmit       {fn}      Called with the validated form data object.
 *  - onCancel       {fn}      Called when the user dismisses the form.
 *  - submitLabel    {string}  Button label (default "Add Account").
 */
function AccountForm({
  defaultValues = {},
  onSubmit,
  onCancel,
  submitLabel = 'Add Account',
}) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues });

  const handleCancel = () => {
    reset();
    onCancel();
  };

  return (
    <form
      className="account-form"
      onSubmit={handleSubmit((data) => {
        // Coerce the string value from the select to a boolean
        onSubmit({ ...data, accountStatus: data.accountStatus === 'true' });
        reset();
      })}
      noValidate
    >
      <div className="form-grid">

        {/* Account Name */}
        <div className="form-group">
          <label htmlFor="accountName">
            Account Name <span className="required">*</span>
          </label>
          <input
            id="accountName"
            type="text"
            placeholder="e.g. Acme Corp"
            className={errors.accountName ? 'input--error' : ''}
            {...register('accountName', {
              required: 'Account name is required',
              minLength: { value: 2, message: 'Minimum 2 characters' },
              maxLength: { value: 80, message: 'Maximum 80 characters' },
            })}
          />
          {errors.accountName && (
            <span className="error-msg">{errors.accountName.message}</span>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">
            Email <span className="required">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="e.g. user@example.com"
            className={errors.email ? 'input--error' : ''}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email address',
              },
            })}
          />
          {errors.email && (
            <span className="error-msg">{errors.email.message}</span>
          )}
        </div>

        {/* Phone */}
        <div className="form-group">
          <label htmlFor="phone">
            Phone No. <span className="required">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            placeholder="10-digit number"
            className={errors.phone ? 'input--error' : ''}
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^\d{10}$/,
                message: 'Enter a 10-digit phone number',
              },
            })}
          />
          {errors.phone && (
            <span className="error-msg">{errors.phone.message}</span>
          )}
        </div>

        {/* Website */}
        <div className="form-group">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            type="url"
            placeholder="https://example.com"
            className={errors.website ? 'input--error' : ''}
            {...register('website', {
              pattern: {
                value: /^https?:\/\/.+/,
                message: 'Must start with http:// or https://',
              },
            })}
          />
          {errors.website && (
            <span className="error-msg">{errors.website.message}</span>
          )}
        </div>

        {/* Industry */}
        <div className="form-group">
          <label htmlFor="industry">
            Industry <span className="required">*</span>
          </label>
          <select
            id="industry"
            className={errors.industry ? 'input--error' : ''}
            {...register('industry', { required: 'Please select an industry' })}
          >
            <option value="">Select industry…</option>
            {INDUSTRIES.map((ind) => (
              <option key={ind} value={ind}>
                {ind}
              </option>
            ))}
          </select>
          {errors.industry && (
            <span className="error-msg">{errors.industry.message}</span>
          )}
        </div>

        {/* Account Status */}
        <div className="form-group">
          <label htmlFor="accountStatus">Account Status</label>
          <select id="accountStatus" {...register('accountStatus')}>
            <option value="true">Active</option>
            <option value="false">Inactive</option>
          </select>
        </div>

        {/* Remark — spans full width on larger screens */}
        <div className="form-group form-group--full">
          <label htmlFor="remark">Remark</label>
          <input
            id="remark"
            type="text"
            placeholder="Optional note"
            {...register('remark', {
              maxLength: { value: 200, message: 'Maximum 200 characters' },
            })}
          />
          {errors.remark && (
            <span className="error-msg">{errors.remark.message}</span>
          )}
        </div>

      </div>

      {/* Actions */}
      <div className="form-actions">
        <button type="submit" className="btn btn--primary" disabled={isSubmitting}>
          {submitLabel}
        </button>
        <button type="button" className="btn" onClick={handleCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default AccountForm;
