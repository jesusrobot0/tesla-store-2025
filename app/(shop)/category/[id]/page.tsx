import { TitleFont } from "@/config/fonts";

interface CategoryPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CategoryPage({params}: CategoryPageProps) {
  const { id } = await params;
  return (
    <>
      <h1 className={`text-3xl font-bold text-red-500 ${TitleFont.className}`}>Category Page</h1>
      <h2 className={`text-2xl font-bold text-gray-500`}>{id}</h2>
    </>
  );
}