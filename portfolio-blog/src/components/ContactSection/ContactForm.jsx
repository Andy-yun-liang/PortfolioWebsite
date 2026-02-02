import { useMemo, useState } from "react";
import { submitContact } from "../../services/lib/contact.js";

const ContactForm = () => {
  const fieldWrap = "space-y-1";
  const label = "block text-sm text-neutral-300";

  const inputBase =
    "w-full rounded-lg bg-white/5 border border-white/10 px-4 py-2 text-sm text-white placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-white/20";

  const errorText = "mt-1 text-xs text-red-300";
  const errorRing = "ring-2 ring-red-300/40 border-red-300/30";

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState({ type: "idle", message: "" }); // idle | success | error

  // Basic validators (kept simple on purpose)
  const emailRegex = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/, []);
  const phoneRegex = useMemo(() => /^[0-9()+\-\s]{7,}$/, []);

  const validate = (payload) => {
    const nextErrors = {};

    // required: firstName
    if (!payload.firstName.trim()) {
      nextErrors.firstName = "First name is required.";
    } else if (payload.firstName.trim().length < 2) {
      nextErrors.firstName = "First name must be at least 2 characters.";
    }

    // required: email + format
    if (!payload.email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!emailRegex.test(payload.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    // optional: service (turn on if you want it required)
    const requireService = false;
    if (requireService && !payload.service) {
      nextErrors.service = "Please select a service.";
    }

    if (
      payload.phone &&
      payload.phone.trim() &&
      !phoneRegex.test(payload.phone.trim())
    ) {
      nextErrors.phone = "Please enter a valid phone number.";
    }

    return nextErrors;
  };

  const focusFirstError = (formEl, nextErrors) => {
    const order = [
      "firstName",
      "lastName",
      "email",
      "phone",
      "service",
      "message",
    ];
    const firstKey = order.find((k) => nextErrors[k]);
    if (!firstKey) return;

    const el = formEl.elements.namedItem(firstKey);
    if (el && typeof el.focus === "function") {
      el.focus();
    }
  };

  const clearFieldError = (name) => {
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.target;
    if (!form || form.tagName !== "FORM") {
      console.error("Submit handler did not receive a form element.");
      return;
    }

    setStatus({ type: "idle", message: "" });

    const fd = new FormData(form);
    const payload = {
      firstName: (fd.get("firstName") || "").toString(),
      lastName: (fd.get("lastName") || "").toString() || null,
      email: (fd.get("email") || "").toString(),
      phone: (fd.get("phone") || "").toString() || null,
      message: (fd.get("message") || "").toString() || null,
      service: (fd.get("service") || "").toString() || null,
    };

    const nextErrors = validate(payload);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      focusFirstError(form, nextErrors);
      return;
    }

    try {
      setIsSubmitting(true);
      await submitContact(payload);
      form.reset();
      setErrors({});
      setStatus({
        type: "success",
        message: "Received. I’ll review this and be in touch soon. Andy",
      });
    } catch (err) {
      console.error(err);
      setStatus({
        type: "error",
        message: "Something went wrong sending the message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full md:max-w-3xl md:px-4">
      <form
        noValidate
        onSubmit={handleSubmit}
        className="w-full rounded-2xl border border-white/10 bg-white/10 backdrop-blur-xl shadow-lg p-6 text-neutral-100"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className={fieldWrap}>
            <label className={label} htmlFor="firstName">
              First Name
            </label>
            <input
              id="firstName"
              className={`${inputBase} ${errors.firstName ? errorRing : ""}`}
              type="text"
              name="firstName"
              placeholder="First Name"
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={
                errors.firstName ? "firstName-error" : undefined
              }
              onInput={() => clearFieldError("firstName")}
            />
            {errors.firstName && (
              <p id="firstName-error" className={errorText}>
                {errors.firstName}
              </p>
            )}
          </div>

          <div className={fieldWrap}>
            <label className={label} htmlFor="lastName">
              Last Name
            </label>
            <input
              id="lastName"
              className={inputBase}
              type="text"
              name="lastName"
              placeholder="Last Name"
            />
          </div>

          <div className={fieldWrap}>
            <label className={label} htmlFor="email">
              Email
            </label>
            <input
              id="email"
              className={`${inputBase} ${errors.email ? errorRing : ""}`}
              type="email"
              name="email"
              placeholder="Your Email"
              inputMode="email"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
              onInput={() => clearFieldError("email")}
            />
            {errors.email && (
              <p id="email-error" className={errorText}>
                {errors.email}
              </p>
            )}
          </div>

          <div className={fieldWrap}>
            <label className={label} htmlFor="phone">
              Phone
            </label>
            <input
              id="phone"
              className={`${inputBase} ${errors.phone ? errorRing : ""}`}
              type="tel"
              name="phone"
              placeholder="+1 (123) 456-7890"
              inputMode="tel"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              onInput={() => clearFieldError("phone")}
            />
            {errors.phone && (
              <p id="phone-error" className={errorText}>
                {errors.phone}
              </p>
            )}
          </div>

          <div className={`${fieldWrap} sm:col-span-2`}>
            <label className={label} htmlFor="service">
              What can I help you with?
            </label>
            <div className="relative">
              <select
                id="service"
                name="service"
                className={`${inputBase} appearance-none pr-10 ${
                  errors.service ? errorRing : ""
                }`}
                defaultValue=""
                aria-invalid={Boolean(errors.service)}
                aria-describedby={errors.service ? "service-error" : undefined}
                onChange={() => clearFieldError("service")}
              >
                <option value="" disabled>
                  Select a service…
                </option>
                <option value="marketing_website">
                  Marketing / Landing Website
                </option>
                <option value="custom_app">Custom Web Application</option>
                <option value="api_integration">
                  API Integration / Connectivity
                </option>
                <option value="automation">
                  Automation / Workflow Optimization
                </option>
                <option value="data_integration">
                  Data Migration / ETL & ELT Development
                </option>
                <option value="other">Other</option>
              </select>
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400">
                ▼
              </span>
            </div>
            {errors.service && (
              <p id="service-error" className={errorText}>
                {errors.service}
              </p>
            )}
          </div>

          <div className={`${fieldWrap} sm:col-span-2`}>
            <label className={label} htmlFor="message">
              Message
            </label>
            <textarea
              id="message"
              rows={5}
              name="message"
              placeholder="Your message…"
              className={`${inputBase} resize-none ${
                errors.message ? errorRing : ""
              }`}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "message-error" : undefined}
              onInput={() => clearFieldError("message")}
            />
            {errors.message && (
              <p id="message-error" className={errorText}>
                {errors.message}
              </p>
            )}
          </div>

          <div className="sm:col-span-2 pt-1 space-y-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-lg bg-white/20 hover:bg-white/30 transition-colors py-2.5 text-sm font-medium leading-none disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? "Sending..." : "Send message"}
            </button>

            {status.type !== "idle" && (
              <div
                className={[
                  "rounded-lg border px-3 py-2 text-sm text-center italic",
                  status.type === "success"
                    ? "border-emerald-400/20 bg-emerald-400/10 text-emerald-200"
                    : "border-red-400/20 bg-red-400/10 text-red-200",
                ].join(" ")}
                role="status"
                aria-live="polite"
              >
                {status.message}
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
};

export default ContactForm;
