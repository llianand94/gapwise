import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateAnalyses1797411884513 implements MigrationInterface {
    name = 'CreateAnalyses1797411884513'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "analyses" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "vacancyId" uuid NOT NULL, "provider" character varying NOT NULL, "verdict" character varying NOT NULL, "summary" text NOT NULL, "requirements" jsonb NOT NULL, "gaps" jsonb NOT NULL, "highlights" jsonb NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_91421900ca225ed9865d016a940" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "analyses" ADD CONSTRAINT "FK_bc867beb1b0f920b3b1105e3fd6" FOREIGN KEY ("vacancyId") REFERENCES "vacancies"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "analyses" DROP CONSTRAINT "FK_bc867beb1b0f920b3b1105e3fd6"`);
        await queryRunner.query(`DROP TABLE "analyses"`);
    }

}
