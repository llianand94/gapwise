import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LlmCall } from './llm-call.entity.js';
import { LlmQuota } from './llm-quota.service.js';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([LlmCall])],
  providers: [LlmQuota],
  exports: [LlmQuota],
})
export class LlmModule {}
