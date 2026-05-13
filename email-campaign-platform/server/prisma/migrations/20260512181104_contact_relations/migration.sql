-- CreateTable
CREATE TABLE "ContactListMember" (
    "id" SERIAL NOT NULL,
    "contactId" INTEGER NOT NULL,
    "listId" INTEGER NOT NULL,
    "subscribedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "ContactListMember_pkey" PRIMARY KEY ("id")
);
