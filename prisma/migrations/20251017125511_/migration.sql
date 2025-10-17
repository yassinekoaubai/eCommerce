/*
  Warnings:

  - You are about to drop the column `listProduct` on the `product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "order" ADD COLUMN     "listProduct" TEXT[];

-- AlterTable
ALTER TABLE "product" DROP COLUMN "listProduct";
