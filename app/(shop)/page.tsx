import { TitleFont } from "@/config/fonts";
export default function Home() {
  return (
    <>
      <h1 className={`text-3xl font-bold text-red-500 ${TitleFont.className}`}>Tesla Shop</h1>
      <h2 className={`text-2xl font-bold text-gray-500`}>The best Tesla products</h2>
    </>
  );
}
