-- AlterTable
ALTER TABLE `Product_logs` MODIFY `type` ENUM('IN', 'OUT', 'CREATE', 'DELETE') NOT NULL;
