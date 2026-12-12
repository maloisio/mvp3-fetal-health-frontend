import { PredictRequest, PredictionResponse } from "../types/prediction";

const API_BASE_URL =
  import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/fetal-health";

async function parseErrorDetail(response: Response): Promise<string> {
  try {
    const data = await response.json();
    if (typeof data?.detail === "string") return data.detail;
    if (Array.isArray(data?.detail)) {
      return data.detail.map((item: { msg?: string }) => item.msg).filter(Boolean).join("; ");
    }
  } catch {
    // ignora erro de parse JSON
  }
  return `Erro HTTP ${response.status} (${response.statusText})`;
}

export async function createPrediction(
  payload: PredictRequest
): Promise<PredictionResponse> {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error(await parseErrorDetail(response));
  }

  return response.json();
}

export async function listPredictions(): Promise<PredictionResponse[]> {
  const response = await fetch(`${API_BASE_URL}/predictions`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(await parseErrorDetail(response));
  }

  return response.json();
}