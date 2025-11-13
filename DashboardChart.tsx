"use client";
import { useState } from "react";
import { SalesChart } from "../molecules/SalesChart";
import { ChartSelector } from "../atoms/ChartSelector";
import { InputField } from "../atoms/InputField";

export const DashboardChart = () => {
  const [chartType, setChartType] = useState<"Bar" | "Line" | "Pie">("Bar");
  const [threshold, setThreshold] = useState<number | "">("");

  return (
    <div className="p-4 border rounded shadow-md">
      <h2 className="text-xl font-bold mb-4">Sales Dashboard</h2>
      <ChartSelector onSelect={(type) => setChartType(type as "Bar" | "Line" | "Pie")} />
      <div className="my-4">
        <InputField
          placeholder="Enter sales threshold"
          value={threshold}
          onChange={(val) => setThreshold(Number(val))}
        />
      </div>
      <SalesChart chartType={chartType} threshold={threshold as number} />
    </div>
  );
};
