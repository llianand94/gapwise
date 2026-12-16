import type { AnalysisProvider, AnalysisRequirementResult, AnalysisVerdict } from '@gapwise/shared';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Vacancy } from '../vacancies/vacancy.entity.js';

/** One run of the fit analysis; kept so the history shows how the profile's coverage changed. */
@Entity('analyses')
export class Analysis {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  vacancyId!: string;

  @ManyToOne(() => Vacancy, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vacancyId' })
  vacancy!: Vacancy;

  @Column({ type: 'varchar' })
  provider!: AnalysisProvider;

  @Column({ type: 'varchar' })
  verdict!: AnalysisVerdict;

  @Column({ type: 'text' })
  summary!: string;

  @Column({ type: 'jsonb' })
  requirements!: AnalysisRequirementResult[];

  @Column({ type: 'jsonb' })
  gaps!: string[];

  @Column({ type: 'jsonb' })
  highlights!: string[];

  @CreateDateColumn()
  createdAt!: Date;
}
