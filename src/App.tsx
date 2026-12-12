import { useCallback, useEffect, useState } from "react";
import { HeartPulse } from "lucide-react";
import { PredictionForm } from "./components/PredictionForm";
import { PredictionsTable } from "./components/PredictionsTable";
import { createPrediction, listPredictions } from "./services/predictionApi";
import { PredictRequest, PredictionResponse } from "./types/prediction";

export function App() {
  const [predictions, setPredictions] = useState<PredictionResponse[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [listError, setListError] = useState<string | null>(null);

  const loadPredictions = useCallback(async () => {
    setIsLoading(true);
    setListError(null);
    try {
      const data = await listPredictions();
      setPredictions(data);
    } catch (err) {
      setListError(
        err instanceof Error ? err.message : "Erro ao carregar histórico."
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPredictions();
  }, [loadPredictions]);

  const handleCreatePrediction = async (
    payload: PredictRequest
  ): Promise<PredictionResponse> => {
    setIsSubmitting(true);
    try {
      const created = await createPrediction(payload);
      setPredictions((prev) => [created, ...prev]);
      return created;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="container">
      <header className="page-header">
        <div className="title-row">
          <HeartPulse size={28} />
          <h1>Fetal Health Classification</h1>
        </div>
      </header>

      {listError && (
        <div className="alert alert-error" role="alert">
          {listError}
        </div>
      )}

      <main className="layout-grid">
        <PredictionForm
          onSubmitPrediction={handleCreatePrediction}
          isSubmitting={isSubmitting}
        />
        <PredictionsTable
          predictions={predictions}
          isLoading={isLoading}
          onRefresh={loadPredictions}
        />
      </main>
    </div>
  );
}

export default App;