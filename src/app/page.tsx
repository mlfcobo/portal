import CustomerList from "@/components/customer-list";
import { Customers } from "@/lib/schema/customer";
import { createClient } from "@/lib/supabase/server";

export default async function Home() {
  const supabase = await createClient();
  const { data } = await supabase.from("customer").select("*");
  const result = Customers.safeParse(data);
  const customers = result.success ? result.data : [];

  return (
    <div>
      <CustomerList customers={customers} />
    </div>
  );
}
