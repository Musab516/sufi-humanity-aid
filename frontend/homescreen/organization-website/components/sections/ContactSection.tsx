
import {
  Phone,
  Mail,
  MapPin,
} from "lucide-react";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "Add SHA phone number",
  },
  {
    icon: Mail,
    label: "Email",
    value: "Add SHA email address",
  },
  {
    icon: MapPin,
    label: "Office Address",
    value: "Add SHA office address",
  },
];

export default function ContactSection() {
  return (
    <section className="w-full bg-[#f5f2e9] px-6 py-14 sm:px-10 sm:py-16 md:px-16 lg:px-20 lg:py-20 xl:px-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">

        {/* CONTACT INFORMATION */}
        <div className="relative flex min-h-[300px] flex-col overflow-hidden rounded-[28px] bg-[#073d29] p-8 text-white sm:p-10 lg:min-h-[430px]">
          {/* Decorative circles */}
          <div className="pointer-events-none absolute -bottom-16 -right-8 h-52 w-52 rounded-full bg-[#0b593d]/80" />
<div className="pointer-events-none absolute -bottom-20 right-[-65px] h-56 w-56 rounded-full bg-[#052c20]/90" />
          <div className="relative z-10">
            <h2
              className="text-3xl font-medium text-white"
              style={{ fontFamily: "var(--font-source-serif), serif" }}
            >
              Contact Information
            </h2>

            <p
              className="mt-3 text-sm leading-6 text-white/80"
              style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
            >
              Got questions or ideas? Let’s connect!
            </p>
          </div>

          <div className="relative z-10 mt-14 space-y-7 sm:mt-16">
            {contactDetails.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.label} className="flex items-start gap-4">
                  <Icon
                    size={19}
                    strokeWidth={2}
                    className="mt-0.5 shrink-0 text-[#f5f2e9]"
                  />

                  <div>
                    <p
                      className="text-xs font-semibold uppercase tracking-wider text-white/70"
                      style={{
                        fontFamily: "var(--font-libre-franklin), sans-serif",
                      }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="mt-1 text-sm leading-6 text-white"
                      style={{
                        fontFamily: "var(--font-libre-franklin), sans-serif",
                      }}
                    >
                      {item.value}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* MESSAGE FORM */}
        <div className="py-2 lg:py-4">
          <form className="space-y-7">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="firstName"
                  className="text-sm font-medium text-[#073d29]"
                  style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
                >
                  First Name
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  placeholder="Your first name"
                  required
                  className="mt-3 w-full border-b border-[#073d29]/35 bg-transparent pb-3 text-sm text-[#073d29] outline-none placeholder:text-gray-400 focus:border-[#087b35]"
                />
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="text-sm font-medium text-[#073d29]"
                  style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  placeholder="Your last name"
                  className="mt-3 w-full border-b border-[#073d29]/35 bg-transparent pb-3 text-sm text-[#073d29] outline-none placeholder:text-gray-400 focus:border-[#087b35]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-[#073d29]"
                  style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
                >
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Your email address"
                  required
                  className="mt-3 w-full border-b border-[#073d29]/35 bg-transparent pb-3 text-sm text-[#073d29] outline-none placeholder:text-gray-400 focus:border-[#087b35]"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="text-sm font-medium text-[#073d29]"
                  style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
                >
                  Phone Number
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  placeholder="Your phone number"
                  className="mt-3 w-full border-b border-[#073d29]/35 bg-transparent pb-3 text-sm text-[#073d29] outline-none placeholder:text-gray-400 focus:border-[#087b35]"
                />
              </div>
            </div>

            {/* SUBJECT */}
            <fieldset>
              <legend
                className="text-sm font-medium text-[#073d29]"
                style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
              >
                Select Subject
              </legend>

              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                {["Volunteer", "Donation", "General Inquiry"].map((subject, index) => (
                  <label
                    key={subject}
                    className="flex cursor-pointer items-center gap-2 text-sm text-[#073d29]"
                    style={{
                      fontFamily: "var(--font-libre-franklin), sans-serif",
                    }}
                  >
                    <input
                      type="radio"
                      name="subject"
                      value={subject}
                      defaultChecked={index === 2}
                      className="h-4 w-4 accent-[#087b35]"
                    />
                    {subject}
                  </label>
                ))}
              </div>
            </fieldset>

            {/* MESSAGE */}
            <div>
              <label
                htmlFor="message"
                className="text-sm font-medium text-[#073d29]"
                style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={3}
                placeholder="Write your message..."
                required
                className="mt-3 w-full resize-none border-b border-[#073d29]/35 bg-transparent pb-3 text-sm text-[#073d29] outline-none placeholder:text-gray-400 focus:border-[#087b35]"
              />
            </div>

            <button
              type="submit"
              className="rounded-md bg-[#073d29] px-6 py-3 text-sm font-medium text-white transition-colors duration-300 hover:bg-[#0b593d]"
              style={{ fontFamily: "var(--font-libre-franklin), sans-serif" }}
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
