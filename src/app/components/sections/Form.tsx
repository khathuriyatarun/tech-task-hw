"use client";

import { useState } from "react";

const Form = () => {
  const [values, setValues] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: false,
    email: false,
    message: false,
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {
      name: values.name.trim() === "",
      email:
        values.email.trim() === "" ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email),
      message: values.message.trim() === "",
    };

    setErrors(newErrors);

    return !Object.values(newErrors).some(Boolean);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setValues({ name: "", email: "", message: "" });
    setErrors({ name: false, email: false, message: false });
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex flex-col items-center md:flex-row p-[58px] gap-[38px]">
        <p className="md:w-[305px] text-[26px] md:text-[48px]">
          QUESTION? WE ARE HERE TO HELP!
        </p>

        <div className="md:w-[60%]">
          <div className="flex flex-wrap justify-center md:justify-start gap-x-[38px] gap-y-3">
            <label>
              <p>NAME</p>
              <input
                name="name"
                value={values.name}
                onChange={handleChange}
                className="border-b-[1px] border-b-[#DDDDDD] w-[338px] md:w-[295px]"
                type="text"
              />
              <p
                className={`text-[#FF2929] mt-1.5 ${
                  errors.name ? "visible" : "invisible"
                }`}
              >
                This field is required
              </p>
            </label>

            <label>
              <p>EMAIL</p>
              <input
                name="email"
                value={values.email}
                onChange={handleChange}
                className="border-b-[1px] border-b-[#DDDDDD] w-[338px] md:w-[295px]"
                type="email"
              />
              <p
                className={`text-[#FF2929] mt-1.5 ${
                  errors.email ? "visible" : "invisible"
                }`}
              >
                This field is required
              </p>
            </label>

            <label>
              <p>MESSAGE</p>
              <textarea
                name="message"
                value={values.message}
                onChange={handleChange}
                className="border-b-[1px] border-b-[#DDDDDD] w-[338px] md:w-[295px]"
                rows={5}
              />
              <p
                className={`text-[#FF2929] mt-1.5 ${
                  errors.message ? "visible" : "invisible"
                }`}
              >
                This field is required
              </p>
            </label>
          </div>

          <button
            type="submit"
            className="w-full max-w-[338px] md:w-fit px-[64px] py-4 border-1 rounded-[50px] cursor-pointer"
          >
            SEND
          </button>
        </div>
      </div>
    </form>
  );
};

export default Form;
