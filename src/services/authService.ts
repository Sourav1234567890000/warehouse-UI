import api from "./api";

interface LoginCredentials {
    username: string;
    password: string;
}

interface TokenResponse {
    access: string;
    refresh: string;
}

interface UserProfile {
  id: number;
  username: string;
  email: string;
  role: "ADMIN" | "AUDITOR" | "TECHNICIAN";
  is_active: boolean;
}

export const getCurrentUser = async (
  accessToken: string
): Promise<UserProfile> => {
  const response = await api.get<UserProfile>("/api/accounts/me/", {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  return response.data;
};

export const loginUser = async (credentials: LoginCredentials): Promise<TokenResponse> => {
    const response = await api.post<TokenResponse>("/api/token/", credentials);
    return response.data;
};

