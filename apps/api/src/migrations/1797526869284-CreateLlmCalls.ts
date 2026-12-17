import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateLlmCalls1797526869284 implements MigrationInterface {
    name = 'CreateLlmCalls1797526869284'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "llm_calls" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "createdAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_927dd9d5a428274e38a05706af8" PRIMARY KEY ("id"))`);
        await queryRunner.query(`CREATE INDEX "IDX_0e23ae4576ed4fe9548f90474d" ON "llm_calls"  ("createdAt") `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP INDEX "public"."IDX_0e23ae4576ed4fe9548f90474d"`);
        await queryRunner.query(`DROP TABLE "llm_calls"`);
    }

}
