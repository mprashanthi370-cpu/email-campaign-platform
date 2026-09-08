/*
  Warnings:

  - A unique constraint covering the columns `[campaignId,contactId]` on the table `CampaignSend` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[contactId,listId]` on the table `ContactListMember` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "CampaignSend_campaignId_contactId_key" ON "CampaignSend"("campaignId", "contactId");

-- CreateIndex
CREATE UNIQUE INDEX "ContactListMember_contactId_listId_key" ON "ContactListMember"("contactId", "listId");
