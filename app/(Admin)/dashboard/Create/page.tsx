import { getProperties } from "@/app/lib/api-server";
import CreateForm from "./CreateForm";

export default async function CreatePage() {
  const properties = await getProperties();
  return <CreateForm initialProperties={properties} />;
}