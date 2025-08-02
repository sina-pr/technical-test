import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const SingleSeriesChart = ({ title, data }) => {
  const svgRef = useRef(null);
  useEffect(() => {
    if (!Array.isArray(data) || data.length === 0) {
      console.error('SingleSeriesChart: Invalid or empty data array received.');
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

      const filteredData = data.filter((d) => d[1] !== null);

      const x = d3
        .scaleLinear()
        .domain(d3.extent(data, (d) => d[0]))
        .range([0, width]);

      const y = d3
        .scaleLinear()
        .domain(d3.extent(filteredData, (d) => d[1])) // Use only valid values for the y-axis
        .range([height, 0]);

      // 3. Axes
      svg
        .append('g')
        .attr('transform', `translate(0,${height})`)
        .call(d3.axisBottom(x));

      svg.append('g').call(d3.axisLeft(y));

      const line = d3
        .line()
        .defined((d) => d[1] !== null) // this will breaks the line at null values
        .x((d) => x(d[0]))
        .y((d) => y(d[1]));

      svg
        .append('path')
        .datum(data)
        .attr('fill', 'none')
        .attr('stroke', 'steelblue')
        .attr('stroke-width', 1.5)
        .attr('d', line);
    } catch (error) {
      console.error(
        'SingleSeriesChart: An error occurred during D3 rendering.',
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

export default SingleSeriesChart;
