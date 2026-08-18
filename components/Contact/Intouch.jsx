import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Toast } from "@base-ui/react";
import { toast } from "../ui/toast";

const schema = z.object({
  name: z
    .string()
    .min(3, "Name must be at least 3 characters")
    .max(8, "Name must not be more than 8 characters"),
  email: z.email("Invalid email"),
  feedback: z
    .string()
    .min(10, "Message must be more than 10 Characterrs")
    .max(150, "Mesaage must be less than 150 charcters"),
    phone: z.string().optional()
});
const Intouch = () => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema) });
  const SubmitFn = (data) => {
    console.log(data);
    toast.add({
      title: "Success !!",
      description: `Hello ${data.name}, your message has been sent successfully`
    })
    reset();
  };
  return (
    <section className="min-h-screen w-full px-30 py-10 ">
      <div className=" flex justify-between">
        <div className="w-85 flex flex-col justify-center items-center ">
          <h1 className="text-4xl font-bold">Get In Touch</h1>
          <p className="text-xl  text-center ">
            Feel free to contact us and we'll get back to you as soon as we can.
            We're here to help you with any questions or support you need.
          </p>
        </div>
        <form onSubmit={handleSubmit(SubmitFn)} className="flex flex-col gap-5">
          <div>
            <h1 className="text-2xl font-bold">Name</h1>
            <input
              className="h-15 w-130 p-5 bg-gray-300 rounded-md "
              type="text"
              placeholder="Enter Your Name"
              {...register("name")}
            />
            {errors.name && (
              <p className="text-sm text-red-500">{errors.name.message}</p>
            )}
          </div>
          <div>
            <h1 className="text-2xl font-bold">Email</h1>
            <input
              className="h-15 w-130 p-5 bg-gray-300 rounded-md "
              type="Email"
              placeholder="Enter Your Email"
              {...register("email")}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div className="flex flex-col">
            <label className="text-2xl font-bold" htmlFor="">Phone</label>
            <input  className="h-15 w-130 p-5 bg-gray-300 rounded-md " type="number" placeholder="Enter your phone number here" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Leave A Message</h1>
            <textarea
              className="w-130 h-50 p-5 bg-gray-300 text-gray-400"
              name="text"
              placeholder="Message"
              {...register("feedback")}
            >
             
            </textarea>
             {errors.feedback && (
                <p className="text-sm text-red-500">
                  {errors.feedback.message}
                </p>
              )} 
          </div>
          <button type="submit" className="bg-green-800 text-white p-5">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default Intouch;
