import config from "config";
import apiClient from "./api.client";
import {
  CreatePatientPayload,
  PaginatedPatientsResponse,
  Patient,
  PatientsQuery,
  UpdatePatientPayload,
} from "../types/patient.types";

export const getPatients = (query: PatientsQuery = {}) =>
  apiClient.get<PaginatedPatientsResponse>(config.apiRoutes.patients, {
    params: query,
  });

export const getPatient = (id: string) =>
  apiClient.get<Patient>(`${config.apiRoutes.patients}/${id}`);

export const createPatient = (payload: CreatePatientPayload) =>
  apiClient.post<Patient>(config.apiRoutes.patients, payload);

export const updatePatient = (id: string, payload: UpdatePatientPayload) =>
  apiClient.put<Patient>(`${config.apiRoutes.patients}/${id}`, payload);

export const deletePatient = (id: string) =>
  apiClient.delete<{ ok: boolean }>(`${config.apiRoutes.patients}/${id}`);
