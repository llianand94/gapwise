import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProfileFact } from './profile-fact.entity.js';
import { ProfileFactsController } from './profile-facts.controller.js';
import { ProfileFactsService } from './profile-facts.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([ProfileFact])],
  controllers: [ProfileFactsController],
  providers: [ProfileFactsService],
})
export class ProfileFactsModule {}
