export type Patient = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
  createdAt: string;
  updatedAt: string;
};

export type CreatePatientPayload = {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  dob: string;
};

export type UpdatePatientPayload = Partial<CreatePatientPayload>;

export type PatientSortField =
  | "firstName"
  | "lastName"
  | "email"
  | "dob"
  | "createdAt";

export type SortOrder = "ASC" | "DESC";

export type PatientsQuery = {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: PatientSortField;
  sortOrder?: SortOrder;
};

export type PaginatedPatientsResponse = {
  data: Patient[];
  page: number;
  limit: number;
  total: number;
};
