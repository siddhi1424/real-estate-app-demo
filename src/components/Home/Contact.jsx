import React, { useState } from "react";
import { useFormik } from "formik";
import * as yup from "yup";
import { FaUser, FaEnvelope, FaPhoneAlt } from "react-icons/fa";
import { motion } from "framer-motion";
import image from "../../assets/building1.jpg";

const ContactSchema = yup.object({
  fullname: yup.string().min(3, "Too short").required("Full name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone number is required"),
});

const initialValues = {
  fullname: "",
  email: "",
  phone: "",
};

const Contact = () => {
  const [showForm, setShowForm] = useState(false);

  const { handleSubmit, handleChange, handleBlur, values, errors, touched } =
    useFormik({
      initialValues,
      validationSchema: ContactSchema,
      onSubmit: (values, { resetForm }) => {
        console.log(values);
        alert("We will contact you shortly");
        resetForm();
      },
    });

  return (
    <section
      id="contact"
      className="bg-gray-100 py-20 flex justify-center px-4"
    >
      <div className="relative w-full max-w-5xl h-[440px] bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* LEFT INFO PANEL */}
        <motion.div
          animate={{ x: showForm ? "-100%" : "0%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute left-0 top-0 w-full h-full bg-green-600 text-white p-10 flex flex-col  justify-center"
        >
          <img
            src={image}
            alt="Property"
            className="absolute inset-0 w-full h-full object-cover"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60"></div>

          {/* Content */}
          <div className="relative z-10 h-full text-white p-10 flex flex-col justify-center">
            <h2 className="text-4xl font-bold mb-4">Let’s Talk</h2>

            <p className="mb-6 text-gray-200">
              Get expert help in finding your perfect property in Dubai.
            </p>

            <ul className="space-y-2 text-sm mb-6">
              <li>✔ Verified Listings</li>
              <li>✔ Trusted Advisors</li>
              <li>✔ Best Price Guarantee</li>
              <li>✔ 24/7 Support</li>
            </ul>

            <button
              onClick={() => setShowForm(true)}
              className="bg-green-600 hover:bg-green-700 transition px-6 py-3 rounded-lg font-semibold w-fit"
            >
              Contact Us
            </button>
            <p>
              Note: This is a demo form. No real user data is collected or
              stored.
            </p>
          </div>
        </motion.div>

        {/* RIGHT FORM PANEL */}
        <motion.form
          onSubmit={handleSubmit}
          noValidate
          animate={{ x: showForm ? "0%" : "100%" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute right-0 top-0 w-full h-full p-10 flex flex-col justify-center space-y-5"
        >
          <h3 className="text-2xl font-bold mb-2">Request Callback</h3>
          {/* FULL NAME */}
          <div>
            <div className="relative">
              <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="fullname"
                value={values.fullname}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Full Name"
                className="w-full pl-10 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            {errors.fullname && touched.fullname && (
              <p className="text-red-500 text-sm mt-1">{errors.fullname}</p>
            )}
          </div>
          {/* EMAIL */}
          <div>
            <div className="relative">
              <FaEnvelope className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="email"
                name="email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Email Address"
                className="w-full pl-10 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            {errors.email && touched.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>
          {/* PHONE */}
          <div>
            <div className="relative">
              <FaPhoneAlt className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                name="phone"
                value={values.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Phone Number"
                className="w-full pl-10 py-3 border rounded-lg focus:ring-2 focus:ring-green-500 outline-none"
              />
            </div>
            {errors.phone && touched.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
            )}
          </div>
          <button
            type="submit"
            className="bg-green-600 hover:bg-green-700 transition text-white py-3 rounded-lg font-semibold"
          >
            Request Callback
          </button>
          <button
            type="button"
            onClick={() => setShowForm(false)}
            className="text-sm text-gray-500 underline text-center"
          >
            Go Back
          </button>
          <p>
            Note: This is a demo form. No real user data is collected or stored.
          </p>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
