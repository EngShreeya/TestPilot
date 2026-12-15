
import { testPlanSchema } from "./testPlanSchema.js";

// 1. Valid test plan
const validData = {
  testPlan: {
    title: "Login Functionality Test",
    description: "Verify that the user can login successfully",
    testCases: [
      {
        title: "Valid Login Test",
        steps: [
          {
            action: "click",
            target: "login-button",
          },
          {
            action: "fill",
            target: "email-field",
            value: "test@example.com",
          },
        ],
      },
    ],
  },
};

// 2. Invalid action
const invalidAction = {
  ...validData,
  testPlan: {
    ...validData.testPlan,
    testCases: [
      {
        ...validData.testPlan.testCases[0],
        steps: [
          {
            action: "hackWebsite",
            target: "login-button",
          },
        ],
      },
    ],
  },
};

// 3. Missing target
const missingTarget = {
  ...validData,
  testPlan: {
    ...validData.testPlan,
    testCases: [
      {
        ...validData.testPlan.testCases[0],
        steps: [{ action: "click" }],
      },
    ],
  },
};

// 4. Empty target
const emptyTarget = {
  ...validData,
  testPlan: {
    ...validData.testPlan,
    testCases: [
      {
        ...validData.testPlan.testCases[0],
        steps: [{ action: "click", target: "" }],
      },
    ],
  },
};

// 5. Unexpected property
const unexpectedProperty = {
  ...validData,
  testPlan: {
    ...validData.testPlan,
    testCases: [
      {
        ...validData.testPlan.testCases[0],
        steps: [
          {
            action: "click",
            target: "login-button",
            executeCode: "some code",
          },
        ],
      },
    ],
  },
};

// 6. Missing value in fill action
const missingFillValue = {
  ...validData,
  testPlan: {
    ...validData.testPlan,
    testCases: [
      {
        ...validData.testPlan.testCases[0],
        steps: [
          {
            action: "fill",
            target: "email-field",
          },
        ],
      },
    ],
  },
};

// Run validations
const testResults = [
  ["Valid data", testPlanSchema.safeParse(validData)],
  ["Invalid action", testPlanSchema.safeParse(invalidAction)],
  ["Missing target", testPlanSchema.safeParse(missingTarget)],
  ["Empty target", testPlanSchema.safeParse(emptyTarget)],
  ["Unexpected property", testPlanSchema.safeParse(unexpectedProperty)],
  ["Missing fill value", testPlanSchema.safeParse(missingFillValue)],
];

// Display results
for (const [name, result] of testResults) {
  console.log(`\n${name}: ${result.success ? "VALID" : "INVALID"}`);

  if (!result.success) {
    console.log(result.error.issues);
  }
}
