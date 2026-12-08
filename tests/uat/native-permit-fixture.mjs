export function permitReport(valid = 7, missing = 3, overdue = 2) {
  return {
    EvaluationDate: "2026-10-25",
    Totals: { Required: valid + missing + overdue },
    Charts: {
      CoverageGauge: { Data: [{ Key: "Requirements", Values: [
        { Key: "InEffect", Value: valid },
        { Key: "Uncovered", Value: missing + overdue }
      ] }] },
      IssuesGauge: { Data: [{ Key: "Requirements", Values: [
        { Key: "ApproachingExpiration", Value: 0 },
        { Key: "Expired", Value: overdue },
        { Key: "VeryLate", Value: 0 },
        { Key: "Missing", Value: missing }
      ] }] }
    }
  };
}
