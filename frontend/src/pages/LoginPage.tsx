import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/useAuth";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Alert, AlertTitle } from "@/components/ui/alert";
import { ExclamationTriangleIcon } from "@radix-ui/react-icons";


export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");
  const [showAlert, setShowAlert] = useState(false);

  const { login, user } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simple validation
    if (!email.trim() || !password.trim()) {
      setError("Email and password are required.");
      setShowAlert(true);
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    try {
      setError(""); // Clear existing error
      const user = await login(email, password); // this will update user in context
      if (rememberMe) {
        localStorage.setItem("user", JSON.stringify(user));
      } else {
        sessionStorage.setItem("user", JSON.stringify(user));
      }
    } catch (err) {
      const error = err as Error;
      // alert(error.message);
      setError(error.message);
      setShowAlert(true);
      setEmail("");
      setPassword("");
    }
  };

  useEffect(() => {
    if (user?.role === "Admin") navigate("dashboard");
    if (user?.role === "Manager") navigate("dashboard/manager");
  }, [user, navigate]);

  useEffect(() => {
    if (showAlert) {
      const hideTimer = setTimeout(() => {
        setShowAlert(false);
      }, 4000); // fade out

      const clearErrorTimer = setTimeout(() => {
        setError(""); // remove message after fade
      }, 4500); // wait until after fade

      return () => {
        clearTimeout(hideTimer);
        clearTimeout(clearErrorTimer);
      };
    }
  }, [showAlert]);

  return (
    <div className="flex min-h-screen bg-blue-50 items-center justify-center relative">
      <div className="flex rounded-[30px] overflow-hidden w-[900px] shadow-lg">
        {/* Left: Image & Logo */}
        <div className="bg-red-600 w-1/2 p-6 flex flex-col items-center justify-center text-white">
          {/* <div className="text-5xl font-bold mb-4">SENCO</div> */}
          <img
            src='/icon-senco.png'
            alt="Jewelry"
            className="max-w-full h-auto"
          />
        </div>

        {/* Right: Login Form */}
        <div className="bg-blue-900 text-white w-1/2 p-10 flex flex-col justify-center">
          <h2 className="text-2xl font-bold mb-2">Login to your account</h2>
          <p className="mb-6 text-sm">
            Don’t have an account?{" "}
            <a href="#" className="text-yellow-300 hover:underline">
              Sign up
            </a>
          </p>
          {/* Error Alert */}
          {error && (
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${showAlert ? "max-h-[200px] opacity-100" : "max-h-0 opacity-0"
                }`}
            >
              <Alert variant="destructive" className="mb-4">
                <ExclamationTriangleIcon className="h-4 w-4" />
                <AlertTitle>{error}</AlertTitle>
              </Alert>
            </div>
          )}

          <form className="space-y-4" onSubmit={handleSubmit}>
            <div>
              <Label htmlFor="name">Email</Label>
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="Enter Email"
                className="mt-1 bg-white text-black"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Enter password"
                className="mt-1 bg-white text-black"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(Boolean(checked))}
                />
                <Label htmlFor="remember">Remember me</Label>
              </div>
              <a href="#" className="text-white hover:underline">
                Forgot Password?
              </a>
            </div>

            <Button type="submit" className="w-full bg-gray-300 text-blue-900 font-semibold hover:bg-gray-400">
              Login
            </Button>
          </form>
        </div>
        {/* Bottom-left logo and text */}
        <div className="absolute bottom-4 left-4 flex flex-col items-start text-gray-600 text-sm">
          <img src="/telogo.svg" alt="tetechlogo" className="h-15 w-auto" />
          <span className="mb-1">Powered By <strong>TE TechSolution</strong></span>
        </div>
      </div>
    </div>
  );
}
