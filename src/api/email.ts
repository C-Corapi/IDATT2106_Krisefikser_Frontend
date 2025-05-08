import type { ResetPasswordDto } from "@/types/dto/ResetPasswordDto";
import { apiClient } from "./client/apiClient";
import { authClient } from "./client/authClient";


export async function requestResetPasswordLink(email: string): Promise<void> {
  try {
    await authClient.post(`/reset-password-link/${email}`);
  } catch (error) {
    console.error('Error sending password reset email:', error);
    throw new Error('Error sending password reset email');
  }
}

export async function resetPassword(resetPasswordRequest: ResetPasswordDto): Promise<void> {
  try {
    await authClient.patch('/user/reset-password', resetPasswordRequest );
  } catch (error) {
    console.error('Error resetting password:', error);
    throw error;
  }
}

export async function sendEmailVerification(email: string): Promise<void> {
  try {
    await authClient.post(`/send-verification/${email}`);
  } catch (error) {
    throw new Error('Error sending user verification email: ' + error);
  }
}
