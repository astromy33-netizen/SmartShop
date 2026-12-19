import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const AdminChart = ({ data }) => (
  <div className="h-72 rounded-2xl bg-[var(--color-surface)] p-4 shadow-lifted">
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <XAxis dataKey="label" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="value" stroke="#e76f51" strokeWidth={3} />
      </LineChart>
    </ResponsiveContainer>
  </div>
);

export default AdminChart;
