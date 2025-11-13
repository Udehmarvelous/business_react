import { salesData } from "@/data/salesData";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, Tooltip, Legend } from "recharts";

interface SalesChartProps {
  chartType: "Bar" | "Line" | "Pie";
  threshold?: number;
}

export const SalesChart: React.FC<SalesChartProps> = ({ chartType, threshold }) => {
  const filteredData = threshold ? salesData.filter(d => d.sales >= threshold) : salesData;

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28"];

  if (chartType === "Line") {
    return (
      <LineChart width={500} height={300} data={filteredData}>
        <XAxis dataKey="year" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="sales" stroke="#8884d8" />
      </LineChart>
    );
  } else if (chartType === "Pie") {
    return (
      <PieChart width={400} height={400}>
        <Pie data={filteredData} dataKey="sales" nameKey="year" cx="50%" cy="50%" outerRadius={80} fill="#8884d8">
          {filteredData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    );
  }

  return (
    <BarChart width={500} height={300} data={filteredData}>
      <XAxis dataKey="year" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="sales" fill="#8884d8" />
    </BarChart>
  );
};
