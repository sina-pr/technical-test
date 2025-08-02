import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const MultiSeriesChart = ({ title, data }) => {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!Array.isArray(data) || data.length === 0) {
      console.error('MultiSeriesChart: Invalid or empty data array received.');
      return;
    }

    try {
      // Clear the SVG before re-rendering
      d3.select(svgRef.current).selectAll('*').remove();

      const margin = { top: 20, right: 30, bottom: 30, left: 40 };
      const width = 600 - margin.left - margin.right;
      const height = 400 - margin.top - margin.bottom;

      const svg = d3
        .select(svgRef.current)
        .attr('width', width + margin.left + margin.right)
        .attr('height', height + margin.top + margin.bottom)
        .append('g')
        .attr('transform', `translate(${margin.left},${margin.top})`);

      const colors = ['steelblue', 'green', 'red'];

      const transformedData = data.map(([timestamp, values]) => ({
        timestamp: timestamp,
        series: values
          ? values.map((value, i) => ({
              value,
              seriesIndex: i,
            }))
          : [null, null, null], // Handle cases where the entire values array is null
      }));

      const x = d3
        .scaleLinear()
        .domain(d3.extent(transformedData, (d) => d.timestamp))
        .range([0, width]);

      const allValues = transformedData
        .flatMap((d) => d.series)
        .filter((d) => d.value !== null)
        .map((d) => d.value);
      const y = d3
        .scaleLinear()
        .domain(d3.extent(allValues))
        .range([height, 0]);

      svg
        .append('g')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x));

      svg.append('g').call(d3.axisLeft(y));

      for (let i = 0; i < 3; i++) {
        const line = d3
          .line()
          .defined((d) => d.series[i].value !== null) // Skip null values for this specific line
          .x((d) => x(d.timestamp))
          .y((d) => y(d.series[i].value));

        svg
          .append('path')
          .datum(transformedData)
          .attr('fill', 'none')
          .attr('stroke', colors[i])
          .attr('stroke-width', 1.5)
          .attr('d', line);
      }
    } catch (error) {
      console.error(
        'MultiSeriesChart: An error occurred during D3 rendering.',
        error
      );
    }
  }, [data]); // Re-render if the data prop changes

  return (
    <div>
      <h3>{title}</h3>
      <svg ref={svgRef}></svg>
    </div>
  );
};

export default MultiSeriesChart;
