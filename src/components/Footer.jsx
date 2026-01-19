import React from 'react';
import { IoIosMail } from "react-icons/io";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

function Footer() {
  return (
    <footer
      style={{
        width: '100%',
        background:
          "linear-gradient(rgba(0, 0, 50, 0.85), rgba(0, 0, 100, 0.75)), url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070')",
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        padding: '50px 0'
      }}
    >
      <div className="container">
        <div
          className="mx-auto shadow-lg"
          style={{
            maxWidth: '980px',
            borderRadius: '18px',
            background: 'rgba(255,255,255,0.10)',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.12)',
            padding: '28px'
          }}
        >
          <div className="row g-4 align-items-center">
            {/* Left */}
            <div className="col-md-6 text-white">
              <h4 className="fw-bold mb-1">Contact Us</h4>
              <p className="text-white-50 mb-3" style={{ fontSize: '14px' }}>
                Your trusted solution for smart employee management.
              </p>

              <div className="d-flex align-items-center gap-2 mb-2">
                <span className="fs-5"><IoIosMail /></span>
                <span className="fw-semibold">hremployee@gmail.com</span>
              </div>

              <div className="fw-semibold">📞 9207388631</div>
            </div>

            {/* Right */}
            <div className="col-md-6 text-md-end text-white">
              <h5 className="fw-bold mb-2">Connect With Us</h5>

              <div className="d-flex justify-content-md-end justify-content-start gap-3 fs-4">
                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    cursor: 'pointer'
                  }}
                  title="WhatsApp"
                >
                  <FaWhatsapp />
                </span>

                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    cursor: 'pointer'
                  }}
                  title="Instagram"
                >
                  <FaInstagram />
                </span>

                <span
                  style={{
                    width: '44px',
                    height: '44px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '14px',
                    background: 'rgba(255,255,255,0.12)',
                    border: '1px solid rgba(255,255,255,0.15)',
                    cursor: 'pointer'
                  }}
                  title="Facebook"
                >
                  <FaFacebook />
                </span>
              </div>

              <div className="text-white-50 mt-3" style={{ fontSize: '13px' }}>
                © 2025 All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
