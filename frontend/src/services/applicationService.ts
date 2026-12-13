
import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://localhost:8081/api";

// Attach JWT token to requests
const getAuthHeaders = () => {
  const token = getToken();

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

export interface ApplicationRequest {
  applicantName: string;
  email: string;
  nationalId: string;
  annualIncome: number;
  creditScore: number;
}

export interface ApplicationResponse {
  applicationId: number;
  status: "APPROVED" | "REJECTED" | "PENDING";
  cardId?: number;
  cardTier?: "STANDARD" | "PREMIUM";
  creditLimit?: number;
  rejectionReason?: string;
}

// Submit application for logged-in user
export const submitApplication = async (
  data: ApplicationRequest
): Promise<ApplicationResponse> => {
  const response = await axios.post<ApplicationResponse>(
    `${API_URL}/applications`,
    data,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

// Get applications of logged-in user
export const getMyApplications = async () => {
  const response = await axios.get(
    `${API_URL}/applications/my`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};
