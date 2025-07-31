import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { TypeMonthlyConsumption } from "@/lib/schema/usage";

import { toMonthName } from "@/lib/utils";

export const MonthlyMetricsCards = ({
  data,
}: {
  data: TypeMonthlyConsumption[];
}) => {
  const average =
    data.reduce((acc, curr) => acc + curr.kwh_total, 0) / data.length;
  const max = data.reduce((prev, current) =>
    prev.kwh_total > current.kwh_total ? prev : current
  );
  const min = data.reduce((prev, current) =>
    prev.kwh_total < current.kwh_total ? prev : current
  );

  const last = data[data.length - 1];
  const { month, year } = last;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      <Card className="@container/card py-4 justify-between">
        <CardHeader>
          <CardDescription>Average Monthly Energy Consumption</CardDescription>
          <CardTitle className="font-bold tabular-nums @[250px]/card:text-3xl">
            <p className="text-lg">
              {average.toLocaleString()}
              <span className="font-mono text-sm"> kWh</span>
            </p>
          </CardTitle>
        </CardHeader>
        <CardFooter className="float-end">
          <p className="text-xs">{`As of ${toMonthName(month)} ${year}`}</p>
        </CardFooter>
      </Card>
      <Card className="@container/card py-4 justify-between">
        <CardHeader>
          <CardDescription>Highest Energy Consumption Month</CardDescription>
          <CardTitle className="font-bold tabular-nums @[250px]/card:text-3xl">
            <p className="text-lg">
              {max.kwh_total.toLocaleString()}
              <span className="font-mono text-sm"> kWh</span>
            </p>
          </CardTitle>
        </CardHeader>
        <CardFooter>
          <p className="text-xs">
            {toMonthName(max.month)} {max.year}
          </p>
        </CardFooter>
      </Card>
      <Card className="@container/card py-4 justify-between">
        <CardHeader>
          <CardDescription>Lowest Energy Consumption Month</CardDescription>
          <CardTitle className="font-bold tabular-nums @[250px]/card:text-3xl">
            <p className="text-lg">
              {min.kwh_total.toLocaleString()}
              <span className="font-mono text-sm"> kWh</span>
            </p>
          </CardTitle>
        </CardHeader>
        <CardFooter>
          <p className="text-xs">
            {toMonthName(min.month)} {min.year}
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};
