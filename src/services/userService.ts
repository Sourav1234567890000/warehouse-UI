import api from "./api";

export interface ManagedUser {
  id: number;
  username: string;
  email: string;
  role: "ADMIN" | "AUDITOR" | "TECHNICIAN";
  is_active: boolean;
  date_joined: string;
}

export interface CreateUserData {
  username: string;
  email: string;
  role: "AUDITOR" | "TECHNICIAN";
  password: string;
}

export const getUsers = async (): Promise<ManagedUser[]> => {
  const response = await api.get("/api/accounts/users/");
  return response.data.users;
};

export const createUser = async (data: CreateUserData) => {
  const response = await api.post("/api/accounts/users/", data);
  return response.data;
};

export const updateUser = async (
  userId: number,
  data: Partial<Pick<ManagedUser, "username" | "email" | "role">>
) => {
  const response = await api.patch(`/api/accounts/users/${userId}/`, data);
  return response.data;
};

export const resetUserPassword = async (
  userId: number,
  password: string
) => {
  const response = await api.patch(
    `/api/accounts/users/${userId}/password/`,
    { password }
  );
  return response.data;
};

export const deactivateUser = async (userId: number) => {
  const response = await api.patch(
    `/api/accounts/users/${userId}/deactivate/`
  );
  return response.data;
};