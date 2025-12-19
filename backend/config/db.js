import "dotenv/config";
import { PrismaClient } from "../generated/prisma/client.ts";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

const prisma = new PrismaClient({ adapter });
// const prisma = new PrismaClient({ adapter });
const connectDB = async () => {
	try {
		await prisma.$connect();
		console.log("DB connected via prisma");
	} catch (error) {
		console.error(`DB connection error ${error.message}`);
		process.exit();
	}
};

const disConnectDB = async () => {
	await prisma.$disconnect();
};

export { prisma, connectDB, disConnectDB };
