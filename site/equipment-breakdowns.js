function activity(value) {
  if (typeof value === "string") value = value.trim().toLowerCase();
  if ([true, 1, "1", "true"].includes(value)) return "פעיל";
  if ([false, 0, "0", "false"].includes(value)) return "לא פעיל";
  return "לא ידוע";
}

// Keep the calendar month as reported, independent of the browser's time zone.
function recordedMonth(value) {
  if (value == null || value === "") return "ללא תאריך רשום";
  const parts = /^(\d{4})-(\d{2})-(\d{2})(?:T|\s|$)/.exec(String(value));
  if (parts) {
    const day = new Date(parts[0].slice(0, 10) + "T00:00:00Z");
    if (Number.isFinite(day.getTime()) && day.toISOString().slice(0, 10) === parts[0].slice(0, 10))
      return parts[1] + "-" + parts[2];
  }
  return "תאריך לא מזוהה";
}

export function equipmentBreakdowns(facts) {
  const nextMonth = row => recordedMonth(row.NextTreatmentDate);
  const lastMonth = row => recordedMonth(row.LastTreatmentDate);
  const groups = [
    ["מצב פעילות רשום", row => activity(row.IsActive)],
    ["סוג ציוד לפי מזהה", row => row.EquipmentTypeId == null || row.EquipmentTypeId === "" ? "ללא מזהה סוג" : String(row.EquipmentTypeId)],
    ["חודש הטיפול הבא הרשום", nextMonth],
    ["חודש הטיפול האחרון הרשום", lastMonth]
  ];
  return groups.map(([title, label]) => {
    const counts = new Map();
    for (const row of facts) {
      const key = label(row);
      counts.set(key, (counts.get(key) || 0) + 1);
    }
    const rows = [...counts].sort(([a], [b]) => a.localeCompare(b, "he", { numeric: true }));
    if (label === nextMonth || label === lastMonth) {
      for (const row of rows) row[0] = row[0].replace(/^(\d{4})-(\d{2})$/, "$2/$1");
    }
    return { title, rows };
  });
}
