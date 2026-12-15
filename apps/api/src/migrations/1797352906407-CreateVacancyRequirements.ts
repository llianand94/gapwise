import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateVacancyRequirements1797352906407 implements MigrationInterface {
    name = 'CreateVacancyRequirements1797352906407'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "vacancy_requirements" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "vacancyId" uuid NOT NULL, "name" character varying NOT NULL, "slug" character varying NOT NULL, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "UQ_e3298ce8f8865acee56ac17ac58" UNIQUE ("vacancyId", "slug"), CONSTRAINT "PK_ceccf63a90bb833250894d2261c" PRIMARY KEY ("id"))`);
        await queryRunner.query(`ALTER TABLE "vacancy_requirements" ADD CONSTRAINT "FK_6c760ff39b809d7c7b978e14011" FOREIGN KEY ("vacancyId") REFERENCES "vacancies"("id") ON DELETE CASCADE ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "vacancy_requirements" DROP CONSTRAINT "FK_6c760ff39b809d7c7b978e14011"`);
        await queryRunner.query(`DROP TABLE "vacancy_requirements"`);
    }

}
