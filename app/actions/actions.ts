"use server";

import { cookies } from "next/headers";
import * as z from "zod";
import crypto from "crypto";
import { resolve } from "path";
const SignInschema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z
    .string()
    .trim()
    .min(6, { message: "Password must be 6 character long." }),
});

const PASSWORD_HASH = process.env.PASSWORD!;
const EMAIL_ID = process.env.EMAIL!;
export async function signUpUser(previousState: any, formData: FormData) {
  if (!PASSWORD_HASH || !EMAIL_ID) {
    return { status: 404, message: "env. variables not found" };
  }
  const email = formData.get("email");
  const password = formData.get("password");
  const parseInputs = SignInschema.safeParse({ email, password });

  if (!parseInputs.success) {
    const error = z.treeifyError(parseInputs.error).properties;
    return { status: 400, error };
  }

  await new Promise((resolve) => setTimeout(resolve, 5000));
  const hash = crypto
    .createHash("sha256")
    .update(password as string)
    .digest("hex");
    console.log("Hash", hash === PASSWORD_HASH);
  if (hash !== PASSWORD_HASH || email !== EMAIL_ID) {
    return { status: 404, message: "Invalid email or password" };
  }
  const cookieStore = await cookies();

  cookieStore.set("loggedIn", "true");

  return { status: 200, message: "User signed up successfully" };
}
