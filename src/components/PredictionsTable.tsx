import React from "react";
import { RefreshCw, Database } from "lucide-react";
import { PredictionResponse } from "../types/prediction";

interface PredictionsTableProps {
  predictions: PredictionResponse[];
  isLoading: boolean;
  onRefresh: () => Promise<void>;
}

function formatDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString("pt-BR");
}

function getBadgeClass(predictedClass: number): string {
  if (predictedClass === 1) return "badge badge-normal";
  if (predictedClass === 2) return "badge badge-suspect";
  return "badge badge-pathological";
}

export const PredictionsTable: React.FC<PredictionsTableProps> = ({
  predictions,
  isLoading,
  onRefresh,
}) => {
  return (
    <section className="card">
      <div className="card-header">
        <div>
          <h2>Histórico de Predições</h2>
        </div>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onRefresh}
          disabled={isLoading}
        >
          <RefreshCw size={16} className={isLoading ? "spin" : ""} />
          Atualizar
        </button>
      </div>

      {predictions.length === 0 ? (
        <div className="empty-state">
          <Database size={24} />
          <p>
            {isLoading
              ? "Carregando predições..."
              : "Nenhuma predição registrada até o momento."}
          </p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Data / Hora</th>
                <th>Baseline</th>
                <th>Accelerations</th>
                <th>Fetal Mov.</th>
                <th>Uterine Contr.</th>
                <th>Classificação</th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((item) => (
                <tr key={item.id}>
                  <td>{formatDate(item.created_at)}</td>
                  <td className="mono">{item.baseline_value}</td>
                  <td className="mono">{item.accelerations}</td>
                  <td className="mono">{item.fetal_movement}</td>
                  <td className="mono">{item.uterine_contractions}</td>
                  <td>
                    <span className={getBadgeClass(item.predicted_class)}>
                      {item.predicted_label} ({item.predicted_class})
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};