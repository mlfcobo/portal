import Image from "next/image";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react";
import GoogleSignIn from "@/components/auth/google-sign-in";
import { SignInAlert } from "@/components/auth/sign-in-alert";

export default async function SignInPage() {
  return (
    <div className="flex max-w-sm mx-auto min-h-screen gap-6 flex-col items-center justify-center">
      <div className="w-full flex gap-2 items-center">
        <Image
          src="/logo.png"
          width={50}
          height={50}
          className="aspect-auto pt-1"
          alt="Picture of the author"
        />
        <div>
          <h1 className="mb-1 text-xl font-semibold">CEBECO I Portal</h1>
          <p className="text-sm">Welcome back! Sign in to continue</p>
        </div>
      </div>
      <GoogleSignIn />
      <Alert>
        <Terminal className="h-4 w-4" />
        <AlertTitle>Notice!</AlertTitle>
        <AlertDescription>
          For security and convenience, our app only supports Google Sign-In,
          ensuring safe and seamless access.
        </AlertDescription>
      </Alert>
      <SignInAlert />
    </div>
  );
}
