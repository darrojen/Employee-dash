"use client";

import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { IoAddCircle } from "react-icons/io5";

const validationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email is required"),
  firstName: Yup.string().required("First name is required"),
  lastName: Yup.string().required("Last name is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export default function EmployeeFormDialog() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="p-6">
      <button
        onClick={() => setIsOpen(true)}
        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:cursor-pointer hover:bg-blue-600 flex gap-[7px]"
      >
        <IoAddCircle className="text-[25px]" />
        Add Employee
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0  bg-opacity-50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          ></div>

          {/* Modal */}
          <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-md p-6 z-50">
            <h2 className="text-xl font-bold mb-2 text-black">
              Add New Employee
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              Enter the employee details below.
            </p>

            <Formik
              initialValues={{
                email: "",
                firstName: "",
                lastName: "",
                password: "",
              }}
              validationSchema={validationSchema}
              onSubmit={(values, { resetForm }) => {
                console.log("Employee:", values);
                localStorage.setItem("createdUser", JSON.stringify(values));
                resetForm();
                setIsOpen(false);
              }}
            >
              {({ isSubmitting }) => (
                <Form className="space-y-4 text-black">
                  <div>
                    <label className="block text-sm font-medium">
                      First Name
                    </label>
                    <Field
                      type="text"
                      name="firstName"
                      className="w-full border border-gray-400 px-3 py-2 rounded-lg"
                    />
                    <ErrorMessage
                      name="firstName"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium">
                      Last Name
                    </label>
                    <Field
                      type="text"
                      name="lastName"
                      className="w-full border border-gray-400 px-3 py-2 rounded-lg"
                    />
                    <ErrorMessage
                      name="lastName"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium">Email</label>
                    <Field
                      type="email"
                      name="email"
                      className="w-full border border-gray-400 px-3 py-2 rounded-lg"
                    />
                    <ErrorMessage
                      name="email"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium">Password</label>
                    <Field
                      type="password"
                      name="password"
                      className="w-full border border-gray-400 px-3 py-2 rounded-lg"
                    />
                    <ErrorMessage
                      name="password"
                      component="div"
                      className="text-red-500 text-sm"
                    />
                  </div>

                  <div className="flex justify-end space-x-2 mt-4">
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="px-4 py-2 rounded-lg border hover:bg-gray-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-4 py-2 rounded-lg bg-blue-500 text-white hover:bg-blue-600 disabled:opacity-50"
                    >
                      {isSubmitting ? "Saving..." : "Save"}
                    </button>
                  </div>
                </Form>
              )}
            </Formik>
          </div>
        </div>
      )}
    </div>
  );
}
