import { expect, test } from "@playwright/test";

function uniqueEmail() {
  return `operator-${Date.now()}-${Math.random().toString(16).slice(2)}@example.com`;
}

test("registration, streaming chat, history reload, and logout", async ({ page }) => {
  const email = uniqueEmail();

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Register" })).toBeVisible();

  await page.locator("[data-register-form] input[name='display_name']").fill("E2E Operator");
  await page.locator("[data-register-form] input[name='email']").fill(email);
  await page.locator("[data-register-form] input[name='password']").fill("Str0ng!e2e-pass");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page.getByText(email)).toBeVisible();
  await expect(page.getByRole("button", { name: "Send" })).toBeVisible();

  await page.locator("[data-composer-input]").fill("Turn this chat into a runtime work matter.");
  await page.getByRole("button", { name: "Send" }).click();

  await expect(page.getByText("runtime work matter")).toBeVisible();
  await expect(page.getByText("I would treat this as a managed conversation")).toBeVisible();

  await page.reload();
  await expect(page.getByText(email)).toBeVisible();
  await expect(page.getByText("runtime work matter")).toBeVisible();

  await page.getByRole("button", { name: "Log out" }).click();
  await expect(page.getByRole("heading", { name: "Log in" })).toBeVisible();
  await expect(page.getByText("runtime work matter")).toBeHidden();
});

test("negative auth paths show errors and do not open chat", async ({ page }) => {
  await page.goto("/");

  await page.locator("[data-register-form] input[name='display_name']").fill("X");
  await page.locator("[data-register-form] input[name='email']").fill("bad-email");
  await page.locator("[data-register-form] input[name='password']").fill("weak");
  await page.getByRole("button", { name: "Create account" }).click();

  await expect(page.locator("[data-auth-error]")).toContainText("password");
  await expect(page.getByRole("button", { name: "Send" })).toBeHidden();

  await page.locator("[data-login-form] input[name='email']").fill("missing@example.com");
  await page.locator("[data-login-form] input[name='password']").fill("Wrong!password1");
  await page.getByRole("button", { name: "Log in" }).click();

  await expect(page.locator("[data-auth-error]")).toContainText("incorrect");
  await expect(page.getByRole("button", { name: "Send" })).toBeHidden();
});
