/*
  Warnings:

  - You are about to drop the column `listProduit` on the `order` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."order" DROP CONSTRAINT "order_listProduit_fkey";

-- AlterTable
ALTER TABLE "order" DROP COLUMN "listProduit";

-- CreateTable
CREATE TABLE "produitOnOrder" (
    "id" SERIAL NOT NULL,
    "listProduit" INTEGER NOT NULL,
    "orderId" INTEGER NOT NULL,

    CONSTRAINT "produitOnOrder_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "produitOnOrder" ADD CONSTRAINT "produitOnOrder_listProduit_fkey" FOREIGN KEY ("listProduit") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "produitOnOrder" ADD CONSTRAINT "produitOnOrder_orderId_fkey" FOREIGN KEY ("orderId") REFERENCES "order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
