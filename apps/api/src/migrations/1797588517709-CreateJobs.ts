import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateJobs1797588517709 implements MigrationInterface {
    name = 'CreateJobs1797588517709'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "jobs" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "kind" character varying NOT NULL, "vacancyId" uuid NOT NULL, "status" character varying NOT NULL DEFAULT 'queued', "result" jsonb, "error" text, "errorCode" character varying, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "startedAt" TIMESTAMP, "finishedAt" TIMESTAMP, CONSTRAINT "PK_cf0a6c42b72fcc7f7c237def345" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_a0c30e3eb9649fe7fbcd336a63" ON "jobs"  ("status") `);
        await queryRunner.query(`CREATE INDEX "IDX_656cf816796738c59563a79787" ON "jobs"  ("createdAt") `);
        await queryRunner.query(`ALTER TABLE "jobs" ADD CONSTRAINT "FK_b2230119fe0a6f72f78766157b1" FOREIGN KEY ("vacancyId") REFERENCES "vacancies"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "jobs" DROP CONSTRAINT "FK_b2230119fe0a6f72f78766157b1"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_656cf816796738c59563a79787"`);
        await queryRunner.query(`DROP INDEX "public"."IDX_a0c30e3eb9649fe7fbcd336a63"`);
        await queryRunner.query(`DROP TABLE "jobs"`);
    }

}
