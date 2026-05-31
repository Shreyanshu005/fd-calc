"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface ChartDataItem {
  year: string;
  interest: number;
  isSelected: boolean;
}

interface BarChartSectionProps {
  data: ChartDataItem[];
}

const CustomLegend = () => {
  return (
    <div style={{ display: "flex", gap: "16px", marginBottom: "8px", fontSize: "11px", color: "#c6c1bc" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <div
          style={{
            width: "10px",
            height: "10px",
            backgroundColor: "#b08e6e",
            borderRadius: "2px",
          }}
        />
        <span>Selected Year</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "5px" }}>
        <div
          style={{
            width: "10px",
            height: "10px",
            backgroundColor: "#e6ccbb",
            borderRadius: "2px",
          }}
        />
        <span>Other Years</span>
      </div>
    </div>
  );
};

const formatYAxis = (value: number) => {
  return `₹${value}`;
};

export default function BarChartSection({ data }: BarChartSectionProps) {
  return (
    <div>
      <CustomLegend />
      <ResponsiveContainer width="100%" height={160}>
        <BarChart
          data={data}
          margin={{ top: 5, right: 10, left: 5, bottom: 0 }}
          barCategoryGap="30%"
        >
          <XAxis
            dataKey="year"
            tick={{ fontSize: 11, fill: "#c6c1bc" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: "#c6c1bc" }}
            axisLine={false}
            tickLine={false}
            tickFormatter={formatYAxis}
            width={52}
          />
          <Bar dataKey="interest" radius={[4, 4, 0, 0]} barSize={40}>
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill="#e6ccbb"
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
