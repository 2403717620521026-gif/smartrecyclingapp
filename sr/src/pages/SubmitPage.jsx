import React from "react";

const SubmitPage = ({
  submitForm,
  submitError,
  onChange,
  onSubmit,
  imagePreviewUrl
}) => {
  return (
    <section className="page-section">
      <div className="section-header">
        <div className="section-kicker">Submit Recycling Proof</div>
        <h2 className="section-title">Upload your recycling activity</h2>
      </div>

      <div className="card">
        <form onSubmit={onSubmit}>
          <div className="form-grid">
            <div className="form-field">
              <label>Waste Type</label>
              <select
                name="wasteType"
                value={submitForm.wasteType}
                onChange={onChange}
              >
                <option value="">Select type</option>
                <option value="plastic">Plastic</option>
                <option value="paper">Paper</option>
                <option value="ewaste">E‑Waste</option>
                <option value="metal">Metal</option>
              </select>
            </div>
            <div className="form-field">
              <label>Quantity (kg)</label>
              <input
                type="number"
                name="quantity"
                value={submitForm.quantity}
                onChange={onChange}
                placeholder="e.g., 2.5"
              />
            </div>
            <div className="form-field">
              <label>Location</label>
              <input
                type="text"
                name="location"
                value={submitForm.location}
                onChange={onChange}
                placeholder="Campus / Apartment / NGO"
              />
            </div>
            <div className="form-field">
              <label>Proof Image (local upload)</label>
              <input
                type="file"
                name="imageFile"
                accept="image/*"
                onChange={onChange}
              />
              {imagePreviewUrl && (
                <img
                  src={imagePreviewUrl}
                  alt="Preview"
                  style={{
                    marginTop: "0.4rem",
                    maxWidth: "120px",
                    borderRadius: "8px",
                    border: "1px solid #e5e7eb"
                  }}
                />
              )}
            </div>
          </div>

          {submitError && (
            <p
              style={{
                color: "var(--danger)",
                fontSize: "0.8rem",
                marginTop: "0.5rem"
              }}
            >
              {submitError}
            </p>
          )}

          <div className="form-actions-row">
            <button type="submit" className="btn-small btn-secondary">
              Submit Proof
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default SubmitPage;