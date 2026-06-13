"use client";

import React, { FormEvent, useEffect, useState } from "react";
import { CreatePatientPayload, Patient } from "../types/patient.types";

type PatientFormProps = {
  title: string;
  initialValues?: Partial<Patient>;
  onSubmit: (values: CreatePatientPayload) => Promise<void>;
  onClose: () => void;
};

const emptyForm: CreatePatientPayload = {
  firstName: "",
  lastName: "",
  email: "",
  phoneNumber: "",
  dob: "",
};

const PatientForm: React.FC<PatientFormProps> = ({
  title,
  initialValues,
  onSubmit,
  onClose,
}) => {
  const [form, setForm] = useState<CreatePatientPayload>(emptyForm);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialValues) {
      setForm({
        firstName: initialValues.firstName || "",
        lastName: initialValues.lastName || "",
        email: initialValues.email || "",
        phoneNumber: initialValues.phoneNumber || "",
        dob: initialValues.dob || "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [initialValues]);

  const handleChange = (field: keyof CreatePatientPayload, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      await onSubmit(form);
      onClose();
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to save patient";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{title}</h2>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="form">
          <div className="form-row">
            <label>
              First name
              <input
                value={form.firstName}
                onChange={(e) => handleChange("firstName", e.target.value)}
                required
                minLength={2}
                maxLength={100}
              />
            </label>

            <label>
              Last name
              <input
                value={form.lastName}
                onChange={(e) => handleChange("lastName", e.target.value)}
                required
                minLength={2}
                maxLength={100}
              />
            </label>
          </div>

          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => handleChange("email", e.target.value)}
              required
            />
          </label>

          <label>
            Phone number
            <input
              value={form.phoneNumber}
              onChange={(e) => handleChange("phoneNumber", e.target.value)}
              required
              pattern="^\+?[1-9]\d{6,14}$"
              placeholder="+1234567890"
            />
          </label>

          <label>
            Date of birth
            <input
              type="date"
              value={form.dob}
              onChange={(e) => handleChange("dob", e.target.value)}
              required
            />
          </label>

          {error && <p className="error">{error}</p>}

          <div className="modal-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PatientForm;
