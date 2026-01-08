import { useState } from "react";

// Validation functions - แต่ละ function มีหน้าที่เดียว (SRP: Validation Logic)
const validateName = (name) => (!name ? "Name is required." : "");
const validateImage = (image) => (!image ? "Image is required." : "");
const validatePrice = (price) => {
  if (!price.toString()) return "Price is required.";
  const priceNum = parseFloat(price);
  if (isNaN(priceNum) || priceNum < 0) return "Price cannot be less than 0.";
  return "";
};
const validateDescription = (description) => (!description ? "Description is required." : "");
const validateEmail = (email) => {
  if (!email) return "Email is required";
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email)) return "Invalid email format.";
  return "";
};

// Validation rules object - เก็บ validation functions ทั้งหมด
const validators = {
  name: validateName,
  image: validateImage,
  price: validatePrice,
  description: validateDescription,
  email: validateEmail,
};

function ProductForm() {
  // SRP: Form Data State - ข้อมูลฟอร์มที่เป็นกลุ่มเดียวกัน เก็บรวมใน object เดียว
  // name, price, image, description, email เป็นข้อมูลที่เกี่ยวข้องกันและเปลี่ยนพร้อมกัน
  const [formData, setFormData] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  // SRP: Validation State - แยกจาก form data เพราะเป็นคนละหน้าที่
  // errors state ใช้สำหรับแสดง validation messages (UI state)
  const [errors, setErrors] = useState({
    name: "",
    image: "",
    price: "",
    description: "",
    email: "",
  });

  // SRP: Form Input Handler - จัดการการอัพเดท form data เท่านั้น
  const handleChange = (field) => (e) => {
    setFormData((prev) => ({ ...prev, [field]: e.target.value }));
  };

  // SRP: Validation Logic - ตรวจสอบข้อมูลและอัพเดท errors state เท่านั้น
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;

    // Loop through validators เพื่อ validate แต่ละ field
    Object.keys(validators).forEach((field) => {
      const error = validators[field](formData[field]);
      newErrors[field] = error;
      if (error) isValid = false;
    });

    setErrors(newErrors);
    return isValid;
  };

  // SRP: Form Submission Handler - จัดการการ submit form เท่านั้น
  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      const productData = {
        name: formData.name,
        price: parseFloat(formData.price),
        image: formData.image,
        description: formData.description,
        email: formData.email,
      };
      alert(JSON.stringify(productData, null, 4));
    }
  };

  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>

      {/* Name input */}
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={formData.name}
            onChange={handleChange("name")}
          />
        </label>
        {errors.name && <div className="error-message">{errors.name}</div>}
      </div>

      {/* Image input */}
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image}
            onChange={handleChange("image")}
          />
        </label>
        {errors.image && <div className="error-message">{errors.image}</div>}
      </div>

      {/* Price input */}
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleChange("price")}
          />
        </label>
        {errors.price && <div className="error-message">{errors.price}</div>}
      </div>

      {/* Description textarea */}
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            placeholder="Enter description here"
            value={formData.description}
            onChange={handleChange("description")}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && (
          <div className="error-message">{errors.description}</div>
        )}
      </div>

      {/* Email input */}
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={formData.email}
            onChange={handleChange("email")}
          />
        </label>
        {errors.email && <div className="error-message">{errors.email}</div>}
      </div>

      {/* Submit button */}
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
