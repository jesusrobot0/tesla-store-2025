import { TitleFont } from "@/config/fonts";

export default function RegisterPage() {
  return (
    <>
      <h1 className={`text-3xl font-bold text-red-500 ${TitleFont.className}`}>Register Page</h1>
      <h2 className={`text-2xl font-bold text-gray-500`}>Register to Tesla Shop</h2>
    </>
  );
}
