"use client";

import {
  useEffect,
  useState,
} from "react";
import {
  Plus,
  Pencil,
  Trash2,
  Search,
} from "lucide-react";

export default function UsersPage() {
  const [users, setUsers] =
    useState<any[]>([]);

  const [form, setForm] =
    useState({
      name: "",
      email: "",
      password: "",
      role:
        "COMMUNICATION_ADMIN",
    });

  const [editing, setEditing] =
    useState<any>(null);

  const [search, setSearch] =
    useState("");

  async function loadUsers() {
    const res = await fetch(
      "/api/users"
    );

    const data =
      await res.json();

    setUsers(data);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function submit() {
    const method = editing
      ? "PUT"
      : "POST";

    const body = editing
      ? {
          id: editing.id,
          ...form,
        }
      : form;

    await fetch("/api/users", {
      method,
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify(body),
    });

    setEditing(null);

    setForm({
      name: "",
      email: "",
      password: "",
      role:
        "COMMUNICATION_ADMIN",
    });

    loadUsers();
  }

  async function remove(id: number) {
    if (
      !confirm(
        "Delete this user?"
      )
    )
      return;

    await fetch("/api/users", {
      method: "DELETE",
      headers: {
        "Content-Type":
          "application/json",
      },
      body: JSON.stringify({
        id,
      }),
    });

    loadUsers();
  }

  const filtered =
    users.filter(
      (u) =>
        u.name
          .toLowerCase()
          .includes(
            search.toLowerCase()
          ) ||
        u.email
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )
    );

  return (
    <div className="space-y-8">

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <h1 className="text-3xl font-bold mb-6">
          Manage Users
        </h1>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            className="border rounded-xl p-3"
            placeholder="Name"
            value={form.name}
            onChange={(e) =>
              setForm({
                ...form,
                name:
                  e.target.value,
              })
            }
          />

          <input
            className="border rounded-xl p-3"
            placeholder="Email"
            value={form.email}
            onChange={(e) =>
              setForm({
                ...form,
                email:
                  e.target.value,
              })
            }
          />

          {!editing && (
            <input
              type="password"
              className="border rounded-xl p-3"
              placeholder="Password"
              value={
                form.password
              }
              onChange={(e) =>
                setForm({
                  ...form,
                  password:
                    e.target.value,
                })
              }
            />
          )}

          <select
            className="border rounded-xl p-3"
            value={form.role}
            onChange={(e) =>
              setForm({
                ...form,
                role:
                  e.target.value,
              })
            }
          >
            <option value="SUPER_ADMIN">
              SUPER ADMIN
            </option>

            <option value="COMMUNICATION_ADMIN">
              COMMUNICATION ADMIN
            </option>
          </select>

        </div>

        <button
          onClick={submit}
          className="mt-6 bg-blue-700 text-white px-6 py-3 rounded-xl"
        >
          <Plus className="inline mr-2" />

          {editing
            ? "Update User"
            : "Create User"}
        </button>
      </div>

      <div className="bg-white rounded-3xl shadow-lg p-8">

        <div className="flex justify-between mb-6">

          <h2 className="text-2xl font-bold">
            Users
          </h2>

          <div className="flex items-center border rounded-xl px-3">

            <Search size={18} />

            <input
              className="p-2 outline-none"
              placeholder="Search"
              value={search}
              onChange={(e) =>
                setSearch(
                  e.target.value
                )
              }
            />
          </div>

        </div>

        <table className="w-full">

          <thead>
            <tr className="border-b">
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Created</th>
              <th></th>
            </tr>
          </thead>

          <tbody>

            {filtered.map(
              (user) => (
                <tr
                  key={user.id}
                  className="border-b"
                >
                  <td>
                    {user.name}
                  </td>

                  <td>
                    {user.email}
                  </td>

                  <td>
                    {user.role}
                  </td>

                  <td>
                    {new Date(
                      user.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td className="flex gap-3 py-4">

                    <button
                      onClick={() => {
                        setEditing(
                          user
                        );

                        setForm({
                          name:
                            user.name,
                          email:
                            user.email,
                          password:
                            "",
                          role:
                            user.role,
                        });
                      }}
                    >
                      <Pencil
                        size={18}
                      />
                    </button>

                    <button
                      onClick={() =>
                        remove(
                          user.id
                        )
                      }
                    >
                      <Trash2
                        size={18}
                        className="text-red-500"
                      />
                    </button>

                  </td>
                </tr>
              )
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}