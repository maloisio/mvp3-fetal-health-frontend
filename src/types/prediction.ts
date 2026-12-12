export interface PredictRequest {
  baseline_value: number;
  accelerations: number;
  fetal_movement: number;
  uterine_contractions: number;
}

export interface PredictionResponse {
  id: string;
  seq_id?: number;
  baseline_value: number;
  accelerations: number;
  fetal_movement: number;
  uterine_contractions: number;
  predicted_class: number;
  predicted_label: string;
  created_at: string;
}