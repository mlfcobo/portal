"use client";
import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import { useIsMobile } from "@/hooks/use-mobile";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { TypeDailyConsumption } from "@/lib/schema/usage";
import { format } from "date-fns";

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  kwh: {
    label: "kwh",
    color: "var(--primary)",
  },
} satisfies ChartConfig;

export function DailyConsumptionChart({
  data,
  from,
  to,
  total,
}: {
  data: TypeDailyConsumption[];
  from: Date;
  to: Date;
  total?: number;
}) {
  const isMobile = useIsMobile();
  return (
    <Card className="@container/card py-0">
      <CardHeader className="flex flex-col items-stretch border-b !p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 pt-4 pb-3 sm:!py-0">
          <CardTitle>{format(to, "MMMM yyyy")}</CardTitle>
          <CardDescription>
            {format(from, "MMMM dd")} - {format(to, "MMMM dd, yyyy")}
          </CardDescription>
        </div>
        <div className="flex">
          <button className="data-[active=true]:bg-muted/50 relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l sm:border-t-0 sm:border-l sm:px-8 sm:py-6">
            <span className="text-muted-foreground text-xs">
              Total Energy Consumption
            </span>
            <span className="text-lg leading-none font-bold sm:text-2xl">
              {total?.toLocaleString()}{" "}
              <span className="text-xs font-mono">kWh</span>
            </span>
          </button>
        </div>
      </CardHeader>

      <CardContent className="px-2 sm:px-6">
        <ChartContainer
          config={chartConfig}
          className="aspect-auto h-[250px] w-full"
        >
          <AreaChart
            data={data}
            margin={{
              left: 8,
              right: 8,
              top: 5,
              bottom: 5,
            }}
          >
            <defs>
              <linearGradient id="fillKwh" x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="5%"
                  stopColor="var(--color-kwh)"
                  stopOpacity={1.0}
                />
                <stop
                  offset="95%"
                  stopColor="var(--color-kwh)"
                  stopOpacity={0.1}
                />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              minTickGap={16}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <YAxis />

            <ChartTooltip
              cursor={false}
              defaultIndex={isMobile ? -1 : 10}
              content={
                <ChartTooltipContent
                  className="w-[180px]"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                    });
                  }}
                  indicator="dot"
                />
              }
            />
            <Area
              dataKey="kwh_total"
              type="natural"
              fill="url(#fillKwh)"
              stroke="var(--color-kwh)"
              stackId="a"
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
