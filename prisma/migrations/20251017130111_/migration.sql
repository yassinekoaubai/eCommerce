/*
  Warnings:

  - You are about to drop the column `productQuantite` on the `productOnOrder` table. All the data in the column will be lost.
  - Added the required column `productQuantite` to the `order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "order" ADD COLUMN     "productQuantite" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "productOnOrder" DROP COLUMN "productQuantite";
