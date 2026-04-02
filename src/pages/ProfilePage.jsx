import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import '../styles/ProfilePage.css';

/* ─────────────────────────────────────────────
   Tab definitions
───────────────────────────────────────────── */
const TABS = ['Personal', 'Education', 'Experience', 'Other'];

/* ─────────────────────────────────────────────
   Reusable field components
───────────────────────────────────────────── */
function Field({ label, required, error, children }) {
  return (
    <div className="pf-field">
      <label className="pf-label">
        {label}
        {required && <span className="pf-required"> *</span>}
      </label>
      {children}
      {error && <span className="pf-error">{error.message}</span>}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Personal tab
───────────────────────────────────────────── */
function PersonalTab() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: 'Ashish',
      middleName: 'new',
      lastName: 'id',
      email: 'ashish65@gmail.com',
      phone: '0987654321',
      address: '',
      pinCode: '',
      country: '',
      state: '',
      city: '',
    },
  });

  const [saved, setSaved] = useState(false);

  const onSubmit = (data) => {
    console.log('Personal saved:', data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form className="pf-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      {/* Row 1: First / Middle / Last name */}
      <div className="pf-row pf-row--3">
        <Field label="First Name" required error={errors.firstName}>
          <input
            className={errors.firstName ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('firstName', {
              required: 'First name is required',
              minLength: { value: 2, message: 'Min 2 characters' },
            })}
            placeholder="First name"
          />
        </Field>

        <Field label="Middle Name" error={errors.middleName}>
          <input
            className="pf-input"
            {...register('middleName')}
            placeholder="Middle name"
          />
        </Field>

        <Field label="Last Name" required error={errors.lastName}>
          <input
            className={errors.lastName ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('lastName', { required: 'Last name is required' })}
            placeholder="Last name"
          />
        </Field>
      </div>

      {/* Row 2: Email / Phone */}
      <div className="pf-row pf-row--2">
        <Field label="Email" required error={errors.email}>
          <input
            type="email"
            className={errors.email ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: 'Enter a valid email',
              },
            })}
            placeholder="example@email.com"
          />
        </Field>

        <Field label="Phone" required error={errors.phone}>
          <input
            type="tel"
            className={errors.phone ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('phone', {
              required: 'Phone is required',
              pattern: {
                value: /^\d{10}$/,
                message: 'Enter a 10-digit number',
              },
            })}
            placeholder="10-digit number"
          />
        </Field>
      </div>

      {/* Row 3: Address */}
      <div className="pf-row pf-row--1">
        <Field label="Address" required error={errors.address}>
          <textarea
            className={errors.address ? 'pf-input pf-textarea pf-input--err' : 'pf-input pf-textarea'}
            {...register('address', { required: 'Address is required' })}
            placeholder="Type your address here."
            rows={3}
          />
        </Field>
      </div>

      {/* Row 4: Pin / Country / State / City */}
      <div className="pf-row pf-row--4">
        <Field label="Pin Code" required error={errors.pinCode}>
          <input
            className={errors.pinCode ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('pinCode', {
              required: 'Pin code is required',
              pattern: { value: /^\d{6}$/, message: '6-digit pin code' },
            })}
            placeholder="6 digits"
          />
        </Field>

        <Field label="Country" required error={errors.country}>
          <input
            className={errors.country ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('country', { required: 'Country is required' })}
            placeholder="Country"
          />
        </Field>

        <Field label="State" required error={errors.state}>
          <input
            className={errors.state ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('state', { required: 'State is required' })}
            placeholder="State"
          />
        </Field>

        <Field label="City" required error={errors.city}>
          <input
            className={errors.city ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('city', { required: 'City is required' })}
            placeholder="City"
          />
        </Field>
      </div>

      <div className="pf-actions">
        <button type="submit" className="btn btn--primary">Save Changes</button>
        {saved && <span className="pf-saved">✓ Saved successfully</span>}
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────
   Education tab
