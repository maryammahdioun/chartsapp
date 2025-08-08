export const DetectChartType = (
  input: number | null | (number | null)[]
): "Single" | "Multi" => {
  if (typeof input === "number" || input === null) {
    return "Single";
  } else if (Array.isArray(input)) {
    return "Multi";
  }
  return "Single";
};
