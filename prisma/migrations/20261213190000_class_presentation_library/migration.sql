-- Deliberately empty on install. No role or login pattern grants access.
CREATE TABLE `ClassPresentationLibrary` (
    `id` VARCHAR(40) NOT NULL,
    `ownerId` VARCHAR(191) NOT NULL,
    `roomId` VARCHAR(191) NULL,
    `roomEnabled` BOOLEAN NOT NULL DEFAULT false,
    `roomExpiresAt` DATETIME(3) NULL,
    `pinnedId` VARCHAR(48) NULL,
    `calendar` JSON NOT NULL,
    `revision` INTEGER NOT NULL DEFAULT 1,
    `updatedAt` DATETIME(3) NOT NULL,
    INDEX `ClassPresentationLibrary_ownerId_idx`(`ownerId`),
    INDEX `ClassPresentationLibrary_roomId_idx`(`roomId`),
    PRIMARY KEY (`id`),
    CONSTRAINT `ClassPresentationLibrary_ownerId_fkey` FOREIGN KEY (`ownerId`) REFERENCES `User`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT `ClassPresentationLibrary_roomId_fkey` FOREIGN KEY (`roomId`) REFERENCES `User`(`id`) ON DELETE SET NULL ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
