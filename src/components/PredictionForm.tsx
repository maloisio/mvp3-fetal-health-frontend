import React, { useState } from "react";
import { Activity, Loader2, RotateCcw } from "lucide-react";
import { PredictRequest, PredictionResponse } from "../types/prediction";

interface PredictionFormProps {
  onSubmitPrediction: (payload: PredictRequest) => Promise<PredictionResponse>;
  isSubmitting: boolean;
}

const INITIAL_VALUES: PredictRequest = {
  baseline_value: 120,
  accelerations: 0.004,
  fetal_movement: 0,
  uterine_contractions: 0.004,
};

export const PredictionForm: React.FC<PredictionFormProps> = ({
  onSubmitPrediction,
  isSubmitting,
}) => {
  const [form, setForm] = useState<PredictRequest>(INITIAL_VALUES);
  const [lastResult, setLastResult] = useState<PredictionResponse | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const handleNumberChange =
    (field: keyof PredictRequest) =>
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value;
      setForm((prev) => ({
        ...prev,
        [field]: value === "" ? Number.NaN : Number(value),
      }));
    };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const hasInvalidNumber = Object.values(form).some(
      (v) => typeof v !== "number" || Number.isNaN(v) || !Number.isFinite(v)
    );
    if (hasInvalidNumber) {
      setFormError("Preencha todos os campos numéricos com valores válidos.");
      return;
    }

    try {
      const created = await onSubmitPrediction(form);
      setLastResult(created);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : "Falha ao executar predição."
      );
    }
  };

  const handleReset = () => {
    setForm(INITIAL_VALUES);
    setFormError(null);
  };

  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2>Nova Predição</h2>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleReset}
          disabled={isSubmitting}
        >
          <RotateCcw size={16} />
          Limpar
        </button>
      </div>

      <form onSubmit={handleSubmit} className="form-grid">
        <label className="field">
          <span>Baseline Value (bpm)</span>
          <input
            type="number"
            step="any"
            required
            value={Number.isNaN(form.baseline_value) ? "" : form.baseline_value}
            onChange={handleNumberChange("baseline_value")}
          />
        </label>

        <label className="field">
          <span>Accelerations</span>
          <input
            type="number"
            step="any"
            required
            value={Number.isNaN(form.accelerations) ? "" : form.accelerations}
            onChange={handleNumberChange("accelerations")}
          />
        </label>

        <label className="field">
          <span>Fetal Movement</span>
          <input
            type="number"
            step="any"
            required
            value={Number.isNaN(form.fetal_movement) ? "" : form.fetal_movement}
            onChange={handleNumberChange("fetal_movement")}
          />
        </label>

        <label className="field">
          <span>Uterine Contractions</span>
          <input
            type="number"
            step="any"
            required
            value={
              Number.isNaN(form.uterine_contractions)
                ? ""
                : form.uterine_contractions
            }
            onChange={handleNumberChange("uterine_contractions")}
          />
        </label>

        <div className="form-actions">
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={16} className="spin" />
                Calculando...
              </>
            ) : (
              <>
                <Activity size={16} />
                Executar Predição
              </>
            )}
          </button>
        </div>
      </form>

      {formError && (
        <div className="alert alert-error" role="alert">
          {formError}
        </div>
      )}

      {lastResult && (
        <div className="result-banner">
          <div>
            <span className="muted">Último resultado</span>
            <strong>
              {lastResult.predicted_label} (Classe {lastResult.predicted_class})
            </strong>
          </div>
          <span className="mono small">ID: {lastResult.id}</span>
        </div>
      )}
    </section>
  );
};