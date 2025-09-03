import React, { useState } from "react";
import CreateJobModal from "./CreateJobModal";

function Navbar() {
  const [openModal, setOpenModal] = useState(false);

  return (
    <>
      <div
        className="flex items-center justify-between bg-white shadow-md border"
        style={{
          width: "890px",
          height: "80px",
          borderRadius: "122px",
          position: "relative",
          top: "21px",
          left: "275px",
          padding: "0 20px",
          fontFamily: "Satoshi Variable, sans-serif",
          fontWeight: 600,
          fontSize: "16px",
        }}
      >
        {/* Logo */}
        <div className="flex items-center">
          <img
            src="/src/assets/logo.png"
            alt="Logo"
            style={{ width: "44px", height: "44.67px", objectFit: "contain" }}
          />
        </div>

        {/* Menu */}
        <div className="flex gap-4 text-gray-700 font-semibold items-center">
          {["Home", "Find Jobs", "Find Talents", "About Us", "Testimonials"].map(
            (item) => (
              <a
                key={item}
                href="#"
                className="px-4 py-2 rounded-xl hover:bg-gray-100"
              >
                {item}
              </a>
            )
          )}
        </div>

        {/* CTA */}
        <button
          onClick={() => setOpenModal(true)}
          className="text-white font-semibold rounded-full px-6 py-2"
          style={{
            background:
              "linear-gradient(180deg, #A128FF 0%, #6100AD 113.79%)",
          }}
        >
          Create Jobs
        </button>
      </div>

      {/* Modal */}
      <CreateJobModal isOpen={openModal} onClose={() => setOpenModal(false)} />
    </>
  );
}

export default Navbar;
