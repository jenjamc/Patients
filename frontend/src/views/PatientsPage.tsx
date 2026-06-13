"use client";

import React, { useCallback, useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import { useRouter } from "next/navigation";
import PatientForm from "@/shared/components/PatientForm";
import ThemeToggle from "@/shared/components/ThemeToggle";
import { useAuth } from "@/shared/context/AuthContext";
import { useDebounce } from "@/shared/hooks/useDebounce";
import {
  createPatient,
  deletePatient,
  getPatients,
  updatePatient,
} from "@/shared/services/patients.service";
import {
  Patient,
  PatientSortField,
  SortOrder,
  CreatePatientPayload,
} from "@/shared/types/patient.types";
import { getErrorMessage } from "@/shared/utils/errors";

const PAGE_SIZE = 10;
const SEARCH_DEBOUNCE_MS = 300;

const PatientsPage: React.FC = () => {
  const { user, isAdmin, logout } = useAuth();
  const router = useRouter();

  const [patients, setPatients] = useState<Patient[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [searchInput, setSearchInput] = useState("");
  const debouncedSearch = useDebounce(searchInput.trim(), SEARCH_DEBOUNCE_MS);
  const [sortBy, setSortBy] = useState<PatientSortField>("createdAt");
  const [sortOrder, setSortOrder] = useState<SortOrder>("DESC");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [formMode, setFormMode] = useState<"create" | "edit" | null>(null);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  const loadPatients = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const { data } = await getPatients({
        page,
        limit: PAGE_SIZE,
        search: debouncedSearch || undefined,
        sortBy,
        sortOrder,
      });
      setPatients(data.data);
      setTotal(data.total);
    } catch (err) {
      setError(getErrorMessage(err, "Failed to load patients"));
    } finally {
      setIsLoading(false);
    }
  }, [page, debouncedSearch, sortBy, sortOrder]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    loadPatients();
  }, [loadPatients]);

  const handleSort = (field: PatientSortField) => {
    if (sortBy === field) {
      setSortOrder((prev) => (prev === "ASC" ? "DESC" : "ASC"));
    } else {
      setSortBy(field);
      setSortOrder("ASC");
    }
    setPage(1);
  };

  const handleCreate = async (values: CreatePatientPayload) => {
    try {
      await createPatient(values);
      setFormMode(null);
      await loadPatients();
    } catch (err) {
      throw new Error(getErrorMessage(err, "Failed to create patient"));
    }
  };

  const handleUpdate = async (values: CreatePatientPayload) => {
    if (!selectedPatient) return;
    try {
      await updatePatient(selectedPatient.id, values);
      setFormMode(null);
      setSelectedPatient(null);
      await loadPatients();
    } catch (err) {
      throw new Error(getErrorMessage(err, "Failed to update patient"));
    }
  };

  const handleDelete = async (patient: Patient) => {
    const confirmed = window.confirm(
      `Delete ${patient.firstName} ${patient.lastName}?`,
    );
    if (!confirmed) return;

    try {
      await deletePatient(patient.id);
      if (patients.length === 1 && page > 1) {
        setPage((prev) => prev - 1);
      } else {
        await loadPatients();
      }
    } catch (err) {
      setError(getErrorMessage(err, "Failed to delete patient"));
    }
  };

  const sortIndicator = (field: PatientSortField) => {
    if (sortBy !== field) return "";
    return sortOrder === "ASC" ? " ↑" : " ↓";
  };

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>Patients</h1>
          <p className="muted">
            Signed in as {user?.firstName} {user?.lastName} ({user?.role})
          </p>
        </div>
        <div className="header-actions">
          <ThemeToggle />
          {isAdmin && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setSelectedPatient(null);
                setFormMode("create");
              }}
            >
              Add patient
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleLogout}
          >
            Log out
          </button>
        </div>
      </header>

      <main className="app-main">
        <section className="toolbar">
          <div className="search-form">
            <input
              type="search"
              placeholder="Search by name or email..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
            />
            {searchInput && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setSearchInput("")}
              >
                Clear
              </button>
            )}
          </div>

          {!isAdmin && (
            <p className="info-banner">
              You have read-only access. Register or sign in as admin to create,
              edit, or delete patients.
            </p>
          )}
        </section>

        {error && <p className="error banner-error">{error}</p>}

        <section className="table-card">
          {isLoading ? (
            <div className="table-message">
              <Skeleton count={10} height={20} style={{ marginBottom: 8 }} />
            </div>
          ) : patients.length === 0 ? (
            <p className="muted table-message">No patients found.</p>
          ) : (
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => handleSort("firstName")}
                      >
                        First name{sortIndicator("firstName")}
                      </button>
                    </th>
                    <th>
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => handleSort("lastName")}
                      >
                        Last name{sortIndicator("lastName")}
                      </button>
                    </th>
                    <th>
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => handleSort("email")}
                      >
                        Email{sortIndicator("email")}
                      </button>
                    </th>
                    <th>Phone</th>
                    <th>
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => handleSort("dob")}
                      >
                        DOB{sortIndicator("dob")}
                      </button>
                    </th>
                    <th>
                      <button
                        type="button"
                        className="sort-btn"
                        onClick={() => handleSort("createdAt")}
                      >
                        Created{sortIndicator("createdAt")}
                      </button>
                    </th>
                    {isAdmin && <th>Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {patients.map((patient) => (
                    <tr key={patient.id}>
                      <td>{patient.firstName}</td>
                      <td>{patient.lastName}</td>
                      <td>{patient.email}</td>
                      <td>{patient.phoneNumber}</td>
                      <td>{patient.dob}</td>
                      <td>
                        {new Date(patient.createdAt).toLocaleDateString()}
                      </td>
                      {isAdmin && (
                        <td className="actions-cell">
                          <button
                            type="button"
                            className="btn btn-ghost"
                            onClick={() => {
                              setSelectedPatient(patient);
                              setFormMode("edit");
                            }}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-danger"
                            onClick={() => handleDelete(patient)}
                          >
                            Delete
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="pagination">
            <button
              type="button"
              className="btn btn-secondary"
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
            >
              Previous
            </button>
            <span className="muted">
              Page {page} of {totalPages} ({total} total)
            </span>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </section>
      </main>

      {formMode === "create" && (
        <PatientForm
          title="Add patient"
          onSubmit={handleCreate}
          onClose={() => setFormMode(null)}
        />
      )}

      {formMode === "edit" && selectedPatient && (
        <PatientForm
          title="Edit patient"
          initialValues={selectedPatient}
          onSubmit={handleUpdate}
          onClose={() => {
            setFormMode(null);
            setSelectedPatient(null);
          }}
        />
      )}
    </div>
  );
};

export default PatientsPage;
