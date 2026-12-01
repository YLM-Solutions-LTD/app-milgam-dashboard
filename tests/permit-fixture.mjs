export function permitReport(valid, missing, expired) {
  const gauge = values => ({ Data: [{ Key: "Requirements", Values: Object.entries(values).map(([Key, Value]) => Value ? { Key, Value } : { Key }) }] });
  return {
    EvaluationDate: "2026-10-25",
    Totals: { Required: valid + missing + expired },
    Charts: {
      CoverageGauge: gauge({ InEffect: valid, Uncovered: missing + expired }),
      IssuesGauge: gauge({ Missing: missing, Expired: expired, VeryLate: 0, ApproachingExpiration: 0 })
    }
  };
}
