import { useState } from "react"; // ใช้สำหรับสร้าง state ใน component

function ProductForm() {
  // State สำหรับเก็บข้อมูลจาก input fields (Controlled Components)
  // name state: เก็บค่าจาก input name (บรรทัด 93-94)
  const [name, setName] = useState("");
  // image state: เก็บค่าจาก input image (บรรทัด 107-108)
  const [image, setImage] = useState("");
  // price state: เก็บค่าจาก input price (บรรทัด 121-122)
  const [price, setPrice] = useState("");
  // description state: เก็บค่าจาก textarea description (บรรทัด 135-136)
  const [description, setDescription] = useState("");
  // email state: เก็บค่าจาก input email (บรรทัด 153-154)
  const [email, setEmail] = useState("");

  // State สำหรับเก็บ error messages ของแต่ละ field
  // errors state: ใช้แสดง error messages ใต้ input fields (บรรทัด 97, 111, 125, 141-142, 157)
  // และถูกอัพเดทใน validateForm function (บรรทัด 62)
  const [errors, setErrors] = useState({
    name: "",      // error message สำหรับ name field (แสดงที่บรรทัด 97)
    image: "",     // error message สำหรับ image field (แสดงที่บรรทัด 111)
    price: "",     // error message สำหรับ price field (แสดงที่บรรทัด 125)
    description: "", // error message สำหรับ description field (แสดงที่บรรทัด 141-142)
    email: "",     // error message สำหรับ email field (แสดงที่บรรทัด 157)
  });

  // Function สำหรับตรวจสอบข้อมูลทั้งหมด
  // ถูกเรียกใช้ใน handleSubmit (บรรทัด 68)
  const validateForm = () => {
    // สร้าง object ใหม่สำหรับเก็บ error messages
    const newErrors = {
      name: "",
      image: "",
      price: "",
      description: "",
      email: "",
    };

    // Validate name: ตรวจสอบ name state (บรรทัด 4)
    // ถ้า name ว่างเปล่า ให้ตั้งค่า error message
    if (!name) {
      newErrors.name = "Name is required."; // error message นี้จะแสดงที่บรรทัด 97
    }

    // Validate image: ตรวจสอบ image state (บรรทัด 5)
    // ถ้า image ว่างเปล่า ให้ตั้งค่า error message
    if (!image) {
      newErrors.image = "Image is required."; // error message นี้จะแสดงที่บรรทัด 111
    }

    // Validate price: ตรวจสอบ price state (บรรทัด 6)
    // ถ้า price ว่างเปล่า ให้ตั้งค่า error message
    if (!price.toString()) {
      newErrors.price = "Price is required."; // error message นี้จะแสดงที่บรรทัด 125
    } else {
      // ถ้า price ไม่ว่าง ให้แปลงเป็นตัวเลขและตรวจสอบว่า >= 0 หรือไม่
      const priceNum = parseFloat(price); // แปลง price string เป็น number (price มาจากบรรทัด 6)
      if (isNaN(priceNum) || priceNum < 0) {
        newErrors.price = "Price cannot be less than 0."; // error message นี้จะแสดงที่บรรทัด 125
      }
    }

    // Validate description: ตรวจสอบ description state (บรรทัด 7)
    // ถ้า description ว่างเปล่า ให้ตั้งค่า error message
    if (!description) {
      newErrors.description = "Description is required."; // error message นี้จะแสดงที่บรรทัด 141-142
    }

    // Validate email: ตรวจสอบ email state (บรรทัด 8)
    // ถ้า email ว่างเปล่า ให้ตั้งค่า error message
    if (!email) {
      newErrors.email = "Email is required"; // error message นี้จะแสดงที่บรรทัด 157
    } else {
      // ถ้า email ไม่ว่าง ให้ตรวจสอบ format ด้วย regex
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(email)) { // ตรวจสอบ email state (บรรทัด 8)
        newErrors.email = "Invalid email format."; // error message นี้จะแสดงที่บรรทัด 157
      }
    }

    // อัพเดท errors state ด้วย newErrors object
    // errors state นี้จะถูกใช้แสดง error messages ใน JSX (บรรทัด 97, 111, 125, 141-142, 157)
    setErrors(newErrors);
    // คืนค่า true ถ้าไม่มี error (ทุก field ใน newErrors เป็น empty string)
    // คืนค่า false ถ้ามี error อย่างน้อย 1 field
    return !Object.values(newErrors).some((error) => error !== "");
  };

  // Function สำหรับจัดการเมื่อ submit form
  // ถูกเรียกใช้เมื่อผู้ใช้กดปุ่ม submit (บรรทัด 83, 160)
  const handleSubmit = (e) => {
    e.preventDefault(); // ป้องกันการ reload หน้าเว็บ
    // เรียกใช้ validateForm เพื่อตรวจสอบข้อมูล
    // ถ้า validateForm คืนค่า true (ข้อมูลถูกต้องทั้งหมด)
    if (validateForm()) {
      // สร้าง object สำหรับเก็บข้อมูล product
      const productData = {
        name: name,                    // ใช้ name state จากบรรทัด 4
        price: parseFloat(price),      // แปลง price state (บรรทัด 6) เป็น number
        image: image,                  // ใช้ image state จากบรรทัด 5
        description: description,      // ใช้ description state จากบรรทัด 7
        email: email,                  // ใช้ email state จากบรรทัด 8
      };

      // แสดง alert ด้วยข้อมูล productData ในรูปแบบ JSON
      alert(JSON.stringify(productData, null, 4));
    }
    // ถ้า validateForm คืนค่า false (มี error) จะไม่ทำอะไร (error messages จะแสดงอยู่แล้ว)
  };

  return (
    // form element: เมื่อ submit จะเรียก handleSubmit (บรรทัด 66)
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      {/* Name input field */}
      <div className="input-container">
        <label>
          Name
          {/* Controlled Component: value เชื่อมกับ name state (บรรทัด 4) */}
          {/* onChange อัพเดท name state ผ่าน setName (บรรทัด 4) */}
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            value={name}                                    // แสดงค่าจาก name state (บรรทัด 4)
            onChange={(e) => setName(e.target.value)}      // อัพเดท name state (บรรทัด 4) เมื่อผู้ใช้พิมพ์
          />
        </label>
        {/* แสดง error message ถ้ามี error ใน errors.name (อัพเดทที่บรรทัด 29, 62) */}
        {errors.name && <div className="error-message">{errors.name}</div>}
      </div>
      {/* Image input field */}
      <div className="input-container">
        <label>
          Image Url
          {/* Controlled Component: value เชื่อมกับ image state (บรรทัด 5) */}
          {/* onChange อัพเดท image state ผ่าน setImage (บรรทัด 5) */}
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={image}                                    // แสดงค่าจาก image state (บรรทัด 5)
            onChange={(e) => setImage(e.target.value)}      // อัพเดท image state (บรรทัด 5) เมื่อผู้ใช้พิมพ์
          />
        </label>
        {/* แสดง error message ถ้ามี error ใน errors.image (อัพเดทที่บรรทัด 34, 62) */}
        {errors.image && <div className="error-message">{errors.image}</div>}
      </div>
      {/* Price input field */}
      <div className="input-container">
        <label>
          Price
          {/* Controlled Component: value เชื่อมกับ price state (บรรทัด 6) */}
          {/* onChange อัพเดท price state ผ่าน setPrice (บรรทัด 6) */}
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={price}                                    // แสดงค่าจาก price state (บรรทัด 6)
            onChange={(e) => setPrice(e.target.value)}      // อัพเดท price state (บรรทัด 6) เมื่อผู้ใช้พิมพ์
          />
        </label>
        {/* แสดง error message ถ้ามี error ใน errors.price (อัพเดทที่บรรทัด 39, 43, 62) */}
        {errors.price && <div className="error-message">{errors.price}</div>}
      </div>
      {/* Description textarea field */}
      <div className="input-container">
        <label>
          Description
          {/* Controlled Component: value เชื่อมกับ description state (บรรทัด 7) */}
          {/* onChange อัพเดท description state ผ่าน setDescription (บรรทัด 7) */}
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={description}                                    // แสดงค่าจาก description state (บรรทัด 7)
            onChange={(e) => setDescription(e.target.value)}      // อัพเดท description state (บรรทัด 7) เมื่อผู้ใช้พิมพ์
            rows={4}
            cols={30}
          />
        </label>
        {/* แสดง error message ถ้ามี error ใน errors.description (อัพเดทที่บรรทัด 49, 62) */}
        {errors.description && (
          <div className="error-message">{errors.description}</div>
        )}
      </div>
      {/* Email input field */}
      <div className="input-container">
        <label>
          User's email
          {/* Controlled Component: value เชื่อมกับ email state (บรรทัด 8) */}
          {/* onChange อัพเดท email state ผ่าน setEmail (บรรทัด 8) */}
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={email}                                    // แสดงค่าจาก email state (บรรทัด 8)
            onChange={(e) => setEmail(e.target.value)}      // อัพเดท email state (บรรทัด 8) เมื่อผู้ใช้พิมพ์
          />
        </label>
        {/* แสดง error message ถ้ามี error ใน errors.email (อัพเดทที่บรรทัด 54, 58, 62) */}
        {errors.email && <div className="error-message">{errors.email}</div>}
      </div>
      {/* Submit button */}
      <div className="form-actions">
        {/* เมื่อกดปุ่มนี้จะ trigger onSubmit event ของ form (บรรทัด 83) */}
        {/* ซึ่งจะเรียก handleSubmit function (บรรทัด 66) */}
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
