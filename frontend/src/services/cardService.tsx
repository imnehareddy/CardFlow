
import axios from "axios";
import { getToken } from "./authService";

const API_URL = "http://localhost:8081/api";

// Attach JWT token
const getAuthHeaders = () => {
  const token = getToken();

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

export interface ActivationRequest {
  pin: string;
}

export interface ActivationResponse {
  message: string;
}

export interface CardSummary {
  cardId: number;
  cardNumber: string;
  cardTier: "STANDARD" | "PREMIUM";
  creditLimit: number;
  expiryDate: string;
  active: boolean;
}

// Activate a card belonging to the logged-in user
export const activateCard = async (
  cardId: string,
  data: ActivationRequest
): Promise<ActivationResponse> => {
  const response = await axios.post<ActivationResponse>(
    `${API_URL}/cards/${cardId}/activate`,
    data,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

// Get cards belonging to the logged-in user
export const getMyCards = async (): Promise<CardSummary[]> => {
  const response = await axios.get<CardSummary[]>(
    `${API_URL}/cards/my`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};

// Get a specific card belonging to the logged-in user
export const getCardById = async (
  cardId: string
): Promise<CardSummary> => {
  const response = await axios.get<CardSummary>(
    `${API_URL}/cards/${cardId}`,
    {
      headers: getAuthHeaders(),
    }
  );

  return response.data;
};
