import { delay } from "./apiUtils";
import { demoUser } from "../data/mockData";
import type { User } from "../types";

export const authService = {
  login: (_emailOrPhone: string, _password: string): Promise<User> =>
    delay(demoUser, 700),

  requestOtp: (_phone: string): Promise<{ sent: boolean }> =>
    delay({ sent: true }, 500),

  verifyOtp: (_phone: string, _otp: string): Promise<User> =>
    delay(demoUser, 500),

  socialLogin: (_provider: "google" | "apple"): Promise<User> =>
    delay(demoUser, 700),

  logout: (): Promise<{ success: boolean }> => delay({ success: true }, 200),
};
