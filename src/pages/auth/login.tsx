import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState, type FormEvent } from "react";
import { usePostLogin } from "./hooks/use-post-login";

export default function LoginPage() {
  const [credential, setCredential] = useState({
    email: "",
    password: "",
  });

  const { mutate } = usePostLogin();

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(credential);
    mutate(credential);
  };

  return (
    <form onSubmit={handleLogin} className="flex flex-col justify-center items-center gap-2 w-full min-h-screen">
      <Card className="w-full max-w-sm">
        <Card.Header>
          <Card.Title>Login Account</Card.Title>
          <Card.Description>Please enter your credentials</Card.Description>
          <Card.Action>
            <Button variant="link">Sign Up</Button>
          </Card.Action>
        </Card.Header>
        <Card.Content>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                onChange={(e) => setCredential({ ...credential, email: e.target.value })}
                placeholder="Email Address..."
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                  Forgot your password?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                onChange={(e) => setCredential({ ...credential, password: e.target.value })}
                placeholder="Password..."
                required
              />
            </div>
          </div>
        </Card.Content>
        <Card.Footer className="flex-col gap-2">
          <Button variant="default" type="submit" className="w-full">
            Login
          </Button>
          <Button variant="outline" disabled className="w-full">
            Login with Google
          </Button>
        </Card.Footer>
      </Card>
    </form>
  );
}
