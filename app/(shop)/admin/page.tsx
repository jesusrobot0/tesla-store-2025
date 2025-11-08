import { TitleFont } from "@/config/fonts";

export default function AdminPage() {
  return (
    <>
      <h1 className={`text-3xl font-bold text-red-500 ${TitleFont.className}`}>Admin Page</h1>
      <h2 className={`text-2xl font-bold text-gray-500`}>Manage your products</h2>
    </>
  );
}