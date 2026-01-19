import React from "react";
import { Link } from "react-router";
import Card from "react-bootstrap/Card";

function Home() {
  return (
    <div className="bg-light">
      {/* HERO */}
      <section
        style={{
          width: "100%",
          minHeight: "100vh",
          backgroundImage:
            "linear-gradient(135deg, rgba(10, 15, 60, 0.82), rgba(0, 0, 0, 0.55)), url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070')",
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundAttachment: "fixed",
          backgroundPosition: "center",
        }}
        className="d-flex align-items-center"
      >
        <div className="container py-5">
          <div className="row align-items-center g-4">
            <div className="col-lg-7">
              <div
                className="p-4 p-md-5 text-white shadow-lg"
                style={{
                  background: "rgba(255,255,255,0.10)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: "20px",
                  backdropFilter: "blur(10px)",
                }}
              >
                <div className="d-inline-flex align-items-center px-3 py-2 mb-3 rounded-pill"
                     style={{ background: "rgba(255,255,255,0.14)" }}>
                  <span className="me-2">✅</span>
                  <span className="small fw-semibold">HR • Employee Records • Dashboard Ready</span>
                </div>

                <h1 className="display-4 fw-bold mb-3" style={{ textShadow: "0 12px 30px rgba(0,0,0,.35)" }}>
                  Employee Details Management
                </h1>

                <p className="lead mb-4" style={{ opacity: 0.95 }}>
                  A clean, fast, and reliable employee details platform to add, update, and track records in one place.
                </p>

                <div className="d-flex gap-3 flex-wrap">
                  <button
                    onClick={() => (window.location.href = "/form")}
                    className="btn btn-lg px-4"
                    style={{
                      background: "linear-gradient(90deg,#1976d2,#42a5f5)",
                      border: "none",
                      color: "white",
                      borderRadius: "14px",
                      fontWeight: "700",
                    }}
                  >
                    Add Details Now →
                  </button>

                  <button
                    onClick={() => (window.location.href = "/history")}
                    className="btn btn-lg btn-outline-light px-4"
                    style={{ borderRadius: "14px", fontWeight: "700" }}
                  >
                    View History
                  </button>
                </div>

                <div className="row mt-4 g-3">
                  <div className="col-12 col-md-4">
                    <div className="p-3 rounded-4" style={{ background: "rgba(255,255,255,0.12)" }}>
                      <div className="fw-bold">Fast</div>
                      <div className="small" style={{ opacity: 0.9 }}>
                        Quick add/update flow
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="p-3 rounded-4" style={{ background: "rgba(255,255,255,0.12)" }}>
                      <div className="fw-bold">Organized</div>
                      <div className="small" style={{ opacity: 0.9 }}>
                        Neat employee listing
                      </div>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <div className="p-3 rounded-4" style={{ background: "rgba(255,255,255,0.12)" }}>
                      <div className="fw-bold">Secure</div>
                      <div className="small" style={{ opacity: 0.9 }}>
                        Centralized records
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side mini preview card */}
            <div className="col-lg-5">
              <div className="shadow-lg rounded-5 overflow-hidden"
                   style={{ border: "1px solid rgba(255,255,255,0.18)" }}>
                <div className="p-4 text-white"
                     style={{ background: "rgba(255,255,255,0.10)", backdropFilter: "blur(10px)" }}>
                  <h5 className="fw-bold mb-2">Quick Actions</h5>
                  <p className="small mb-3" style={{ opacity: 0.9 }}>
                    Jump to key pages instantly.
                  </p>

                  <div className="d-grid gap-2">
                    <button
                      onClick={() => (window.location.href = "/form")}
                      className="btn btn-light fw-semibold"
                      style={{ borderRadius: "14px" }}
                    >
                      ➕ Add Employee
                    </button>
                    <button
                      onClick={() => (window.location.href = "/history")}
                      className="btn btn-outline-light fw-semibold"
                      style={{ borderRadius: "14px" }}
                    >
                      📄 Employee List
                    </button>
                  </div>
                </div>

                <img
                  alt="office"
                  src="https://img.freepik.com/free-photo/happy-male-entrepreneur-working-computer-office_637285-6738.jpg?semt=ais_hybrid&w=740&q=80"
                  style={{ width: "100%", height: "290px", objectFit: "cover" }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-5">
        <div className="container py-3 py-md-5">
          <div className="text-center mb-4 mb-md-5">
            <h2 className="fw-bold display-6 mb-2" style={{ color: "#1976d2" }}>
              Powerful Features
            </h2>
            <p className="text-muted mb-0">
              Everything you need to manage employee records effectively.
            </p>
          </div>

          <div className="row g-4">
            {[
              { icon: "👥", title: "Add Employees Easily", text: "Create employee profiles quickly using the form." },
              { icon: "✏️", title: "Update Anytime", text: "Edit and keep records accurate with instant updates." },
              { icon: "📊", title: "Organized Records", text: "All data stays structured and easy to view." },
              { icon: "⚡", title: "Fast & Reliable", text: "Modern React + Bootstrap UI for smooth experience." },
            ].map((f, idx) => (
              <div className="col-12 col-md-6" key={idx}>
                <div
                  className="h-100 p-4 shadow-sm"
                  style={{
                    borderRadius: "18px",
                    background: "white",
                    border: "1px solid rgba(0,0,0,0.06)",
                    transition: "transform .2s ease",
                  }}
                  onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-6px)")}
                  onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0px)")}
                >
                  <div className="d-flex align-items-center mb-3">
                    <div
                      className="me-3 d-flex align-items-center justify-content-center"
                      style={{
                        width: "56px",
                        height: "56px",
                        borderRadius: "16px",
                        background: "rgba(25,118,210,0.10)",
                        fontSize: "28px",
                      }}
                    >
                      {f.icon}
                    </div>
                    <h5 className="fw-bold mb-0">{f.title}</h5>
                  </div>
                  <p className="text-muted mb-0">{f.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* ABOUT */}
          <div className="row mt-5 g-4 align-items-center">
            <div className="col-lg-6">
              <div className="p-4 p-md-5 bg-white shadow-sm"
                   style={{ borderRadius: "18px", border: "1px solid rgba(0,0,0,0.06)" }}>
                <h3 className="fw-bold mb-3" style={{ color: "#1976d2" }}>
                  About This App
                </h3>
                <p className="text-muted">
                  Employee Management System helps streamline HR workflows by organizing employee records in a single,
                  easy-to-use platform.
                </p>

                <div className="row g-3 mt-3">
                  {[
                    { t: "Secure Data", i: "🛡️" },
                    { t: "User Friendly", i: "👨‍💼" },
                    { t: "Scalable", i: "📈" },
                    { t: "Reliable", i: "🔒" },
                  ].map((x, i) => (
                    <div className="col-6" key={i}>
                      <div className="d-flex align-items-center gap-2">
                        <span style={{ fontSize: "20px" }}>{x.i}</span>
                        <span className="fw-semibold">{x.t}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 d-flex gap-2 flex-wrap">
                  <button
                    onClick={() => (window.location.href = "/form")}
                    className="btn btn-primary fw-semibold"
                    style={{ borderRadius: "12px" }}
                  >
                    Get Started
                  </button>
                  <button
                    onClick={() => (window.location.href = "/history")}
                    className="btn btn-outline-primary fw-semibold"
                    style={{ borderRadius: "12px" }}
                  >
                    View Records
                  </button>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <img
                alt="team"
                className="img-fluid shadow-sm"
                style={{ borderRadius: "18px", width: "100%", maxHeight: "420px", objectFit: "cover" }}
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
