import type { AnalysisProvider, CoverLetterClaim } from '@gapwise/shared';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Analysis } from '../analyses/analysis.entity.js';
import { Vacancy } from '../vacancies/vacancy.entity.js';

/** A drafted cover letter, built from one analysis and the confirmed profile only. */
@Entity('cover_letters')
export class CoverLetter {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  vacancyId!: string;

  @ManyToOne(() => Vacancy, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vacancyId' })
  vacancy!: Vacancy;

  /** The analysis the letter was drafted from; null once that analysis is deleted. */
  @Column({ type: 'uuid', nullable: true })
  analysisId!: string | null;

  @ManyToOne(() => Analysis, { onDelete: 'SET NULL', nullable: true })
  @JoinColumn({ name: 'analysisId' })
  analysis!: Analysis | null;

  @Column({ type: 'varchar' })
  provider!: Exclude<AnalysisProvider, 'rules'>;

  @Column({ type: 'text' })
  text!: string;

  @Column({ type: 'jsonb' })
  claims!: CoverLetterClaim[];

  @Column({ type: 'jsonb' })
  gaps!: string[];

  @CreateDateColumn()
  createdAt!: Date;
}
