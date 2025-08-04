import { TypeCustomer } from "@/lib/schema/customer";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Input } from "../ui/input";

export default function CustomerList({
  customers,
}: {
  customers: TypeCustomer[];
}) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 @lg:px-6 @xl:px-12 @2xl:px-20 @3xl:px-24 my-8 flex flex-col gap-8">
      <Input placeholder="Search for a customer" className="lg:max-w-sm" />
      <div className="grid grid-cols-1 gap-2 md:gap-4 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
        {customers.map((customer) => (
          <Link
            href={`/customers/${customer.sein}`}
            key={customer.id}
            className="group relative text-left border rounded-md p-5 flex flex-row transition ease-in-out duration-150 cursor-pointer hover:bg-gray-50 min-h-32 md:min-h-44 h-44 !px-0 group pt-5 pb-0 hover:scale-105 hover:shadow-lg"
          >
            <div className="flex h-full w-full flex-col space-y-2 ">
              <div className="w-full justify-between space-y-1.5 px-5 flex flex-col ">
                <div>
                  <p className="flex-shrink truncate text-sm font-semibold pr-4">
                    {customer.short_name}
                  </p>
                  <span className="text-xs text-foreground-light">
                    {customer.market_category} | {customer.business_category}
                  </span>
                </div>
              </div>
            </div>
            <div className=" absolute right-4 top-4 text-foreground-lighter transition-all duration-200 group-hover:right-3 group-hover:text-foreground ">
              <ChevronRight />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
