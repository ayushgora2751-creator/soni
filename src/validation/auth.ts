// Form Schemas for Authentication and Onboarding
import { z } from 'zod';
import { emailSchema, passwordSchema, displayNameSchema, nicknameSchema, inviteCodeSchema } from '../utils/validation';

export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export const signUpSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  confirmPassword: z.string(),
  displayName: displayNameSchema,
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const profileSetupSchema = z.object({
  displayName: displayNameSchema,
  nickname: nicknameSchema,
  birthday: z.string().optional(),
  anniversary: z.string().optional(),
});

export const joinCoupleSchema = z.object({
  code: inviteCodeSchema,
});

export type LoginFormData = z.infer<typeof loginSchema>;
export type SignUpFormData = z.infer<typeof signUpSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
export type ProfileSetupFormData = z.infer<typeof profileSetupSchema>;
export type JoinCoupleFormData = z.infer<typeof joinCoupleSchema>;
