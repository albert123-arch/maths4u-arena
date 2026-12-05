-- Additive only. Existing questions, source content and task versions are unchanged.
CREATE TABLE `ExamArchiveSupportRevision` (
  `id` VARCHAR(191) NOT NULL,
  `questionId` VARCHAR(191) NOT NULL,
  `revision` INTEGER NOT NULL,
  `sourceHash` CHAR(64) NOT NULL,
  `contentHash` CHAR(64) NOT NULL,
  `statementHtml` LONGTEXT NULL,
  `answerHtml` LONGTEXT NULL,
  `hintHtml` LONGTEXT NULL,
  `solutionHtml` LONGTEXT NULL,
  `markSchemeHtml` LONGTEXT NULL,
  `parts` JSON NOT NULL,
  `review` JSON NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE INDEX `ExamArchiveSupportRevision_questionId_revision_key` (`questionId`, `revision`),
  INDEX `ExamArchiveSupportRevision_questionId_sourceHash_idx` (`questionId`, `sourceHash`),
  PRIMARY KEY (`id`),
  CONSTRAINT `ExamArchiveSupportRevision_questionId_fkey` FOREIGN KEY (`questionId`)
    REFERENCES `ExamArchiveQuestion` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
