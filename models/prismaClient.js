const { PrismaClient } = require("@prisma/client");

// Force evaluation of the connection string in Prisma 7
const prisma =
  global.prisma ||
  new PrismaClient({
    accelerateUrl: process.env.DATABASE_URL,
  });

if (process.env.NODE_ENV !== "production") global.prisma = prisma;

module.exports = prisma;
