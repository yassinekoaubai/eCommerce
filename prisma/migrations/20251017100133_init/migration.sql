/*
  Warnings:

  - You are about to drop the column `dateCommande` on the `order` table. All the data in the column will be lost.
  - Added the required column `order_time` to the `order` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "order" DROP COLUMN "dateCommande",
ADD COLUMN     "order_time" TIME(0) NOT NULL;
