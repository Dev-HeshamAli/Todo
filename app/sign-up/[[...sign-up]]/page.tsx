import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex h-[90vh] items-center justify-center">
      <SignUp fallbackRedirectUrl="/" />
    </div>
  );
}
