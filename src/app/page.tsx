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

  return (
    <div>
      <CustomerList customers={parsedCustomers} />
    </div>
  );
}
