import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { confirmEmail } from "../api/auth";

const ConfirmEmail = () => {
  const [status, setStatus] = useState("Verifying...");
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  useEffect(() => {
    const token = searchParams.get("token");
    if (!token) {
      setStatus("Invalid confirmation link.");
      return;
    }

    const verify = async () => {
      try {
        const res = await confirmEmail(token);
        if (res.data.ok) {
          setStatus("✅ Email confirmed! Redirecting to login...");
          setTimeout(() => navigate("/login"), 5000);
        } else {
          setStatus(res.data.error || "Invalid or expired token ❌");
        }
      } catch (err: any) {
        setStatus("Something went wrong. Try again later.");
      }
    };

    verify();
  }, [searchParams, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <div className="p-6 border rounded shadow text-center">
        <h1 className="text-xl font-bold">Confirming Email</h1>
        <p className="mt-2">{status}</p>
      </div>
    </div>
  );
};

export default ConfirmEmail;
