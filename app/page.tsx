"use client";
import { FormEvent, useActionState, useEffect, useState } from "react";
import { AnimatePresence, motion, useAnimate } from "motion/react";
import { IconEyeClosed, IconEye, IconLoader2 } from "@tabler/icons-react";
import { signUpUser } from "./actions/actions";
import { redirect } from "next/navigation";
import { Errors } from "./types/types";
export default function Home() {
  const intialState: null | {
    status: 200 | 400 | 404;
    message?: string;
    error?: Errors | undefined;
  } = null;

  const [state, formAction, pending] = useActionState(signUpUser, intialState);

  useEffect(() => {
    if (state?.status === 200) {
      redirect("/welcome");
    }
  }, [state]);

  const [showPassword, setShowPassoword] = useState(false);
  return (
    <main className="relative min-h-screen flex items-center justify-center">
      <motion.form
        transition={{ type: "spring", stiffness: 500, damping: 30 }}
        initial={{ opacity: 0, scale: 0.8, y: -10, filter: "blur(10px)" }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 10,
          filter: "none",
          transition: { duration: 0.3 },
        }}
        exit={{ opacity: 0, scale: 0.8, y: -10, filter: "blur(10px)" }}
        action={formAction}
        className="bg-gray-950/60 rounded-lg  shadow-[0px_2px_3px_-1px_rgba(245,245,245,0.5),0px_1px_0px_0px_rgba(245,245,245,0.5),0px_0px_0px_1px_rgba(245,245,245,0.5)] p-4 w-md"
      >
        <h1 className="text-xl font-open font-semibold">Sign in</h1>
        <div className="space-y-2 mb-4">
          <div className="my-2 flex flex-col space-y-2">
            <label htmlFor="email" className="text-sm font-open font-semibold">
              Email
            </label>
            <div className="relative m-0 w-full group">
              <motion.input
                whileHover={{
                  scale: 1.01,
                }}
                type="email"
                id="email"
                name="email"
                required
                className="h-10 m-0 bg-white w-full text-black font-open text-sm px-2 rounded-md border-none outline-none focus:ring-3 focus:ring-blue-500"
              />
              <div className="absolute h-1 -bottom-0.5 w-full group-hover:shadow-3xl group-hover:bg-linear-to-r group-hover:from-transparent group-hover:via-blue-400 group-hover:to-transparent"></div>
            </div>
            <AnimatePresence>
              {state?.error?.email && (
                <motion.span
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="w-full text-red-400 text-xs leading-relaxed px-1"
                >
                  {state?.error?.email?.errors[0]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="my-2 flex flex-col space-y-2">
            <label
              htmlFor="password"
              className="text-sm font-open font-semibold"
            >
              Password
            </label>
            <div className="relative m-0 w-full group">
              <motion.input
                whileHover={{
                  scale: 1.01,
                }}
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                required
                className="h-10 relative w-full bg-white text-black font-open text-sm px-2 rounded-md border-none outline-none focus:ring-3 focus:ring-blue-500"
              />
              <AnimatePresence>
                {!showPassword && (
                  <motion.button
                    onClick={() => {
                      setShowPassoword(!showPassword);
                    }}
                    type="button"
                  >
                    <IconEyeClosed
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 cursor-pointer"
                      color="black"
                    />
                  </motion.button>
                )}
                {showPassword && (
                  <motion.button
                    onClick={() => {
                      setShowPassoword(!showPassword);
                    }}
                    type="button"
                  >
                    <IconEye
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 h-4 w-4 cursor-pointer"
                      color="black"
                    />
                  </motion.button>
                )}
              </AnimatePresence>
              <div className="absolute h-1 -bottom-0.5 w-full group-hover:shadow-3xl group-hover:bg-linear-to-r group-hover:from-transparent group-hover:via-blue-400 group-hover:to-transparent"></div>
            </div>
            <AnimatePresence>
              {state?.error?.password && (
                <motion.span
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                  className="w-full text-red-400 text-xs leading-relaxed px-1"
                >
                  {state?.error?.password?.errors[0]}
                </motion.span>
              )}
            </AnimatePresence>
            <div className="flex mt-6 justify-center m-0 align-middle">
              <motion.button
                whileHover={{
                  scale: 1.03,
                }}
                disabled={pending}
                type="submit"
                className="group relative mt-4 mb-2 bg-linear-60 from-gray-100 to-white text-black h-10 font-open rounded-md text-center font-medium text-md cursor-pointer flex-1 items-center"
              >
                <AnimatePresence>
                  {pending ? (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, rotate: 360 }}
                      transition={{
                        ease: "easeInOut",
                        duration: 0.3,
                        repeat: Infinity,
                      }}
                      exit={{ opacity: 0 }}
                      className="items-center justify-center flex"
                    >
                      <IconLoader2 />
                    </motion.span>
                  ) : (
                    <motion.span>Sign in</motion.span>
                  )}
                </AnimatePresence>
                <div className="absolute h-1 -bottom-0.5 w-full group-hover:shadow-3xl group-hover:bg-linear-to-r group-hover:from-transparent group-hover:via-blue-400 group-hover:to-transparent"></div>
              </motion.button>
            </div>
            {state?.status === 404 && (
              <motion.span
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="w-full text-red-400 text-xs text-center leading-relaxed px-1"
              >
                {state?.message}
              </motion.span>
            )}
          </div>
        </div>
      </motion.form>
    </main>
  );
}
