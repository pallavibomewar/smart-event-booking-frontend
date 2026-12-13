
import { useEffect, useState } from "react";
import api from "../../services/api";

function ManageUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [updatingId, setUpdatingId] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [statusUpdatingId, setStatusUpdatingId] = useState("");
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/users");
      setUsers(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleRoleChange = async (userId, role) => {
    try {
      setUpdatingId(userId);
      setError("");
      setMessage("");

      await api.patch(`/admin/users/${userId}/role`, { role });

      setMessage("User role updated successfully.");
      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to update user role."
      );
    } finally {
      setUpdatingId("");
    }
  };

  const handleStatusChange = async (userId, isActive) => {
  try {
    setStatusUpdatingId(userId);
    setError("");
    setMessage("");

    await api.patch(`/admin/users/${userId}/status`, { isActive });

    setMessage(
      `User account ${isActive ? "activated" : "deactivated"} successfully.`
    );

    await fetchUsers();
  } catch (err) {
    setError(
      err.response?.data?.message ||
      "Unable to update account status."
    );
  } finally {
    setStatusUpdatingId("");
  }
};

  const handleDelete = async (userId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmed) return;

    try {
      setDeletingId(userId);
      setError("");
      setMessage("");

      await api.delete(`/admin/users/${userId}`);

      setMessage("User deleted successfully.");
      await fetchUsers();
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to delete user."
      );
    } finally {
      setDeletingId("");
    }
  };

  if (loading) {
    return <div className="manage-events-page">Loading users...</div>;
  }

  return (
    <div className="manage-events-page">
      <div className="manage-events-header">
        <div>
          <span className="manage-events-label">ADMIN DASHBOARD</span>
          <h1>Manage Users</h1>
          <p>View users, update roles and manage accounts.</p>
        </div>
      </div>

      {message && <div className="event-success-message">{message}</div>}
      {error && <div className="event-error-message">{error}</div>}

      {users.length === 0 ? (
        <div className="manage-events-empty">
          <h2>No users found</h2>
        </div>
      ) : (
        <div className="manage-events-table-wrapper">
          <table className="manage-events-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr key={user._id}>
                  <td><strong>{user.name}</strong></td>
                  <td>{user.email}</td>
                  <td>
                    <select
                      value={user.role}
                      disabled={updatingId === user._id}
                      onChange={(e) =>
                        handleRoleChange(user._id, e.target.value)
                      }
                    >
                      <option value="User">User</option>
                      <option value="Organizer">Organizer</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </td>
                  <td>
                    <button
                      type="button"
                      className="toggle-event-button"
                      disabled={deletingId === user._id}
                      onClick={() => handleDelete(user._id)}
                    >
                      {deletingId === user._id ? "Deleting..." : "Delete"}
                    </button>
                  </td>
                  <td>
  <span className={user.isActive === false ? "event-status-cancelled" : "event-status-published"}>
    {user.isActive === false ? "Inactive" : "Active"}
  </span>

  <button
    type="button"
    className="toggle-event-button"
    disabled={statusUpdatingId === user._id}
    onClick={() =>
      handleStatusChange(user._id, user.isActive === false)
    }
  >
    {statusUpdatingId === user._id
      ? "Updating..."
      : user.isActive === false
        ? "Activate"
        : "Deactivate"}
  </button>
</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ManageUsers;
