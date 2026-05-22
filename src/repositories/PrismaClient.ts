import { PrismaClient } from "@prisma/client";

class DbConnectionManager {
  private static instance: PrismaClient;

  static getInstance(): PrismaClient {
    if (!DbConnectionManager.instance) {
      DbConnectionManager.instance = new PrismaClient();
    }
    return DbConnectionManager.instance;
  }
}

export const prisma = DbConnectionManager.getInstance();
