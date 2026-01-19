import React, { useState } from 'react';
import { useNavigate } from 'react-router';
import { addUserDetailsAPI } from '../services/allAPI';

function Userform() {
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState({
    employeeId: '',
    name: '',
    phone: '',
    place: '',
    age: '',
    position: '',
    experience: '',
    salary: '',
    shift: '',
    status: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserDetails({ ...userDetails, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const { employeeId, name, phone, place, age, position, experience, salary, shift, status } = userDetails;

    if (!employeeId || !name || !phone || !place || !age || !position || !experience || !salary || !shift || !status) {
      alert('Please fill all fields');
      return;
    }

    try {
      const response = await addUserDetailsAPI(userDetails);
      if (response.status === 201) {
        alert('Employee details added successfully');
        navigate('/history');
      }
    } catch (error) {
      console.error('Error adding employee:', error);
      alert('Failed to add employee details');
    }
  };

  return (
    <div>
      <section
        style={{
          width: '100%',
          minHeight: '100vh',
          backgroundImage:
            "linear-gradient(rgba(0, 0, 50, 0.75), rgba(0, 0, 100, 0.65)), url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=2070')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          paddingTop: '80px',
          paddingBottom: '60px'
        }}
        className="d-flex align-items-center"
      >
        <div className="container">

          {/* Glass Card */}
          <div
            className="card border-0 shadow-lg mx-auto"
            style={{
              maxWidth: '980px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.10)',
              backdropFilter: 'blur(12px)'
            }}
          >
            <div className="card-body p-4 p-md-5">

              <form onSubmit={handleSubmit}>
                {/* Form Heading */}
                <div className="text-center mb-4">
                  <h3 className="fw-bold text-white mb-1">
                    Employee Registration
                  </h3>
                  <p className="text-white-50 mb-0" style={{ fontSize: '14px' }}>
                    Please fill all required employee details
                  </p>
                </div>

                <div className="row g-3">

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="employeeId"
                      className="form-control form-control-lg"
                      placeholder=" Employee ID"
                      value={userDetails.employeeId}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg"
                      placeholder=" Full Name"
                      value={userDetails.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="phone"
                      className="form-control form-control-lg"
                      placeholder=" Phone Number"
                      value={userDetails.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="place"
                      className="form-control form-control-lg"
                      placeholder=" City / Location"
                      value={userDetails.place}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="age"
                      className="form-control form-control-lg"
                      placeholder=" Age"
                      value={userDetails.age}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="position"
                      className="form-control form-control-lg"
                      placeholder=" Job Position"
                      value={userDetails.position}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="experience"
                      className="form-control form-control-lg"
                      placeholder=" Experience"
                      value={userDetails.experience}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="salary"
                      className="form-control form-control-lg"
                      placeholder=" Salary"
                      value={userDetails.salary}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      name="shift"
                      className="form-control form-control-lg"
                      placeholder=" Shift"
                      value={userDetails.shift}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="col-md-6">
                    <select
                      name="status"
                      className="form-select form-select-lg"
                      value={userDetails.status}
                      onChange={handleChange}
                    >
                      <option value="">Select Status</option>
                      <option value="Permanent">Permanent</option>
                      <option value="Temporary">Temporary</option>
                      <option value="Part Time">Part Time</option>
                    </select>
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn btn-lg text-white px-5 py-3 shadow w-100"
                      style={{
                        backgroundColor: '#1976d2',
                        border: 'none',
                        borderRadius: '50px',
                        fontWeight: 'bold'
                      }}
                    >
                      Save   →
                    </button>
                  </div>

                </div>
              </form>

            </div>
          </div>

          <style>{`
          .form-control, .form-select {
            border-radius: 14px !important;
            border: 1px solid rgba(255,255,255,0.18) !important;
            background: rgba(255,255,255,0.12) !important;
            color: #fff !important;
          }
          .form-control::placeholder {
            color: rgba(255,255,255,0.55);
          }
          .form-control:focus, .form-select:focus {
            box-shadow: 0 0 0 .25rem rgba(25,118,210,.25) !important;
            border-color: rgba(25,118,210,.75) !important;
          }
          .form-select option {
            color: #111;
          }
        `}</style>

        </div>
      </section>
    </div>
  );

}

export default Userform;
