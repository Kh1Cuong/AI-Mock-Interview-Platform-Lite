import "dotenv/config";

const requiredEnvVars = ["PORT", "MONGODB_URI", "SALTROUNDS", "CLIENT_URL"];

for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    console.error(`Loi khoi dong: Thieu bien moi truong ${envVar}`);
    process.exit(1);
  }
}

export const envs = {
  port: Number(process.env.PORT) || 3000,
  mongoDBUri: String(process.env.MONGODB_URI),
  saltrounds: Number(process.env.SALTROUNDS) || 10,
  clientUrl: String(process.env.CLIENT_URL),
};
