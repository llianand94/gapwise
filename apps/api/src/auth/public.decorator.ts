import { SetMetadata } from '@nestjs/common';

export const IS_PUBLIC = 'isPublic';

/** Lets a route through without the API key (health checks). */
export const Public = () => SetMetadata(IS_PUBLIC, true);
