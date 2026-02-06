"use client";

import { GalleryVerticalEnd, ArrowLeft } from "lucide-react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { useAuthStore } from "@/store/authStore";
import { useUserStore } from "@/store/userStore";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  LoginUserDocument,
  LoginUserMutation,
  LoginUserMutationVariables,
  User,
} from "@/gql/graphql";
import { useMutation } from "@apollo/client/react";

export function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const router = useRouter();
  const { email, setEmail, loginStep, setLoginStep } = useAuthStore();
  const [inputEmail, setInputEmail] = useState(email);
  const [password, setPassword] = useState("Test@1234");
  const { setUser } = useUserStore();

  const [login, { loading }] = useMutation<
    LoginUserMutation,
    LoginUserMutationVariables
  >(LoginUserDocument, {
    onCompleted: (data) => {
      if (data.login?.user) {
        setUser(data.login.user as User);
        toast.success(`Welcome back, ${data.login.user.fullname || "User"}!`);
      }
      router.push("/dashboard");
    },
    onError: (error) => {
      console.error("Login failed", error);
      toast.error(error.message || "Login failed. Please try again.");
    },
  });

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputEmail) {
      setEmail(inputEmail);
      setLoginStep("password");
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login({
      variables: {
        email,
        password,
      },
    });
  };

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <form
        onSubmit={
          loginStep === "email" ? handleEmailSubmit : handlePasswordSubmit
        }
      >
        <FieldGroup>
          <div className="flex flex-col items-center gap-2 text-center">
            <a
              href="#"
              className="flex flex-col items-center gap-2 font-medium"
            >
              <div className="flex size-8 items-center justify-center rounded-md">
                <GalleryVerticalEnd className="size-6" />
              </div>
              <span className="sr-only">Dialect Inc.</span>
            </a>
            <h1 className="text-xl font-bold">Welcome directly.</h1>
            <FieldDescription>
              Don&apos;t have an account? <Link href="/register">Sign up</Link>
            </FieldDescription>
          </div>

          {loginStep === "email" ? (
            <>
              <Field>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                  value={inputEmail}
                  onChange={(e) => setInputEmail(e.target.value)}
                />
              </Field>
              <Field>
                <Button type="submit">Continue</Button>
              </Field>
              <FieldSeparator>Or</FieldSeparator>
              <Field className="grid gap-4 sm:grid-cols-1">
                <Button variant="outline" type="button">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    className="mr-2 h-4 w-4"
                  >
                    <path
                      d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                      fill="currentColor"
                    />
                  </svg>
                  Continue with Google
                </Button>
              </Field>
            </>
          ) : (
            <>
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => setLoginStep("email")}
                    type="button"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <span className="font-medium text-foreground">{email}</span>
                </div>
                <Button
                  variant="link"
                  className="h-auto p-0"
                  onClick={() => setLoginStep("email")}
                  type="button"
                >
                  Edit
                </Button>
              </div>
              <Field>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  id="password"
                  type="password"
                  required
                  autoFocus
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </Field>
              <Field>
                <Button type="submit" disabled={loading}>
                  Login
                </Button>
              </Field>
            </>
          )}
        </FieldGroup>
      </form>
      <FieldDescription className="px-6 text-center">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </FieldDescription>
    </div>
  );
}
