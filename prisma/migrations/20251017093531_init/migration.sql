/*
  Warnings:

  - Changed the type of `dateCommande` on the `order` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- AlterTable
ALTER TABLE "order" DROP COLUMN "dateCommande",
ADD COLUMN     "dateCommande" TIME(0) NOT NULL;
