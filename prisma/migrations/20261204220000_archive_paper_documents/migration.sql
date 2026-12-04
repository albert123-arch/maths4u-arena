ALTER TABLE `ExamArchiveInternalContent`
  ADD COLUMN `statementExcerpt` JSON NULL,
  ADD COLUMN `markSchemeExcerpt` JSON NULL;

CREATE TABLE `ExamArchivePaperDocument` (
  `paperId` VARCHAR(191) NOT NULL,
  `kind` VARCHAR(16) NOT NULL,
  `name` VARCHAR(100) NOT NULL,
  `sha256` CHAR(64) NOT NULL,
  `size` INTEGER NOT NULL,
  `bytes` LONGBLOB NOT NULL,
  PRIMARY KEY (`paperId`, `kind`),
  CONSTRAINT `ExamArchivePaperDocument_paperId_fkey` FOREIGN KEY (`paperId`)
    REFERENCES `ExamArchivePaper` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
