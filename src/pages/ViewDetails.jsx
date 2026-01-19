import React, { useState, useEffect } from 'react';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { Link, useLocation, useNavigate } from 'react-router';
import { updateUserDetailsAPI, deleteUserDetailsAPI } from '../services/allAPI';
import { FaEdit } from "react-icons/fa";
import { MdDelete, MdHistory } from 'react-icons/md';

function ViewDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  const [userDetails, setUserDetails] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [editData, setEditData] = useState({});

  useEffect(() => {
    if (location.state && location.state.userDetails) {
      setUserDetails(location.state.userDetails);
      setEditData(location.state.userDetails);
    }
  }, [location]);

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleUpdate = async () => {
    try {
      const response = await updateUserDetailsAPI(editData.id, editData);
      if (response.status === 200) {
        alert('Employee details updated successfully');
        setUserDetails(response.data);
        setShowEditModal(false);
      }
    } catch (error) {
      console.error('Error updating employee:', error);
      alert('Failed to update employee details');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        const response = await deleteUserDetailsAPI(userDetails.id);
        if (response.status === 200) {
          alert('Employee deleted successfully');
          navigate('/');
        }
      } catch (error) {
        console.error('Error deleting employee:', error);
        alert('Failed to delete employee');
      }
    }
  };

  // UI-only: improved empty state
  if (!userDetails) {
    return (
      <section
        style={{
          width: '100%',
          minHeight: '100vh',
          backgroundImage:
            "linear-gradient(rgba(0, 0, 50, 0.75), rgba(0, 0, 100, 0.65)), url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center'
        }}
        className="d-flex align-items-center"
      >
        <div className="container d-flex justify-content-center">
          <div
            className="p-4 p-md-5 text-center"
            style={{
              maxWidth: '520px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.10)',
              backdropFilter: 'blur(12px)',
              boxShadow: '0 20px 60px rgba(0,0,0,.35)'
            }}
          >
            <div className="text-white fw-bold fs-4 mb-2">No employee data available</div>
            <div className="text-white-50 mb-4">Please open the employee from History page.</div>
            <Link to="/history" className="btn btn-light rounded-pill px-4 py-2 fw-bold">
              Go to History
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      {/* Background same format as Userform */}
      <section
        style={{
          width: '100%',
          minHeight: '100vh',
          backgroundImage:
            "linear-gradient(rgba(0, 0, 50, 0.75), rgba(0, 0, 100, 0.65)), url('https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=2070')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          paddingTop: '80px',
          paddingBottom: '60px'
        }}
        className="d-flex align-items-center"
      >
        <div className="container d-flex justify-content-center">

          {/* Glass Main Card */}
          <div
            className="border-0 shadow-lg"
            style={{
              width: '100%',
              maxWidth: '980px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.10)',
              backdropFilter: 'blur(12px)'
            }}
          >
            <div className="p-4 p-md-5">

              {/* Heading */}
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-3 mb-4">
                <div>
                  <h3 className="fw-bold text-white mb-1">Employee Details</h3>
                  <p className="text-white-50 mb-0" style={{ fontSize: '14px' }}>
                    View, edit, and manage employee profile information
                  </p>
                </div>

                
              </div>

              {/* Profile Card (Bootstrap Card kept, styled) */}
              <Card className="border-0" style={{ borderRadius: '18px', overflow: 'hidden' }}>
                <Card.Header className="bg-white">
                  <div className="d-flex justify-content-between align-items-center flex-wrap gap-2">
                    <div className="fw-bold">{userDetails.name}</div>
                    <span className="badge text-bg-primary">EMP #{userDetails.employeeId}</span>
                  </div>
                </Card.Header>

                <Card.Body className="bg-light">
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="small text-muted">Phone</div>
                      <div className="fw-semibold">{userDetails.phone}</div>
                    </div>

                    <div className="col-md-6">
                      <div className="small text-muted">Place</div>
                      <div className="fw-semibold">{userDetails.place}</div>
                    </div>

                    <div className="col-md-6">
                      <div className="small text-muted">Age</div>
                      <div className="fw-semibold">{userDetails.age}</div>
                    </div>

                    <div className="col-md-6">
                      <div className="small text-muted">Position</div>
                      <div className="fw-semibold">{userDetails.position}</div>
                    </div>

                    <div className="col-md-6">
                      <div className="small text-muted">Experience</div>
                      <div className="fw-semibold">{userDetails.experience}</div>
                    </div>

                    <div className="col-md-6">
                      <div className="small text-muted">Salary</div>
                      <div className="fw-semibold">{userDetails.salary}</div>
                    </div>

                    <div className="col-md-6">
                      <div className="small text-muted">Shift</div>
                      <div className="fw-semibold">{userDetails.shift}</div>
                    </div>

                    <div className="col-md-6">
                      <div className="small text-muted">Status</div>
                      <span
                        className="badge"
                        style={{
                          backgroundColor:
                            userDetails.status === 'Permanent'
                              ? '#2e7d32'
                              : userDetails.status === 'Temporary'
                              ? '#ef6c00'
                              : '#1565c0'
                        }}
                      >
                        {userDetails.status}
                      </span>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* Actions */}
              <div className="d-grid gap-2 mt-4">
                <div className="d-flex gap-2 flex-wrap">
                  <Button
                    variant="success"
                    className="py-2 rounded-pill fw-bold flex-grow-1"
                    onClick={() => setShowEditModal(true)}
                  >
                   <FaEdit /> Edit
                  </Button>

                  <Link
                    to={'/view'}
                    className="btn btn-danger py-2 rounded-pill fw-bold flex-grow-1"
                    onClick={handleDelete}
                  >
                    <MdDelete/> Delete
                  </Link>
                </div>

                <Link to="/history" className="btn btn-primary py-2 rounded-pill fw-bold">
                 <MdHistory /> View History
                </Link>
              </div>

            </div>
          </div>

          {/* Edit Modal */}
          <Modal show={showEditModal} onHide={() => setShowEditModal(false)} size="lg" centered>
            <Modal.Header
              closeButton
              style={{
                background: "linear-gradient(135deg, rgba(25,118,210,0.95), rgba(0,40,120,0.95))"
              }}
            >
              <Modal.Title className="text-white fw-bold">Edit Employee Details</Modal.Title>
            </Modal.Header>

            <Modal.Body style={{ background: '#f8f9fa' }}>
              <div className="row g-3">
                <div className="col-md-6">
                  <input
                    type="text"
                    name="employeeId"
                    className="form-control form-control-lg"
                    placeholder="Enter Employee ID"
                    value={editData.employeeId || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="name"
                    className="form-control form-control-lg"
                    placeholder="Enter Full Name"
                    value={editData.name || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="phone"
                    className="form-control form-control-lg"
                    placeholder="Enter Phone Number"
                    value={editData.phone || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="place"
                    className="form-control form-control-lg"
                    placeholder="Enter City / Location"
                    value={editData.place || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="age"
                    className="form-control form-control-lg"
                    placeholder="Enter Age"
                    value={editData.age || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="position"
                    className="form-control form-control-lg"
                    placeholder="Enter Job Position"
                    value={editData.position || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="experience"
                    className="form-control form-control-lg"
                    placeholder="Enter Experience"
                    value={editData.experience || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="salary"
                    className="form-control form-control-lg"
                    placeholder="Enter Salary"
                    value={editData.salary || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="text"
                    name="shift"
                    className="form-control form-control-lg"
                    placeholder="Enter Shift"
                    value={editData.shift || ''}
                    onChange={handleEditChange}
                  />
                </div>

                <div className="col-md-6">
                  <select
                    name="status"
                    className="form-select form-select-lg"
                    value={editData.status || ''}
                    onChange={handleEditChange}
                  >
                    <option value="">Select Employment Status</option>
                    <option value="Permanent">Permanent</option>
                    <option value="Temporary">Temporary</option>
                    <option value="Part Time">Part Time</option>
                  </select>
                </div>
              </div>
            </Modal.Body>

            <Modal.Footer style={{ background: '#f8f9fa' }}>
              <Button variant="outline-secondary" className="rounded-pill px-4" onClick={() => setShowEditModal(false)}>
                Close
              </Button>
              <Button variant="primary" className="rounded-pill px-4" onClick={handleUpdate}>
                Update Changes
              </Button>
            </Modal.Footer>
          </Modal>

        </div>

        {/* Small styling touch (same vibe as Userform) */}
        <style>{`
          .form-control, .form-select {
            border-radius: 14px !important;
          }
          .form-control:focus, .form-select:focus {
            box-shadow: 0 0 0 .25rem rgba(25,118,210,.20) !important;
          }
        `}</style>
      </section>
    </div>
  );
}

export default ViewDetails;
