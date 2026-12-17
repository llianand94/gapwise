import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateCoverLetters1797496402754 implements MigrationInterface {
    name = 'CreateCoverLetters1797496402754'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "cover_letters" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "vacancyId" uuid NOT NULL, "analysisId" uuid, "provider" character varying NOT NULL, "text" text NOT NULL, "claims" jsonb NOT NULL, "gaps" jsonb NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_0f231af2e38adfe3a1dc814237d" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "cover_letters" ADD CONSTRAINT "FK_02c89be0fccd194b45b18f94c51" FOREIGN KEY ("vacancyId") REFERENCES "vacancies"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
        await queryRunner.query(`ALTER TABLE "cover_letters" ADD CONSTRAINT "FK_8d2725d5fb478b3bb4fcadce2fc" FOREIGN KEY ("analysisId") REFERENCES "analyses"("id") ON DELETE SET NULL ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "cover_letters" DROP CONSTRAINT "FK_8d2725d5fb478b3bb4fcadce2fc"`);
        await queryRunner.query(`ALTER TABLE "cover_letters" DROP CONSTRAINT "FK_02c89be0fccd194b45b18f94c51"`);
        await queryRunner.query(`DROP TABLE "cover_letters"`);
    }

}
