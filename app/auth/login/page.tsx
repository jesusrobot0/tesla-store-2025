import { TitleFont } from "@/config/fonts";

export default function LoginPage() {
  return (
    <>
      <h1 className={`text-3xl font-bold text-red-500 ${TitleFont.className}`}>Auth Page</h1>
      <h2 className={`text-2xl font-bold text-gray-500`}>Login to your account</h2>
    </>
  );
}
