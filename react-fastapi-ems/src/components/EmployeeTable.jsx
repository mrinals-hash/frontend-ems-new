// EmployeeTable component: shows a Bootstrap-styled table
export default function EmployeeTable({ data, onEdit, onDelete }) {
  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h5 className="card-title mb-3">Employee List</h5>

        <table className="table table-striped align-middle">
          <thead>
            <tr>
              <th>Emp Id</th>
              <th>Emp Name</th>
              <th>Designation</th>
              <th>Department</th>
              <th>Joining Date</th>
              <th>Contact</th>
              <th>Is Active</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {/* If we have employees */}
            {data && data.length > 0 ? (
              data.map((emp, idx) => (
                <tr key={emp.EmployeeId ?? idx}>
                  {/* Basic fields */}
                  <td>{emp.EmployeeId ?? idx + 1}</td>
                  <td>{emp.EmployeeName}</td>
                  <td>{emp.Designation}</td>
                  <td>{emp.Department?.DepartmentName ?? "-"}</td>
                  <td>
                    {emp.DateOfJoining
                      ? new Date(emp.DateOfJoining).toLocaleDateString()
                      : "-"}
                  </td>

                  <td>{emp.Contact}</td>
                  <td>{emp.IsActive ? "Yes" : "No"}</td>

                  {/* Edit / Delete Buttons */}
                  <td>
                    <div className="d-flex justify-content-end gap-2">
                      <button
                        className="btn btn-sm btn-primary"
                        onClick={() => onEdit(emp)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => {
                          if (confirm("Do you want to delete?")) onDelete(emp);
                        }}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              // If no records
              <tr>
                <td colSpan="8" className="text-center py-4">
                  No records.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
