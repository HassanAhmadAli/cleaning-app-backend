import argon2 from "argon2";
export const hash = async (password: string) => await argon2.hash(password);
export const verify = async (password1: string, password2: string) =>
  await argon2.verify(password2, password1);
export { argon2 };
