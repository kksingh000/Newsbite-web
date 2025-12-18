"use client";

import React from 'react';
import { Line } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    ChartData,
} from 'chart.js';

// Register ChartJS components
ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend
);

interface InsightsChartProps {
    trendData: ChartData<'line'>;
}

export default function InsightsChart({ trendData }: InsightsChartProps) {
    return (
        <div className="h-96">
            <Line
                data={trendData}
                options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { display: false },
                        tooltip: {
                            backgroundColor: '#0f172a',
                            padding: 12,
                            titleFont: { size: 10, weight: 'bold' },
                            bodyFont: { size: 12, weight: 'bold' }
                        }
                    },
                    scales: {
                        x: { grid: { display: false }, ticks: { font: { weight: 'bold', size: 10 } } },
                        y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { font: { weight: 'bold', size: 10 } } }
                    }
                }}
            />
        </div>
    );
}
