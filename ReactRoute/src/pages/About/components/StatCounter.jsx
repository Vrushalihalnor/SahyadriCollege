import { useEffect, useState } from 'react';

const StatCounter = ({ end, label, color }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // total time (in ms)
    const incrementTime = 20; // interval time (in ms)
    const steps = duration / incrementTime;
    const stepValue = end / steps;

    const counter = setInterval(() => {
      start += stepValue;
      if (start >= end) {
        start = end;
        clearInterval(counter);
      }
      setCount(Math.floor(start));
    }, incrementTime);

    return () => clearInterval(counter);
  }, [end]);

  return (
    <div className="stat-box" style={{ backgroundColor: color }}>
      <span style={{ fontSize: '2rem', fontWeight: 'bold' }}>
        {count}+
      </span>
      <br />
      <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{label}</span>
    </div>
  );
};

export default StatCounter;
