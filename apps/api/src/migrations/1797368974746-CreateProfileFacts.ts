import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateProfileFacts1797368974746 implements MigrationInterface {
    name = 'CreateProfileFacts1797368974746'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`CREATE TABLE "profile_facts" ("id" uuid NOT NULL DEFAULT gen_random_uuid(), "kind" character varying NOT NULL, "title" character varying NOT NULL, "details" text, "confirmed" boolean NOT NULL DEFAULT false, "createdAt" TIMESTAMP NOT NULL DEFAULT now(), "updatedAt" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_3a284d11e97b352456e32b22d16" PRIMARY KEY ("id"))`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE "profile_facts"`);
    }

}
