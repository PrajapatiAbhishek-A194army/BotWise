import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import logo from "../assets/Teal AI Chat Bubble Emblem.png";
import api from "../services/api";
const initialForm = {
  companyName: "",
  address: "",
  website: "",
  contactEmail: "",
  contactPhone: "",
  fullName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const colors = {
  background: "#F7F9F8",
  surface: "#FFFFFF",
  text: "#171D19",
  muted: "#737D76",
  border: "#E3E9E5",
  green: "#087443",
  greenHover: "#06643A",
  lightGreen: "#EAF5EE",
  error: "#C43D3D",
};

const fieldStyle = {
  width: "100%",
  height: "46px",
  padding: "0 13px",
  border: `1px solid ${colors.border}`,
  borderRadius: "7px",
  background: "#FFFFFF",
  color: colors.text,
  fontSize: "14px",
  outline: "none",
  fontFamily: "'Inter Variable', sans-serif",
  transition: "border-color 160ms ease",
};

const labelStyle = {
  display: "block",
  marginBottom: "7px",
  color: "#303B34",
  fontSize: "13px",
  fontWeight: 600,
};

function Field({
  label,
  name,
  value,
  onChange,
  placeholder,
  type = "text",
  required = false,
  maxLength,
  error,
}) {
  return (
    <div style={{ minWidth: 0 }}>
      <label htmlFor={name} style={labelStyle}>
        {label}
        {required && <span style={{ color: colors.green }}> *</span>}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        maxLength={maxLength}
        autoComplete={
          name === "email" || name === "contactEmail"
            ? "email"
            : name === "password"
              ? "new-password"
              : name === "fullName"
                ? "name"
                : "off"
        }
        style={{
          ...fieldStyle,
          borderColor: error ? colors.error : colors.border,
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = colors.green;
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = error
            ? colors.error
            : colors.border;
        }}
      />

      {error && (
        <p
          style={{
            color: colors.error,
            fontSize: "12px",
            margin: "6px 0 0",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );
}

function CompanyRegistration() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [notice, setNotice] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [noticeType, setNoticeType] = useState("");
  const updateField = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setNotice("");
  };

  const validateCompany = () => {
    const nextErrors = {};

    if (!form.companyName.trim()) {
      nextErrors.companyName = "Enter your company name.";
    }

    if (!form.address.trim()) {
      nextErrors.address = "Enter your company address.";
    }

    if (!form.contactEmail.trim()) {
      nextErrors.contactEmail = "Enter your company contact email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail)) {
      nextErrors.contactEmail = "Enter a valid email address.";
    }

    if (
      form.website.trim() &&
      !/^https?:\/\/.+\..+/i.test(form.website.trim())
    ) {
      nextErrors.website =
        "Enter a valid URL starting with https:// or http://.";
    }

    if (!form.website.trim()) {
      nextErrors.website = "Enter the company's website url ";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateAdmin = () => {
    const nextErrors = {};

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Enter the administrator's full name.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Enter the administrator's email.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }

    if (!form.password) {
      nextErrors.password = "Create a password.";
    } else if (form.password.length < 8) {
      nextErrors.password = "Password must contain at least 8 characters.";
    }

    if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleNext = () => {
    if (validateCompany()) {
      setErrors({});
      setStep(2);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleBack = () => {
    setErrors({});
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateAdmin() || isSubmitting) return;

    setIsSubmitting(true);
    setNotice("");
    setNoticeType("");

    try {
      const { confirmPassword, ...registrationData } = form;

      const response = await api.post("/companies/register", {
        ...registrationData,
        companyName: form.companyName.trim(),
        address: form.address.trim(),
        website: form.website.trim() || null,
        contactEmail: form.contactEmail.trim(),
        contactPhone: form.contactPhone.trim() || null,
        fullName: form.fullName.trim(),
        email: form.email.trim(),
      });

      // Clear the registration form after success.
      setForm(initialForm);
      setErrors({});
      setStep(1);
      setShowPassword(false);
      setShowConfirmPassword(false);
      setNotice(
        response.data.message ||
          "Company registration submitted successfully. Your registration is awaiting approval.",
      );

      setNoticeType("success");

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (error) {
      const responseData = error.response?.data;

      const backendMessage =
        responseData?.message ||
        responseData?.errors?.[0]?.message ||
        "Unable to complete registration. Please try again.";

      setNotice(backendMessage);
      setNoticeType("error");

      // Display field-level validation errors if returned by the backend.
      if (Array.isArray(responseData?.errors)) {
        const backendErrors = {};

        responseData.errors.forEach((item) => {
          if (item.path?.[0]) {
            backendErrors[item.path[0]] = item.message;
          }
        });

        setErrors((previous) => ({
          ...previous,
          ...backendErrors,
        }));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))",
    gap: "19px 16px",
  };

  const buttonStyle = {
    height: "46px",
    border: "none",
    borderRadius: "7px",
    padding: "0 21px",
    background: colors.green,
    color: "#FFFFFF",
    fontSize: "14px",
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: "'Inter Variable', sans-serif",
    transition: "background 160ms ease",
  };

  const secondaryButtonStyle = {
    ...buttonStyle,
    background: "#FFFFFF",
    color: colors.text,
    border: `1px solid ${colors.border}`,
  };

  const passwordField = (
    name,
    label,
    value,
    placeholder,
    visible,
    setVisible,
    error,
  ) => (
    <div style={{ minWidth: 0 }}>
      <label htmlFor={name} style={labelStyle}>
        {label} <span style={{ color: colors.green }}>*</span>
      </label>

      <div style={{ position: "relative" }}>
        <input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={updateField}
          placeholder={placeholder}
          autoComplete="new-password"
          maxLength={255}
          style={{
            ...fieldStyle,
            paddingRight: "70px",
            borderColor: error ? colors.error : colors.border,
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = colors.green;
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = error
              ? colors.error
              : colors.border;
          }}
        />

        <button
          type="button"
          onClick={() => setVisible(!visible)}
          style={{
            position: "absolute",
            right: "12px",
            top: "50%",
            transform: "translateY(-50%)",
            border: "none",
            background: "transparent",
            color: colors.muted,
            fontSize: "12px",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          {visible ? "Hide" : "Show"}
        </button>
      </div>

      {error && (
        <p
          style={{
            color: colors.error,
            fontSize: "12px",
            margin: "6px 0 0",
          }}
        >
          {error}
        </p>
      )}
    </div>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: colors.background,
        color: colors.text,
        fontFamily: "'Inter Variable', sans-serif",
        padding: "25px 20px 40px",
      }}
    >
      {/* Header */}
      <header
        style={{
          width: "100%",
          maxWidth: "1120px",
          margin: "0 auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <Link
          to="/"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "9px",
            color: colors.text,
            textDecoration: "none",
          }}
        >
          <img
            src={logo}
            alt="BotWise"
            style={{ width: "35px", height: "35px", objectFit: "contain" }}
          />
          <span
            style={{
              fontFamily: "'Manrope Variable', sans-serif",
              fontSize: "21px",
              fontWeight: 800,
              letterSpacing: "-0.8px",
            }}
          >
            Bot<span style={{ color: colors.green }}>Wise</span>
          </span>
        </Link>

        <div style={{ fontSize: "13px", color: colors.muted }}>
          Already registered?{" "}
          <Link
            to="/company/login"
            style={{
              color: colors.green,
              textDecoration: "none",
              fontWeight: 600,
            }}
          >
            Log in
          </Link>
        </div>
      </header>

      {/* Registration content */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        style={{
          width: "100%",
          maxWidth: "590px",
          margin: "65px auto 0",
        }}
      >
        <div style={{ marginBottom: "27px" }}>
          <p
            style={{
              margin: "0 0 11px",
              color: colors.green,
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "1.2px",
              textTransform: "uppercase",
            }}
          >
            BOTWISE FOR BUSINESS
          </p>

          <h1
            style={{
              margin: "0",
              fontFamily: "'Manrope Variable', sans-serif",
              fontSize: "clamp(27px, 5vw, 35px)",
              lineHeight: 1.2,
              letterSpacing: "-1.2px",
              fontWeight: 750,
            }}
          >
            Create your company account
          </h1>

          <p
            style={{
              margin: "11px 0 0",
              color: colors.muted,
              fontSize: "14px",
              lineHeight: 1.7,
            }}
          >
            Set up your company and create its first administrator account.
          </p>
        </div>

        {/* Step indicator */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginBottom: "23px",
          }}
        >
          {[1, 2].map((number) => (
            <div
              key={number}
              style={{
                display: "flex",
                alignItems: "center",
                flex: number === 1 ? 1 : "initial",
              }}
            >
              <div
                style={{ display: "flex", alignItems: "center", gap: "9px" }}
              >
                <div
                  style={{
                    width: "29px",
                    height: "29px",
                    borderRadius: "50%",
                    display: "grid",
                    placeItems: "center",
                    background: step >= number ? colors.green : "#E8ECE9",
                    color: step >= number ? "#FFFFFF" : colors.muted,
                    fontSize: "12px",
                    fontWeight: 700,
                    fontFamily: "'Manrope Variable', sans-serif",
                  }}
                >
                  {number}
                </div>

                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: step === number ? 700 : 500,
                    color: step === number ? colors.text : colors.muted,
                    whiteSpace: "nowrap",
                  }}
                >
                  {number === 1 ? "Company details" : "Administrator"}
                </span>
              </div>

              {number === 1 && (
                <div
                  style={{
                    height: "1px",
                    flex: 1,
                    background: colors.border,
                    margin: "0 15px",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        {/* Form */}
        <div
          style={{
            background: colors.surface,
            border: `1px solid ${colors.border}`,
            borderRadius: "10px",
            padding: "clamp(20px, 5vw, 32px)",
            boxShadow: "0 8px 30px rgba(20, 45, 30, 0.035)",
          }}
        >
          <AnimatePresence mode="wait">
            {step === 1 ? (
              <motion.div
                key="company"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ marginBottom: "23px" }}>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "'Manrope Variable', sans-serif",
                      fontSize: "19px",
                      fontWeight: 700,
                    }}
                  >
                    Company information
                  </h2>
                  <p
                    style={{
                      color: colors.muted,
                      fontSize: "13px",
                      margin: "7px 0 0",
                    }}
                  >
                    Tell us a little about the business using BotWise.
                  </p>
                </div>

                <div style={inputGrid}>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field
                      label="Company name"
                      name="companyName"
                      value={form.companyName}
                      onChange={updateField}
                      placeholder="e.g. Acme Technologies"
                      required
                      maxLength={100}
                      error={errors.companyName}
                    />
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field
                      label="Business address"
                      name="address"
                      value={form.address}
                      onChange={updateField}
                      placeholder="Street, city, state, country"
                      required
                      maxLength={200}
                      error={errors.address}
                    />
                  </div>

                  <Field
                    label="Company email"
                    name="contactEmail"
                    type="email"
                    value={form.contactEmail}
                    onChange={updateField}
                    placeholder="contact@company.com"
                    required
                    maxLength={254}
                    error={errors.contactEmail}
                  />

                  <Field
                    label="Phone number"
                    name="contactPhone"
                    type="tel"
                    value={form.contactPhone}
                    onChange={updateField}
                    placeholder="+91 98765 43210"
                    maxLength={15}
                  />

                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field
                      label="Company website"
                      name="website"
                      type="url"
                      value={form.website}
                      onChange={updateField}
                      placeholder="https://www.company.com"
                      maxLength={150}
                      error={errors.website}
                      required={true}
                    />
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginTop: "28px",
                  }}
                >
                  <button
                    type="button"
                    onClick={handleNext}
                    style={buttonStyle}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = colors.greenHover;
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = colors.green;
                    }}
                  >
                    Continue to administrator{" "}
                    <span style={{ marginLeft: 9 }}>→</span>
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="administrator"
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
              >
                <div style={{ marginBottom: "23px" }}>
                  <h2
                    style={{
                      margin: 0,
                      fontFamily: "'Manrope Variable', sans-serif",
                      fontSize: "19px",
                      fontWeight: 700,
                    }}
                  >
                    Create administrator account
                  </h2>
                  <p
                    style={{
                      color: colors.muted,
                      fontSize: "13px",
                      margin: "7px 0 0",
                      lineHeight: 1.6,
                    }}
                  >
                    This person will become the first administrator of your
                    company workspace.
                  </p>
                </div>

                <div style={inputGrid}>
                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field
                      label="Full name"
                      name="fullName"
                      value={form.fullName}
                      onChange={updateField}
                      placeholder="Enter administrator's full name"
                      required
                      maxLength={100}
                      error={errors.fullName}
                    />
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    <Field
                      label="Administrator email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={updateField}
                      placeholder="you@company.com"
                      required
                      maxLength={254}
                      error={errors.email}
                    />
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    {passwordField(
                      "password",
                      "Password",
                      form.password,
                      "Create a password",
                      showPassword,
                      setShowPassword,
                      errors.password,
                    )}
                    <p
                      style={{
                        margin: "6px 0 0",
                        color: colors.muted,
                        fontSize: "11px",
                      }}
                    >
                      Use at least 8 characters.
                    </p>
                  </div>

                  <div style={{ gridColumn: "1 / -1" }}>
                    {passwordField(
                      "confirmPassword",
                      "Confirm password",
                      form.confirmPassword,
                      "Enter your password again",
                      showConfirmPassword,
                      setShowConfirmPassword,
                      errors.confirmPassword,
                    )}
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: "12px",
                    marginTop: "28px",
                  }}
                >
                  <button
                    type="button"
                    onClick={handleBack}
                    style={secondaryButtonStyle}
                  >
                    ← Back
                  </button>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    style={{
                      ...buttonStyle,
                      opacity: isSubmitting ? 0.7 : 1,
                      cursor: isSubmitting ? "not-allowed" : "pointer",
                    }}
                  >
                    {isSubmitting
                      ? "Creating account..."
                      : "Create company account"}
                  </button>
                </div>

                {notice && (
                  <p
                    role="status"
                    style={{
                      margin: "17px 0 0",
                      padding: "12px",
                      borderRadius: "7px",
                      background:
                        noticeType === "error" ? "#FDECEC" : colors.lightGreen,
                      color:
                        noticeType === "error" ? colors.error : colors.green,
                      fontSize: "13px",
                      lineHeight: 1.6,
                    }}
                  >
                    {notice}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <p
          style={{
            margin: "20px auto 0",
            maxWidth: "440px",
            textAlign: "center",
            color: colors.muted,
            fontSize: "11px",
            lineHeight: 1.7,
          }}
        >
          By creating an account, you confirm that you are authorized to
          register this company on BotWise. Your registration will be reviewed
          before workspace access is activated.
        </p>

        <div
          style={{
            textAlign: "center",
            marginTop: "34px",
            color: "#929B95",
            fontSize: "11px",
          }}
        >
          © {new Date().getFullYear()} BotWise. All rights reserved.
        </div>
      </motion.section>
    </div>
  );
}

export default CompanyRegistration;
