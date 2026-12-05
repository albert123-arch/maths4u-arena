-- Additive topic views. Canonical questions, source content, works and progress stay unchanged.
CREATE TABLE `ExamArchiveTopicViewRevision` (
  `id` VARCHAR(191) NOT NULL,
  `questionId` VARCHAR(191) NOT NULL,
  `topicId` VARCHAR(191) NOT NULL,
  `revision` INTEGER NOT NULL,
  `supportRevisionId` VARCHAR(191) NOT NULL,
  `sourceHash` CHAR(64) NOT NULL,
  `supportHash` CHAR(64) NOT NULL,
  `contentHash` CHAR(64) NOT NULL,
  `sectionKey` VARCHAR(40) NOT NULL,
  `marks` INTEGER NOT NULL,
  `statementHtml` LONGTEXT NOT NULL,
  `answerHtml` LONGTEXT NOT NULL,
  `hintHtml` LONGTEXT NULL,
  `solutionHtml` LONGTEXT NOT NULL,
  `markSchemeHtml` LONGTEXT NOT NULL,
  `parts` JSON NOT NULL,
  `review` JSON NOT NULL,
  `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  UNIQUE INDEX `ExamArchiveTopicViewRevision_questionId_topicId_revision_key` (`questionId`, `topicId`, `revision`),
  INDEX `ExamArchiveTopicViewRevision_topicId_questionId_idx` (`topicId`, `questionId`),
  INDEX `ExamArchiveTopicViewRevision_supportRevisionId_idx` (`supportRevisionId`),
  PRIMARY KEY (`id`),
  CONSTRAINT `ExamArchiveTopicViewRevision_questionId_fkey` FOREIGN KEY (`questionId`)
    REFERENCES `ExamArchiveQuestion` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `ExamArchiveTopicViewRevision_topicId_fkey` FOREIGN KEY (`topicId`)
    REFERENCES `ExamArchiveTopic` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `ExamArchiveTopicViewRevision_supportRevisionId_fkey` FOREIGN KEY (`supportRevisionId`)
    REFERENCES `ExamArchiveSupportRevision` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
