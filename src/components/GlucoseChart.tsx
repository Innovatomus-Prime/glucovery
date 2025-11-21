import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, ReferenceLine } from "recharts";

// Mock data for demonstration
const generateGlucoseData = () => {
  const data = [];
  const now = new Date();
  
  for (let i = 96; i >= 0; i--) {
    const time = new Date(now.getTime() - i * 15 * 60 * 1000);
    const hour = time.getHours();
    const minute = time.getMinutes();
    
    // Simulate realistic glucose patterns
    let glucose = 120;
    if (hour >= 6 && hour <= 8) glucose += Math.random() * 30 - 10; // Morning rise
    else if (hour >= 12 && hour <= 13) glucose += Math.random() * 40; // Post-lunch
    else if (hour >= 18 && hour <= 19) glucose += Math.random() * 35; // Post-dinner
    else glucose += Math.random() * 20 - 10; // Normal variation
    
    data.push({
      time: `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`,
      glucose: Math.round(Math.max(70, Math.min(200, glucose))),
    });
  }
  
  return data;
};

const data = generateGlucoseData();

export default function GlucoseChart() {
  return (
    <div className="w-full h-[300px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
          <XAxis 
            dataKey="time" 
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
            tickFormatter={(value, index) => {
              // Show every 6th hour (every 24 data points)
              return index % 24 === 0 ? value : '';
            }}
          />
          <YAxis 
            stroke="hsl(var(--muted-foreground))"
            tick={{ fontSize: 12 }}
            domain={[50, 220]}
          />
          {/* Target range lines */}
          <ReferenceLine y={180} stroke="hsl(var(--elevated))" strokeDasharray="3 3" strokeOpacity={0.6} />
          <ReferenceLine y={70} stroke="hsl(var(--low))" strokeDasharray="3 3" strokeOpacity={0.6} />
          
          <Line 
            type="monotone" 
            dataKey="glucose" 
            stroke="hsl(var(--primary))" 
            strokeWidth={3}
            dot={false}
            activeDot={{ r: 6, fill: "hsl(var(--primary))" }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
