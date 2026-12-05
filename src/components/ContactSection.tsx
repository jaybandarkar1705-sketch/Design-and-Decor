import { FormEvent, useState } from 'react';
import './ContactSection.css';

interface ContactFormValues {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

const INITIAL_VALUES: ContactFormValues = {
  fullName: '',
  email: '',
  phone: '',
  projectType: '',
  message: '',
};

const PROJECT_TYPES = [
  'Interior Design',
  'Architecture & Planning',
  'Space Styling & Decor',
  'Renovation & Transformation',
  'Luxury Residence / Penthouse',
];

function validateForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim() || !emailPattern.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!values.phone.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Please enter a valid contact phone number (7–15 digits).';
  }

  if (!values.projectType) {
    errors.projectType = 'Please select a project type.';
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    errors.message = 'Please share a brief note about your space (at least 10 characters).';
  }

  return errors;
}

export function ContactSection() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);

  const handleFieldChange = (field: keyof ContactFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateForm(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmittedData(values);
    setValues(INITIAL_VALUES);
  };

  return (
    <section id="contact" className="contact" aria-labelledby="contact-heading">
      <div className="container contact__grid">
        <div className="contact__info-col">
          <span className="eyebrow">INQUIRIES &amp; CONSULTATIONS</span>
          <h2 id="contact-heading" className="heading-editorial contact__title">
            Let&apos;s Create Something <em>Beautiful.</em>
          </h2>
          <p className="contact__description">
            Have a space in mind? Let&apos;s talk about how we can transform it.
          </p>

          <div className="contact__demo-details">
            <span className="contact__demo-badge">ILLUSTRATIVE DEMO CONTACT DETAILS</span>

            <div className="contact__detail-item">
              <span className="contact__detail-label">STUDIO</span>
              <span className="contact__detail-value">
                DESIGN AND DECORE — Demo Studio Showcase
              </span>
            </div>

            <div className="contact__detail-item">
              <span className="contact__detail-label">DEMO EMAIL</span>
              <span className="contact__detail-value">concierge@designanddecore.demo</span>
            </div>

            <div className="contact__detail-item">
              <span className="contact__detail-label">DEMO PHONE</span>
              <span className="contact__detail-value">+1 (555) 010-2026 (Demo Placeholder)</span>
            </div>

            <div className="contact__detail-item">
              <span className="contact__detail-label">DEMO STUDIO HOURS</span>
              <span className="contact__detail-value">Monday – Saturday • By Appointment</span>
            </div>
          </div>
        </div>

        <div className="contact__form-col">
          {submittedData ? (
            <div className="contact__success" role="status" aria-live="polite">
              <span className="eyebrow">DEMO SUBMISSION RECEIVED</span>
              <h3 className="heading-editorial contact__success-title">
                Thank You, {submittedData.fullName}.
              </h3>
              <p className="contact__success-body">
                This is a frontend demonstration. No data has been transmitted to a backend server.
                Your sample enquiry for <strong>{submittedData.projectType}</strong> passed client-side
                validation cleanly.
              </p>
              <button
                type="button"
                className="btn-editorial btn-editorial--primary"
                onClick={() => setSubmittedData(null)}
              >
                SEND ANOTHER DEMO ENQUIRY
              </button>
            </div>
          ) : (
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <div className="contact__field-row">
                <div className="contact__field">
                  <label htmlFor="contact-fullname">Full Name *</label>
                  <input
                    id="contact-fullname"
                    name="fullName"
                    type="text"
                    placeholder="Your full name"
                    value={values.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? 'error-fullname' : undefined}
                  />
                  {errors.fullName && (
                    <span id="error-fullname" className="contact__error" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-email">Email Address *</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="name@example.com"
                    value={values.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                  />
                  {errors.email && (
                    <span id="error-email" className="contact__error" role="alert">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact__field-row">
                <div className="contact__field">
                  <label htmlFor="contact-phone">Phone Number *</label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    placeholder="+1 (555) 000-0000"
                    value={values.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? 'error-phone' : undefined}
                  />
                  {errors.phone && (
                    <span id="error-phone" className="contact__error" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="contact__field">
                  <label htmlFor="contact-project-type">Project Type *</label>
                  <select
                    id="contact-project-type"
                    name="projectType"
                    value={values.projectType}
                    onChange={(e) => handleFieldChange('projectType', e.target.value)}
                    aria-invalid={Boolean(errors.projectType)}
                    aria-describedby={errors.projectType ? 'error-project-type' : undefined}
                  >
                    <option value="">Select a project type</option>
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType && (
                    <span id="error-project-type" className="contact__error" role="alert">
                      {errors.projectType}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="contact-message">Message *</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  placeholder="Tell us about your property, spatial goals, and timeline..."
                  value={values.message}
                  onChange={(e) => handleFieldChange('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                />
                {errors.message && (
                  <span id="error-message" className="contact__error" role="alert">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="contact__submit-row">
                <button type="submit" className="btn-editorial btn-editorial--primary">
                  REQUEST CONSULTATION
                </button>
                <span className="contact__form-disclaimer">
                  Frontend demonstration form — no external submission.
                </span>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
