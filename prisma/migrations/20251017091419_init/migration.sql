/*
  Warnings:

  - You are about to drop the `produitOnOrder` table. If the table is not empty, all the data it contains will be lost.

*/
-- DropForeignKey
ALTER TABLE "public"."produitOnOrder" DROP CONSTRAINT "produitOnOrder_listProduit_fkey";

-- DropForeignKey
ALTER TABLE "public"."produitOnOrder" DROP CONSTRAINT "produitOnOrder_orderId_fkey";

-- DropTable
DROP TABLE "public"."produitOnOrder";
