import { useEffect, useState } from 'react'
import { getUsers, updateUserRole, getCurrentUserId, type User } from '../api'

function AdminPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const myId = getCurrentUserId()

  useEffect(() => {
    getUsers()
      .then(data => setUsers(data))
      .catch(err => setError(err instanceof Error ? err.message : "Could not load users."))
      .finally(() => setLoading(false))
  }, [])

  async function handleRoleChange(userId: number, newRole: string) {
    setError("")

    try {
      await updateUserRole(userId, newRole)
      setUsers(users.map(user =>
        user.id === userId ? { ...user, role: newRole } : user
      ))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not change the role.")
    }
  }

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900">Admin</h1>
      <p className="mt-1 text-gray-600">Manage users and their roles.</p>

      {error && (
        <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
      )}

      {loading ? (
        <p className="mt-8 text-gray-600">Loading users...</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-4 py-3 font-medium">User</th>
                <th className="px-4 py-3 font-medium">Email</th>
                <th className="px-4 py-3 font-medium">Role</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(user => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-800">
                        {user.name.charAt(0).toUpperCase()}
                      </span>
                      <span className="font-medium text-gray-900">
                        {user.name}
                        {user.id === myId && <span className="ml-2 text-xs text-gray-500">(you)</span>}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{user.email}</td>
                  <td className="px-4 py-3">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user.id, e.target.value)}
                      disabled={user.id === myId}
                      className="rounded-md border border-gray-300 px-2 py-1 focus:border-blue-500 focus:outline-none disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-500"
                    >
                      <option value="User">User</option>
                      <option value="Developer">Developer</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AdminPage