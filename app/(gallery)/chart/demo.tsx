"use client"

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
  YAxis,
} from "recharts"

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"

const monthlyData = [
  { month: "T7", doanhThu: 185, donHang: 120 },
  { month: "T8", doanhThu: 240, donHang: 164 },
  { month: "T9", doanhThu: 215, donHang: 148 },
  { month: "T10", doanhThu: 310, donHang: 205 },
  { month: "T11", doanhThu: 365, donHang: 242 },
  { month: "T12", doanhThu: 428, donHang: 289 },
]

const channelPieData = [
  { channel: "website", label: "Website", value: 46, fill: "var(--color-website)" },
  { channel: "mobile", label: "Ứng dụng", value: 32, fill: "var(--color-mobile)" },
  { channel: "store", label: "Cửa hàng", value: 15, fill: "var(--color-store)" },
  { channel: "partner", label: "Đối tác", value: 7, fill: "var(--color-partner)" },
]

const monthlyConfig = {
  doanhThu: {
    label: "Doanh thu (triệu ₫)",
    color: "var(--chart-1)",
  },
  donHang: {
    label: "Số đơn hàng",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig

const pieConfig = {
  value: { label: "Tỷ trọng (%)" },
  website: { label: "Website", color: "var(--chart-1)" },
  mobile: { label: "Ứng dụng", color: "var(--chart-2)" },
  store: { label: "Cửa hàng", color: "var(--chart-3)" },
  partner: { label: "Đối tác", color: "var(--chart-4)" },
} satisfies ChartConfig

export function LineChartDemo() {
  return (
    <ChartContainer config={monthlyConfig} className="min-h-[220px] w-full">
      <LineChart data={monthlyData} margin={{ left: 4, right: 12, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={36} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Line
          type="monotone"
          dataKey="doanhThu"
          stroke="var(--color-doanhThu)"
          strokeWidth={2}
          dot={{ r: 3 }}
        />
        <Line
          type="monotone"
          dataKey="donHang"
          stroke="var(--color-donHang)"
          strokeWidth={2}
          dot={{ r: 3 }}
        />
      </LineChart>
    </ChartContainer>
  )
}

export function BarChartDemo() {
  return (
    <ChartContainer config={monthlyConfig} className="min-h-[220px] w-full">
      <BarChart data={monthlyData} margin={{ left: 4, right: 12, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={36} />
        <ChartTooltip content={<ChartTooltipContent />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="doanhThu" fill="var(--color-doanhThu)" radius={4} />
        <Bar dataKey="donHang" fill="var(--color-donHang)" radius={4} />
      </BarChart>
    </ChartContainer>
  )
}

export function AreaChartDemo() {
  return (
    <ChartContainer config={monthlyConfig} className="min-h-[220px] w-full">
      <AreaChart data={monthlyData} margin={{ left: 4, right: 12, top: 8 }}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
        <YAxis tickLine={false} axisLine={false} width={36} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Area
          type="monotone"
          dataKey="doanhThu"
          fill="var(--color-doanhThu)"
          fillOpacity={0.22}
          stroke="var(--color-doanhThu)"
          strokeWidth={2}
        />
        <Area
          type="monotone"
          dataKey="donHang"
          fill="var(--color-donHang)"
          fillOpacity={0.18}
          stroke="var(--color-donHang)"
          strokeWidth={2}
        />
      </AreaChart>
    </ChartContainer>
  )
}

export function PieChartDemo() {
  return (
    <ChartContainer
      config={pieConfig}
      className="mx-auto aspect-square max-h-[260px] w-full"
    >
      <PieChart>
        <ChartTooltip
          content={<ChartTooltipContent nameKey="channel" hideLabel />}
        />
        <Pie
          data={channelPieData}
          dataKey="value"
          nameKey="channel"
          innerRadius={52}
          outerRadius={88}
          strokeWidth={2}
        >
          {channelPieData.map((entry) => (
            <Cell key={entry.channel} fill={entry.fill} />
          ))}
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="channel" />} />
      </PieChart>
    </ChartContainer>
  )
}
