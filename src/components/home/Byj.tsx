"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type PopupType = "success" | "error";

export default function Byj() {
  const [showPopup, setShowPopup] = useState(false);
  const [popupType, setPopupType] = useState<PopupType>("success");

  
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });

  
  useEffect(() => {
    if (!showPopup) return;

    const t = setTimeout(() => setShowPopup(false), 2200);
    return () => clearTimeout(t);
  }, [showPopup]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const allFilled =
      form.firstName.trim() &&
      form.lastName.trim() &&
      form.email.trim() &&
      form.phone.trim() &&
      form.message.trim();

    if (!allFilled) {
      setPopupType("error");
      setShowPopup(true);
      return;
    }

    setPopupType("success");
    setShowPopup(true);

    
    setForm({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
  };

  return (
    <section className="w-full mt-10 lg:mt-16">
      {/* ✅ Popup Overlay */}
      <div
        className={[
          "fixed inset-0 z-[9999] flex items-center justify-center",
          "transition-all duration-200",
          showPopup ? "opacity-100" : "pointer-events-none opacity-0",
        ].join(" ")}
      >
        {/* Backdrop */}
        <button
          type="button"
          aria-label="Close popup"
          onClick={() => setShowPopup(false)}
          className={[
            "absolute inset-0 bg-black/25 backdrop-blur-[2px]",
            "transition-opacity duration-200",
            showPopup ? "opacity-100" : "opacity-0",
          ].join(" ")}
        />

        {/* Modal */}
        <div
          className={[
            "relative z-10 w-[320px] rounded-[22px] bg-white px-6 py-5",
            "shadow-[0_25px_70px_rgba(0,0,0,0.18)]",
            "transition-all duration-200 ease-out",
            showPopup ? "scale-100 translate-y-0" : "scale-[0.96] translate-y-2",
          ].join(" ")}
        >
          <div className="flex items-start gap-3">
            <div
              className={[
                "flex h-[42px] w-[42px] items-center justify-center rounded-[14px]",
                popupType === "success"
                  ? "bg-[#004E97]/10"
                  : "bg-[#FFB800]/20",
              ].join(" ")}
            >
              <span
                className={[
                  "text-[18px]",
                  popupType === "success" ? "text-[#004E97]" : "text-[#0B4A87]",
                ].join(" ")}
              >
                {popupType === "success" ? "✓" : "!"}
              </span>
            </div>

            <div className="flex-1">
              {popupType === "success" ? (
                <>
                  <p className="text-[14px] font-semibold text-[#004E97]">
                    Submitted Successfully
                  </p>
                  <p className="mt-[4px] text-[12px] leading-[16px] text-[#2E6DA4] opacity-90">
                    Thanks! Our team will contact you shortly.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[14px] font-semibold text-[#0B4A87]">
                    Please fill all fields
                  </p>
                  <p className="mt-[4px] text-[12px] leading-[16px] text-[#2E6DA4] opacity-90">
                    All inputs are required before submitting.
                  </p>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowPopup(false)}
              className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#004E97]/10 text-[#004E97] hover:bg-[#004E97]/15"
              aria-label="Close"
            >
              ✕
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-[1240px] px-5 lg:px-0">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
          {/* Left SVG (Desktop only) */}
          <div className="hidden lg:block w-[520px] shrink-0">
            <Image
              src="/assets/nwnf.svg"
              alt="No Win, No Fees"
              width={520}
              height={470}
              className="w-full h-auto"
              priority
            />
          </div>

          {/* Right Form */}
          <div id="enquiry" className="w-full lg:w-[620px]">
            <h2 className="font-serif text-[44px] leading-[52px] text-[#004E97] lg:text-[48px] lg:leading-[56px]">
              Begin Your Journey
            </h2>

            <form className="mt-6 w-full" onSubmit={handleSubmit}>
              {/* Grid inputs */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-x-5 lg:gap-y-4">
                <input
                  type="text"
                  placeholder="First Name"
                  value={form.firstName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, firstName: e.target.value }))
                  }
                  className="h-[48px] w-full rounded-[8px] border border-[#D7DDE8] bg-white px-4 text-[14px] text-[#0B1B2B] placeholder:text-[#7C8798] outline-none focus:border-[#004E97]"
                />

                <input
                  type="text"
                  placeholder="Last Name"
                  value={form.lastName}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, lastName: e.target.value }))
                  }
                  className="h-[48px] w-full rounded-[8px] border border-[#D7DDE8] bg-white px-4 text-[14px] text-[#0B1B2B] placeholder:text-[#7C8798] outline-none focus:border-[#004E97]"
                />

                <input
                  type="email"
                  placeholder="Email"
                  value={form.email}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, email: e.target.value }))
                  }
                  className="h-[48px] w-full rounded-[8px] border border-[#D7DDE8] bg-white px-4 text-[14px] text-[#0B1B2B] placeholder:text-[#7C8798] outline-none focus:border-[#004E97]"
                />

                <input
                  type="tel"
                  placeholder="Phone number"
                  value={form.phone}
                  onChange={(e) =>
                    setForm((p) => ({ ...p, phone: e.target.value }))
                  }
                  className="h-[48px] w-full rounded-[8px] border border-[#D7DDE8] bg-white px-4 text-[14px] text-[#0B1B2B] placeholder:text-[#7C8798] outline-none focus:border-[#004E97]"
                />
              </div>

              {/* Textarea */}
              <textarea
                placeholder="How can we help?"
                value={form.message}
                onChange={(e) =>
                  setForm((p) => ({ ...p, message: e.target.value }))
                }
                className="mt-4 h-[140px] w-full resize-none rounded-[8px] border border-[#D7DDE8] bg-white px-4 py-4 text-[14px] text-[#0B1B2B] placeholder:text-[#7C8798] outline-none focus:border-[#004E97]"
              />

              {/* Button */}
              <button
                type="submit"
                className="
                  mt-6 h-[56px] w-full rounded-[999px]
                  bg-[#004E97]
                  text-[14px] font-semibold text-white
                  transition-all duration-200 ease-out
                  hover:bg-[#003F7A]
                  active:scale-[0.99]
                "
              >
                Get started
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
