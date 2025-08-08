import * as d3 from "d3";
import { useEffect, useRef } from "react";
import { DetectChartType } from "../utils";

type SingleSeries = [number, number | null][];
type MultiSeries = [number, [number | null, number | null, number | null]][];

export const ChartRender = ({ data }: { data: SingleSeries | MultiSeries }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    if (!data || data.length === 0) return;

    const width = 1000;
    const height = 200;
    const margin = { top: 20, right: 20, bottom: 40, left: 50 };

    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const isMulti = DetectChartType(data[0][1]) === "Multi";

    const xScale = d3
      .scaleLinear()
      .domain(d3.extent(data, (d) => d[0]) as unknown as [number, number])
      .range([margin.left, width - margin.right]);

    if (!isMulti) {
      const single = data as SingleSeries;
      const yVals = single
        .map((d) => d[1])
        .filter((v): v is number => v !== null && !isNaN(v));
      const yDomain = yVals.length
        ? (d3.extent(yVals) as [number, number])
        : [0, 1];
      const yScale = d3
        .scaleLinear()
        .domain(yDomain)
        .range([height - margin.bottom, margin.top]);

      const line = d3
        .line<[number, number | null]>()
        .defined((d) => d[1] !== null && !isNaN(d[1]!))
        .x((d) => xScale(d[0]))
        .y((d) => yScale(d[1]!))
        .curve(d3.curveLinear);

      svg
        .append("path")
        .datum(single)
        .attr("fill", "none")
        .attr("stroke", "pink")
        .attr("stroke-width", 2)
        .attr("d", line);

      svg
        .append("g")
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(xScale).ticks(5));
      svg
        .append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(d3.axisLeft(yScale).ticks(5));
    } else {
      const multi = data as MultiSeries;
      const colors = ["blue", "green", "red"];
      const allY = multi
        .flatMap((d) => d[1])
        .filter((v): v is number => v !== null && !isNaN(v));
      const yDomain = allY.length
        ? (d3.extent(allY) as [number, number])
        : [0, 1];
      const yScale = d3
        .scaleLinear()
        .domain(yDomain)
        .range([height - margin.bottom, margin.top]);

      [0, 1, 2].forEach((i) => {
        const seriesLine = d3
          .line<[number, [number | null, number | null, number | null]]>()
          .defined((d) => d[1][i] !== null && !isNaN(d[1][i]!))
          .x((d) => xScale(d[0]))
          .y((d) => yScale(d[1][i]!))
          .curve(d3.curveLinear);

        svg
          .append("path")
          .datum(multi)
          .attr("fill", "none")
          .attr("stroke", colors[i])
          .attr("stroke-width", 2)
          .attr("d", seriesLine);
      });

      svg
        .append("g")
        .attr("transform", `translate(0,${height - margin.bottom})`)
        .call(d3.axisBottom(xScale).ticks(5));
      svg
        .append("g")
        .attr("transform", `translate(${margin.left},0)`)
        .call(d3.axisLeft(yScale).ticks(5));
    }
  }, [data]);

  return (
    <svg
      ref={svgRef}
      width={800}
      height={200}
      style={{ border: "1px solid #ccc" }}
    />
  );
};
