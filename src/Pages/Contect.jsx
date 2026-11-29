import { MdOutlineMail } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { IoLocationSharp } from "react-icons/io5";

export default function Contact() {
  return (
    <section id="contact" className="bg-black text-white py-16 px-6">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-center text-pink-600">
        Contact Me
      </h1>

      <div className="w-full max-w-80 h-1 bg-pink-600 mx-auto mt-5 rounded"></div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 mt-14">
        {/* Left Side */}
        <div>
          <h2 className="text-4xl font-bold text-pink-500">
            Let's Talk
          </h2>

          <p className="mt-5 text-gray-300 leading-8">
            I'm always open to discussing new opportunities, freelance
            projects, or collaborations. Feel free to contact me anytime.
            I'll get back to you as soon as possible.
          </p>

          <div className="mt-10 space-y-6">
            <div className="flex items-center gap-4">
              <MdOutlineMail className="text-3xl text-pink-500" />
              <span className="text-gray-300">
                kumarisomu2003@gmail.com
              </span>
            </div>

            <div className="flex items-center gap-4">
              <IoCall className="text-3xl text-pink-500" />
              <span className="text-gray-300">
                +91 8931035635
              </span>
            </div>

            <div className="flex items-center gap-4">
              <IoLocationSharp className="text-3xl text-pink-500" />
              <span className="text-gray-300">
                Lucknow, Uttar Pradesh, India
              </span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <form className="bg-gray-900 p-8 rounded-2xl shadow-lg space-y-6">
          <div>
            <label className="block mb-2 font-medium">
              Your Name
            </label>

            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Your Email
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-pink-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Your Message
            </label>

            <textarea
              rows="5"
              placeholder="Write your message..."
              className="w-full p-3 rounded-lg bg-gray-800 border border-gray-700 focus:border-pink-500 focus:outline-none resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-pink-600 hover:bg-pink-700 py-3 rounded-lg font-semibold transition duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}