───────────────────────────────────────────── */
function EducationTab() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [saved, setSaved] = useState(false);

  const onSubmit = (data) => {
    console.log('Education saved:', data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form className="pf-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="pf-row pf-row--2">
        <Field label="Highest Qualification" required error={errors.qualification}>
          <select
            className={errors.qualification ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('qualification', { required: 'Select a qualification' })}
          >
            <option value="">Select…</option>
            <option>High School</option>
            <option>Diploma</option>
            <option>Bachelor's Degree</option>
            <option>Master's Degree</option>
            <option>PhD</option>
          </select>
        </Field>

        <Field label="Field of Study" required error={errors.fieldOfStudy}>
          <input
            className={errors.fieldOfStudy ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('fieldOfStudy', { required: 'Field of study is required' })}
            placeholder="e.g. Computer Science"
          />
        </Field>
      </div>

      <div className="pf-row pf-row--2">
        <Field label="University / School" required error={errors.university}>
          <input
            className={errors.university ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('university', { required: 'University name is required' })}
            placeholder="e.g. Mumbai University"
          />
        </Field>

        <Field label="Year of Passing" required error={errors.yearOfPassing}>
          <input
            type="number"
            className={errors.yearOfPassing ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('yearOfPassing', {
              required: 'Year is required',
              min: { value: 1970, message: 'Year must be after 1970' },
              max: { value: new Date().getFullYear(), message: 'Year cannot be in the future' },
            })}
            placeholder="e.g. 2022"
          />
        </Field>
      </div>

      <div className="pf-row pf-row--2">
        <Field label="Percentage / CGPA" error={errors.grade}>
          <input
            className="pf-input"
            {...register('grade')}
            placeholder="e.g. 8.5 CGPA or 75%"
          />
        </Field>

        <Field label="Specialisation" error={errors.specialisation}>
          <input
            className="pf-input"
            {...register('specialisation')}
            placeholder="e.g. Data Science"
          />
        </Field>
      </div>

      <div className="pf-actions">
        <button type="submit" className="btn btn--primary">Save Changes</button>
        {saved && <span className="pf-saved">✓ Saved successfully</span>}
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────
   Experience tab
───────────────────────────────────────────── */
function ExperienceTab() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { currentlyWorking: false } });
  const [saved, setSaved] = useState(false);
  const currentlyWorking = watch('currentlyWorking');

  const onSubmit = (data) => {
    console.log('Experience saved:', data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form className="pf-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="pf-row pf-row--2">
        <Field label="Job Title" required error={errors.jobTitle}>
          <input
            className={errors.jobTitle ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('jobTitle', { required: 'Job title is required' })}
            placeholder="e.g. Frontend Developer"
          />
        </Field>

        <Field label="Company Name" required error={errors.company}>
          <input
            className={errors.company ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('company', { required: 'Company name is required' })}
            placeholder="e.g. Actify Business"
          />
        </Field>
      </div>

      <div className="pf-row pf-row--2">
        <Field label="Start Date" required error={errors.startDate}>
          <input
            type="date"
            className={errors.startDate ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('startDate', { required: 'Start date is required' })}
          />
        </Field>

        {!currentlyWorking && (
          <Field label="End Date" required error={errors.endDate}>
            <input
              type="date"
              className={errors.endDate ? 'pf-input pf-input--err' : 'pf-input'}
              {...register('endDate', {
                required: !currentlyWorking ? 'End date is required' : false,
              })}
            />
          </Field>
        )}
      </div>

      <div className="pf-row pf-row--1">
        <label className="pf-checkbox-label">
          <input type="checkbox" {...register('currentlyWorking')} />
          <span>I currently work here</span>
        </label>
      </div>

      <div className="pf-row pf-row--2">
        <Field label="Employment Type" error={errors.employmentType}>
          <select className="pf-input" {...register('employmentType')}>
            <option value="">Select…</option>
            <option>Full-time</option>
            <option>Part-time</option>
            <option>Internship</option>
            <option>Freelance</option>
            <option>Contract</option>
          </select>
        </Field>

        <Field label="Location" error={errors.location}>
          <input
            className="pf-input"
            {...register('location')}
            placeholder="e.g. Mumbai, India"
          />
        </Field>
      </div>

      <div className="pf-row pf-row--1">
        <Field label="Description" error={errors.description}>
          <textarea
            className="pf-input pf-textarea"
            {...register('description')}
            rows={3}
            placeholder="Brief description of your role and responsibilities…"
          />
        </Field>
      </div>

      <div className="pf-actions">
        <button type="submit" className="btn btn--primary">Save Changes</button>
        {saved && <span className="pf-saved">✓ Saved successfully</span>}
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────
   Other tab
───────────────────────────────────────────── */
function OtherTab() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [saved, setSaved] = useState(false);

  const onSubmit = (data) => {
    console.log('Other saved:', data);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <form className="pf-form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="pf-row pf-row--2">
        <Field label="LinkedIn Profile" error={errors.linkedin}>
          <input
            className={errors.linkedin ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('linkedin', {
              pattern: {
                value: /^https?:\/\/(www\.)?linkedin\.com\/.+/,
                message: 'Enter a valid LinkedIn URL',
              },
            })}
            placeholder="https://linkedin.com/in/username"
          />
        </Field>

        <Field label="GitHub Profile" error={errors.github}>
          <input
            className={errors.github ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('github', {
              pattern: {
                value: /^https?:\/\/(www\.)?github\.com\/.+/,
                message: 'Enter a valid GitHub URL',
              },
            })}
            placeholder="https://github.com/username"
          />
        </Field>
      </div>

      <div className="pf-row pf-row--2">
        <Field label="Portfolio / Website" error={errors.portfolio}>
          <input
            className={errors.portfolio ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('portfolio', {
              pattern: {
                value: /^https?:\/\/.+/,
                message: 'Must start with http:// or https://',
              },
            })}
            placeholder="https://myportfolio.com"
          />
        </Field>

        <Field label="Date of Birth" error={errors.dob}>
          <input
            type="date"
            className={errors.dob ? 'pf-input pf-input--err' : 'pf-input'}
            {...register('dob')}
          />
        </Field>
      </div>

      <div className="pf-row pf-row--2">
        <Field label="Gender" error={errors.gender}>
          <select className="pf-input" {...register('gender')}>
            <option value="">Select…</option>
            <option>Male</option>
            <option>Female</option>
            <option>Non-binary</option>
            <option>Prefer not to say</option>
          </select>
        </Field>

        <Field label="Nationality" error={errors.nationality}>
          <input
            className="pf-input"
            {...register('nationality')}
            placeholder="e.g. Indian"
          />
        </Field>
      </div>

      <div className="pf-row pf-row--1">
        <Field label="Skills (comma-separated)" error={errors.skills}>
          <input
            className="pf-input"
            {...register('skills')}
            placeholder="e.g. React, Redux, JavaScript, CSS"
          />
        </Field>
      </div>

      <div className="pf-row pf-row--1">
        <Field label="About Me" error={errors.about}>
          <textarea
            className="pf-input pf-textarea"
            {...register('about', {
              maxLength: { value: 500, message: 'Maximum 500 characters' },
            })}
            rows={4}
            placeholder="Tell us a little about yourself…"
          />
        </Field>
      </div>

      <div className="pf-actions">
        <button type="submit" className="btn btn--primary">Save Changes</button>
        {saved && <span className="pf-saved">✓ Saved successfully</span>}
      </div>
    </form>
  );
}

/* ─────────────────────────────────────────────
   ProfilePage — tab shell
───────────────────────────────────────────── */
const TAB_COMPONENTS = {
  Personal:   <PersonalTab />,
  Education:  <EducationTab />,
  Experience: <ExperienceTab />,
  Other:      <OtherTab />,
};

function ProfilePage() {
  const [activeTab, setActiveTab] = useState('Personal');

  return (
    <div className="profile-page">
      {/* Tab bar */}
      <div className="profile-tabs">
        {TABS.map((tab) => (
          <button
            key={tab}
            className={'profile-tab' + (activeTab === tab ? ' profile-tab--active' : '')}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Hero banner */}
      <div className="profile-banner">
        <div className="profile-banner__text">
          <h2>Personal Details</h2>
          <p>
            Make changes to your <strong>Profile Account</strong> here.{' '}
            <span className="profile-banner__cta">Click save when you're done.</span>
          </p>
        </div>
      </div>

      {/* Tab content card */}
      <div className="card profile-card">
        {TAB_COMPONENTS[activeTab]}
      </div>
    </div>
  );
}

export default ProfilePage;
