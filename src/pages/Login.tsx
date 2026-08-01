import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";
import { authService } from "../services/authService";

export default function Login() {
  const navigate = useNavigate();
  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    setLoading(true);
    await authService.requestOtp(phone);
    setLoading(false);
    setStep("otp");
  };

  const verify = async () => {
    setLoading(true);
    await authService.verifyOtp(phone, otp.join(""));
    setLoading(false);
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:items-center md:justify-center">
      <div className="w-full md:max-w-md md:bg-white md:rounded-2xl md:shadow-premium md:p-xl flex flex-col min-h-screen md:min-h-0 px-margin-mobile pt-xl">
        <div className="flex items-center gap-2 mb-xl">
          <Icon name="restaurant" className="text-primary" size={28} />
          <span className="text-headline-lg text-primary">Dining Zone</span>
        </div>

        {step === "phone" ? (
          <>
            <h1 className="text-headline-xl-mobile md:text-headline-xl text-on-background mb-2">Welcome back</h1>
            <p className="text-body-lg text-on-surface-variant mb-xl">
              Sign in to order food, book tables, and track your favorites.
            </p>

            <label className="text-label-sm font-semibold text-on-surface-variant mb-1 block">
              Phone number or email
            </label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+1 (555) 000-0000"
              className="w-full border border-outline-variant focus:border-2 focus:border-primary rounded-xl px-4 py-3 mb-lg text-body-lg text-on-surface"
            />

            <Button fullWidth size="lg" disabled={!phone || loading} onClick={sendOtp}>
              {loading ? "Sending..." : "Continue"}
            </Button>

            <div className="flex items-center gap-3 my-lg">
              <div className="flex-1 h-px bg-outline-variant" />
              <span className="text-label-sm text-on-surface-variant">OR</span>
              <div className="flex-1 h-px bg-outline-variant" />
            </div>

            <div className="flex flex-col gap-3">
              <button className="w-full border border-outline-variant rounded-xl py-3 flex items-center justify-center gap-3 font-semibold text-body-md hover:bg-surface-container-low transition-colors">
                <Icon name="mail" className="text-on-surface-variant" size={20} />
                Continue with Google
              </button>
              <button className="w-full border border-outline-variant rounded-xl py-3 flex items-center justify-center gap-3 font-semibold text-body-md hover:bg-surface-container-low transition-colors">
                <Icon name="phone_iphone" className="text-on-surface-variant" size={20} />
                Continue with Apple
              </button>
            </div>

            <p className="text-center text-label-sm text-on-surface-variant mt-xl">
              Don't have an account?{" "}
              <span className="text-primary font-semibold cursor-pointer">Sign up</span>
            </p>
          </>
        ) : (
          <>
            <h1 className="text-headline-xl-mobile md:text-headline-xl text-on-background mb-2">Verify your number</h1>
            <p className="text-body-lg text-on-surface-variant mb-xl">
              Enter the 4-digit code we sent to {phone || "your phone"}.
            </p>

            <div className="flex gap-3 mb-xl justify-center">
              {otp.map((digit, i) => (
                <input
                  key={i}
                  maxLength={1}
                  value={digit}
                  onChange={(e) => {
                    const next = [...otp];
                    next[i] = e.target.value.replace(/\D/g, "");
                    setOtp(next);
                  }}
                  className="w-14 h-14 text-center text-headline-md border border-outline-variant focus:border-2 focus:border-primary rounded-xl"
                />
              ))}
            </div>

            <Button fullWidth size="lg" disabled={loading} onClick={verify}>
              {loading ? "Verifying..." : "Verify & Continue"}
            </Button>

            <p className="text-center text-label-sm text-on-surface-variant mt-lg">
              Didn't get a code? <span className="text-primary font-semibold cursor-pointer">Resend</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
