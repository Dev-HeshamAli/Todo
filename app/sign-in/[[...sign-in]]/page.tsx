import { SignIn } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="flex h-[90vh] items-center justify-center">
      <SignIn fallbackRedirectUrl="/" />
    </div>
  );
}
