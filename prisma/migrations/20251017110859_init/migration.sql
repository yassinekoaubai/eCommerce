-- AlterTable
ALTER TABLE "order" ADD COLUMN     "orderId" INTEGER;

-- CreateTable
CREATE TABLE "productOnOrder" (
    "id" SERIAL NOT NULL,
    "idProduct" INTEGER NOT NULL,
    "idOrder" INTEGER NOT NULL,
    "productQuantite" INTEGER NOT NULL,

    CONSTRAINT "productOnOrder_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "productOnOrder" ADD CONSTRAINT "productOnOrder_idProduct_fkey" FOREIGN KEY ("idProduct") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "productOnOrder" ADD CONSTRAINT "productOnOrder_idOrder_fkey" FOREIGN KEY ("idOrder") REFERENCES "order"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
