import { CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm';

/** One request sent to the LLM provider. Only used to count calls against the quota. */
@Entity('llm_calls')
export class LlmCall {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Index()
  @CreateDateColumn()
  createdAt!: Date;
}
