import React, { useState, useEffect } from 'react';
import { getAllUserDetailsAPI } from '../services/allAPI';
import { Link } from 'react-router';

function HistoryPage() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAllEmployees();
  }, []);

  const fetchAllEmployees = async () => {
    try {
      const response = await getAllUserDetailsAPI();
      if (response.status === 200) {
        setEmployees(response.data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching employees:', error);
      setLoading(false);
    }
  };

  return (
    <div>
      <section
        style={{
          width: '100%',
          minHeight: '100vh',
          backgroundImage:
            "linear-gradient(rgba(0, 0, 50, 0.75), rgba(0, 0, 100, 0.65)), url('https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=2070')",
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          backgroundAttachment: 'fixed',
          backgroundPosition: 'center',
          paddingTop: '60px',
          paddingBottom: '60px'
        }}
      >
        <div className="container">
          {/* Title Bar */}
          <div className="d-flex justify-content-between align-items-center flex-wrap gap-3 mb-4">
            <div>
              <h2 className="text-white fw-bold mb-1">Employee List</h2>
              <p className="text-white-50 mb-0">View and manage all employee records</p>
            </div>

            <Link
              to="/form"
              className="btn btn-lg text-white px-4 py-2 shadow"
              style={{
                backgroundColor: '#1976d2',
                border: 'none',
                borderRadius: '50px',
                fontWeight: 'bold'
              }}
            >
              + Add Employee
            </Link>
          </div>

          {/* Glass Wrapper */}
          <div
            className="card border-0 shadow-lg"
            style={{
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.10)',
              backdropFilter: 'blur(12px)'
            }}
          >
            <div className="card-body p-3 p-md-4">
              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-light" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                  <p className="text-white-50 mt-3 mb-0">Loading employee records...</p>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead>
                      <tr style={{ color: '#fff' }}>
                        <th className="py-3">Employee ID</th>
                        <th className="py-3">Name</th>
                        <th className="py-3">Phone</th>
                        <th className="py-3">Place</th>
                        <th className="py-3">Age</th>
                        <th className="py-3">Position</th>
                        <th className="py-3">Experience</th>
                        <th className="py-3">Salary</th>
                        <th className="py-3">Shift</th>
                        <th className="py-3">Status</th>
                        <th className="py-3 text-end">Actions</th>
                      </tr>
                    </thead>

                    <tbody style={{ background: 'rgba(255,255,255,0.9)' }}>
                      {employees.length > 0 ? (
                        employees.map((employee) => (
                          <tr key={employee.id}>
                            <td className="fw-semibold">{employee.employeeId}</td>
                            <td>{employee.name}</td>
                            <td>{employee.phone}</td>
                            <td>{employee.place}</td>
                            <td>{employee.age}</td>
                            <td>
                              <span className="badge text-bg-secondary">{employee.position}</span>
                            </td>
                            <td>{employee.experience}</td>
                            <td className="fw-semibold">{employee.salary}</td>
                            <td>{employee.shift}</td>
                            <td>
                              <span
                                className="badge"
                                style={{
                                  backgroundColor:
                                    employee.status === 'Permanent'
                                      ? '#2e7d32'
                                      : employee.status === 'Temporary'
                                      ? '#ef6c00'
                                      : '#1565c0'
                                }}
                              >
                                {employee.status}
                              </span>
                            </td>
                            <td className="text-end">
                              <Link
                                to="/view"
                                state={{ userDetails: employee }}
                                className="btn btn-sm btn-primary rounded-pill px-3"
                              >
                                View
                              </Link>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="11" className="text-center py-5">
                            <div className="fw-bold">No employee records found</div>
                            <div className="text-muted">Click “Add Employee” to create one.</div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          <style>{`
            table thead th {
              background: rgba(0,0,0,0.25) !important;
              border-bottom: 1px solid rgba(255,255,255,0.15) !important;
              white-space: nowrap;
            }
            table tbody tr:hover td {
              background: rgba(25,118,210,0.08) !important;
            }
          `}</style>
        </div>
      </section>
    </div>
  );
}

export default HistoryPage;
