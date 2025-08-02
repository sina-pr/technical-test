import { useState, useEffect } from 'react';
import SingleSeriesChart from './SingleSeriesChart';
import MultiSeriesChart from './MultiSeriesChart';

const ChartContainer = () => {
  const [charts, setCharts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/data.json');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        setCharts(data);
      } catch (error) {
        console.error('Failed to fetch chart data:', error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      {charts.map((chart, index) => {
        // Check if the first data point's value is an array
        const isMultiSeries = Array.isArray(chart.data[0][1]);
        return (
          <div key={index}>
            <h3>{chart.title}</h3>
            {isMultiSeries ? (
              <MultiSeriesChart data={chart.data} />
            ) : (
              <SingleSeriesChart data={chart.data} />
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ChartContainer;
