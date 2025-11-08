import { TitleFont } from "@/config/fonts";

export default function CartPage() {
  return (
    <>
      <h1 className={`text-3xl font-bold text-red-500 ${TitleFont.className}`}>Cart Page</h1>
      <h2 className={`text-2xl font-bold text-gray-500`}>Your cart is empty</h2>
    </>
  );
}