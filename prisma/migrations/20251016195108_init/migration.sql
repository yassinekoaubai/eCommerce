-- CreateTable
CREATE TABLE "order" (
    "id" SERIAL NOT NULL,
    "idUtilisateur" INTEGER NOT NULL,
    "listProduit" INTEGER NOT NULL,
    "dateCommande" TIMESTAMP(3) NOT NULL,
    "status" TEXT NOT NULL,
    "prixTotal" DOUBLE PRECISION NOT NULL,

    CONSTRAINT "order_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "order" ADD CONSTRAINT "order_idUtilisateur_fkey" FOREIGN KEY ("idUtilisateur") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "order" ADD CONSTRAINT "order_listProduit_fkey" FOREIGN KEY ("listProduit") REFERENCES "product"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
