import CustomerList from "@/components/navigation/customer-list";
import { Customers } from "@/lib/schema/customer";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();

  const { data } = await supabase
    .from("customer_access")
    .select(`customer:customer!inner(*)`);

  const customers = data?.map((access) => access.customer);
  const result = Customers.safeParse(customers);
  const parsedCustomers = result.success ? result.data : [];

  if (parsedCustomers.length == 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-base">
          No access to any customer. Please contact admin.
        </p>
      </div>
    );
  }

  return <CustomerList customers={parsedCustomers} />;
}
