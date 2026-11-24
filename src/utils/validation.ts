// Validation Schemas & Helpers using Zod
import { z } from 'zod';

export const emailSchema = z
  .string()
  .min(1, 'Email is required')
  .email('Please enter a valid email address');

export const passwordSchema = z
  .string()
  .min(6, 'Password must be at least 6 characters');

export const displayNameSchema = z
  .string()
  .min(2, 'Name must be at least 2 characters')
  .max(30, 'Name must be under 30 characters')
  .trim();

export const nicknameSchema = z
  .string()
  .max(20, 'Nickname must be under 20 characters')
  .trim()
  .optional();

export const inviteCodeSchema = z
  .string()
  .min(6, 'Code must be at least 6 characters')
  .max(12, 'Code is invalid')
  .trim();
