/*
  Warnings:

  - You are about to drop the column `productQuantite` on the `order` table. All the data in the column will be lost.
  - Added the required column `productQuantite` to the `productOnOrder` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "order" DROP COLUMN "productQuantite";

-- AlterTable
ALTER TABLE "productOnOrder" ADD COLUMN     "productQuantite" INTEGER NOT NULL;
