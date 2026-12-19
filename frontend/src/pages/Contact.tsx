import { assets } from "@/assets/assets";
import Footer from "@/components/Footer";
import Newsletter from "@/components/Newsletter";
import { useSendMessageMutation } from "@/services/contactApi";
import { useState } from "react";
import { toast } from "sonner";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    message: "",
  });

  const validate = () => {
    const newErrors = { name: "", email: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Please enter your name";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Please enter your email";
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (formData.message.trim().length < 5) {
      newErrors.message = "Message must be at least 5 characters";
    }

    setErrors(newErrors);

    return !newErrors.name && !newErrors.email && !newErrors.message;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name in errors) setErrors({ ...errors, [name]: "" });
  };

  const [sendMessage, { isLoading }] = useSendMessageMutation();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      await sendMessage(formData).unwrap();

      toast.success("Your message has been sent. Thank you!");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const inputClass =
    "w-full border border-gray-200 bg-white/60 px-4 py-4 outline-none focus:border-[#e0a43c] transition";
  const labelClass = "text-base font-semibold tracking-wide";
  const star = <span className="text-[22px] ml-0.5  text-red-500">*</span>;

  return (
    <div>
      <div className="w-full">
        <div className="relative urbanist text-white">
          <img
            className="w-full h-48 sm:h-64 md:h-80 object-cover"
            src={assets.about}
            alt="about"
          />

          <div className="absolute inset-0 bg-black/50 urbanist" />

          <h1 className="absolute inset-0 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-semibold tracking-wider">
            Contact Us{" "}
          </h1>
        </div>
      </div>

      <div className="mt-25 urbanist ">
        <h1 className="tracking-wider text-[35px] font-semibold text-center">
          Contact Form
        </h1>
        <hr className=" mx-auto mt-5  w-14  border-orange-400" />

        <div className="mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col gap-8"
          >
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="flex flex-col gap-3">
                <label className={labelClass} htmlFor="name">
                  Name{star}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.name ? "border-red-500" : ""}`}
                />
                {errors.name && <p className="text-red-600">{errors.name}</p>}
              </div>

              <div className="flex flex-col gap-3">
                <label className={labelClass} htmlFor="email">
                  Email Address{star}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`${inputClass} ${errors.email ? "border-red-500" : ""}`}
                />
                {errors.email && <p className="text-red-600">{errors.email}</p>}
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <label className={labelClass} htmlFor="message">
                Your Message{star}
              </label>
              <textarea
                id="message"
                name="message"
                rows={10}
                value={formData.message}
                onChange={handleChange}
                className={`${inputClass} ${errors.message ? "border-red-500" : ""}`}
              />
              {errors.message && (
                <p className="text-red-600">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="mx-auto bg-black px-16 py-4 text-sm font-medium uppercase tracking-[5px] transition-colors duration-500 ease-in-out text-white cursor-pointer hover:bg-orange-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Sending..." : "Submit"}
            </button>
          </form>
        </div>
      </div>

      <Newsletter />
      <Footer />
    </div>
  );
};

export default Contact;
