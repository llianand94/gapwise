import { MigrationInterface, QueryRunner } from "typeorm";

export class AddJobApplications1797266411135 implements MigrationInterface {
    name = 'AddJobApplications1797266411135'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "job_applications" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "vacancyId" uuid NOT NULL, "status" character varying NOT NULL DEFAULT 'applied', "appliedAt" TIMESTAMP NOT NULL DEFAULT now(), "notes" text, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_c56a5e86707d0f0df18fa111280" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "job_applications" ADD CONSTRAINT "FK_ac1596de2268326063f842a74a7" FOREIGN KEY ("vacancyId") REFERENCES "vacancies"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        // data: vacancies that were already past "saved" become job applications
        await queryRunner.query(`INSERT INTO "job_applications" ("vacancyId", "status", "appliedAt") SELECT "id", "status", "updatedAt" FROM "vacancies" WHERE "status" <> 'saved'`);
        await queryRunner.query(`ALTER TABLE "vacancies" DROP COLUMN "status"`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vacancies" ADD "status" character varying NOT NULL DEFAULT 'saved'`);
        // restore the status from the latest application (withdrawn has no old equivalent)
        await queryRunner.query(`UPDATE "vacancies" v SET "status" = a."status" FROM (SELECT DISTINCT ON ("vacancyId") "vacancyId", "status" FROM "job_applications" WHERE "status" <> 'withdrawn' ORDER BY "vacancyId", "appliedAt" DESC) a WHERE a."vacancyId" = v."id"`);
        await queryRunner.query(`ALTER TABLE "job_applications" DROP CONSTRAINT "FK_ac1596de2268326063f842a74a7"`);
        await queryRunner.query(`DROP TABLE "job_applications"`);
    }

}
