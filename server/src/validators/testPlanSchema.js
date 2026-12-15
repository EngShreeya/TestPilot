
import { z } from "zod";

// 1. Allowed browser actions
const testStepSchema = z.discriminatedUnion("action", [
  z.object({
    action: z.literal("navigate"),
    target: z.string().min(1),
  }).strict(),

  z.object({
    action: z.literal("click"),
    target: z.string().min(1),
  }).strict(),

  z.object({
    action: z.literal("fill"),
    target: z.string().min(1),
    value: z.string().min(1),
  }).strict(),

  z.object({
    action: z.literal("select"),
    target: z.string().min(1),
    value: z.string().min(1),
  }).strict(),

  z.object({
    action: z.literal("assertVisible"),
    target: z.string().min(1),
  }).strict(),

  z.object({
    action: z.literal("assertText"),
    target: z.string().min(1),
    expectedText: z.string().min(1),
  }).strict(),

  z.object({
    action: z.literal("screenshot"),
    target: z.string().min(1),
  }).strict(),
]);

// 2. Individual test case
const testCaseSchema = z.object({
  title: z.string().min(1),
  steps: z.array(testStepSchema).min(1).max(20),
}).strict();

// 3. Complete AI-generated test plan
export const testPlanSchema = z.object({
  testPlan: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    testCases: z.array(testCaseSchema).min(1).max(10),
  }).strict(),
}).strict();
