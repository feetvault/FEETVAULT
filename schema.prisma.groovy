generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(uuid())
  username  String   @unique
  role      String   @default("fan") // fan, creator, god
  coins     Decimal  @default(0)
  vaultKey  Boolean  @default(false)
}

model CreatorProduct {
  id         String   @id @default(uuid())
  creatorId  String
  type       String
  priceCoins Decimal  @db.Decimal(12,2)
  isActive   Boolean  @default(true)
}