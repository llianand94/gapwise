import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateVacancies1797253386805 implements MigrationInterface {
    name = 'CreateVacancies1797253386805'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "vacancies" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "title" character varying NOT NULL, "company" character varying NOT NULL, "description" text NOT NULL, "url" character varying, "status" character varying NOT NULL DEFAULT 'saved', "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_3b45154a366568190cc15be2906" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "vacancies"`);
    }

}
