import { APPLICATION_STATUSES, type ApplicationStatus } from '@gapwise/shared';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Vacancy } from '../vacancies/vacancy.entity.js';

@Entity('job_applications')
export class JobApplication {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  vacancyId!: string;

  @ManyToOne(() => Vacancy, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'vacancyId' })
  vacancy!: Vacancy;

  @Column({ type: 'varchar', default: APPLICATION_STATUSES[0] })
  status!: ApplicationStatus;

  @Column({ type: 'timestamp', default: () => 'now()' })
  appliedAt!: Date;

  @Column({ type: 'text', nullable: true })
  notes!: string | null;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
