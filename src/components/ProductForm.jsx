import { useState } from "react";

const validateName = (name) => {
  if (!name || name.trim() === "") {
    return "Name is required.";
  }
  return "";
};

const validateImage = (image) => {
  if (!image || image.trim() === "") {
    return "Image is required.";
  }
  return "";
};

const validatePrice = (price) => {
  if (!price || price.trim() === "") {
    return "Price is required.";
  }
  if (Number(price) < 0) {
    return "Price cannot be less than 0.";
  }
  return "";
};

const validateDescription = (description) => {
  if (!description || description.trim() === "") {
    return "Description is required.";
  }
  return "";
};

const validateEmail = (email) => {
  if (!email || email.trim() === "") {
    return "Email is required.";
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return "Invalid email format.";
  }
  return "";
};

const handleFormSubmit = (formData, setErrors) => {
  const errors = {
    name: validateName(formData.name),
    image: validateImage(formData.image),
    price: validatePrice(formData.price),
    description: validateDescription(formData.description),
    email: validateEmail(formData.email),
  };

  setErrors(errors);

  const hasErrors = Object.values(errors).some((error) => error !== "");
  if (hasErrors) {
    return false;
  }

  alert(JSON.stringify(formData));
  return true;
};

function ProductForm() {
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleFormSubmit(formData, setErrors);
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <div className="form-header">
        <h1>Create Product Form</h1>
        <p className="form-subtitle">Fill in the details to create a new product</p>
      </div>
      
      <div className="form-body">
        <div className={`input-container ${errors.name ? "error" : ""}`}>
          <label htmlFor="name">
            <span className="label-text">Product Name</span>
            <span className="required-indicator">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter product name here"
            onChange={(e) => handleInputChange("name", e.target.value)}
            required
            value={formData.name}
            className={errors.name ? "input-error" : ""}
          />
          {errors.name && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              {errors.name}
            </div>
          )}
        </div>

        <div className={`input-container ${errors.image ? "error" : ""}`}>
          <label htmlFor="image">
            <span className="label-text">Image URL</span>
            <span className="required-indicator">*</span>
          </label>
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image URL here"
            onChange={(e) => handleInputChange("image", e.target.value)}
            required
            value={formData.image}
            className={errors.image ? "input-error" : ""}
          />
          {errors.image && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              {errors.image}
            </div>
          )}
        </div>

        <div className={`input-container ${errors.price ? "error" : ""}`}>
          <label htmlFor="price">
            <span className="label-text">Price</span>
            <span className="required-indicator">*</span>
          </label>
          <div className="input-wrapper">
            <span className="currency-symbol">฿</span>
            <input
              id="price"
              name="price"
              type="number"
              placeholder="0.00"
              onChange={(e) => handleInputChange("price", e.target.value)}
              required
              value={formData.price}
              className={errors.price ? "input-error" : ""}
              min="0"
              step="0.01"
            />
          </div>
          {errors.price && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              {errors.price}
            </div>
          )}
        </div>

        <div className={`input-container ${errors.description ? "error" : ""}`}>
          <label htmlFor="description">
            <span className="label-text">Description</span>
            <span className="required-indicator">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Enter product description here"
            onChange={(e) => handleInputChange("description", e.target.value)}
            rows={5}
            required
            value={formData.description}
            className={errors.description ? "input-error" : ""}
          />
          {errors.description && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              {errors.description}
            </div>
          )}
        </div>

        <div className={`input-container ${errors.email ? "error" : ""}`}>
          <label htmlFor="email">
            <span className="label-text">Email Address</span>
            <span className="required-indicator">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="your.email@example.com"
            onChange={(e) => handleInputChange("email", e.target.value)}
            required
            value={formData.email}
            className={errors.email ? "input-error" : ""}
          />
          {errors.email && (
            <div className="error-message">
              <span className="error-icon">⚠</span>
              {errors.email}
            </div>
          )}
        </div>
      </div>

      <div className="form-actions">
        <button type="submit" className="submit-button">
          <span className="button-text">Create Product</span>
        </button>
      </div>
    </form>
  );
}

export default ProductForm;
