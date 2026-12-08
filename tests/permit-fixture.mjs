export function permitReport(valid, missing, expired) {
  return {
    EvaluationDate: "2026-10-25",
    Items: [{ ValidCount: valid, MissingCount: missing, OverdueCount: expired, AsOf: "2026-10-25", ValueDate: "2026-10-25" }],
    TotalCount: 1
  };
}
