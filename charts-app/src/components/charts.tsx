import { useEffect, useState } from "react";
import type { chartType } from "./types";
import { ChartRender } from "./ChartRender";

export const Charts = () => {
  const [data, setData] = useState<chartType[]>([]);

  useEffect(() => {
    fetch(
      "https://gist.githubusercontent.com/neysidev/15a03751c9732a5a13b4ff1e1a3afe8d/raw/50b9524ba3a3bfdfcee166cd0afafd8f48ed2049/data.json"
    )
      .then((res) => res.json())
      .then((json) => setData(json))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div>
      {data.map((chart, index) => (
        <div key={index} style={{ marginBottom: 40 }}>
          <h3>
            Chart #{index + 1} {chart.title}
          </h3>
          <ChartRender data={chart.data} />
        </div>
      ))}
    </div>
  );
};
