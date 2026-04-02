import "dotenv/config";

const requireEnv = (value: string | undefined, name: string): string => {
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }

  return value;
};

export const config = {
  port: Number(process.env.PORT ?? 3001),
  jwtSecret: requireEnv(process.env.JWT_SECRET, "JWT_SECRET"),
  databaseUrl: requireEnv(process.env.DATABASE_URL, "DATABASE_URL")
};
