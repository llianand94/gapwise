import { RequirementExtractor, VacancyText } from './requirement-extractor.js';

// canonical name -> spellings found in vacancy texts (lowercase)
const TECHNOLOGIES: Record<string, string[]> = {
  TypeScript: ['typescript', 'ts'],
  JavaScript: ['javascript', 'js', 'es6'],
  'Node.js': ['node.js', 'nodejs', 'node'],
  NestJS: ['nestjs', 'nest.js'],
  Express: ['express', 'express.js'],
  React: ['react', 'react.js', 'reactjs'],
  'Next.js': ['next.js', 'nextjs'],
  'Vue.js': ['vue', 'vue.js', 'vuejs'],
  Angular: ['angular'],
  Svelte: ['svelte'],
  'Tailwind CSS': ['tailwind', 'tailwindcss'],
  HTML: ['html', 'html5'],
  CSS: ['css', 'css3', 'sass', 'scss'],
  Redux: ['redux'],
  GraphQL: ['graphql'],
  'REST API': ['rest', 'restful', 'rest api'],
  gRPC: ['grpc'],
  PostgreSQL: ['postgresql', 'postgres'],
  MySQL: ['mysql'],
  MongoDB: ['mongodb', 'mongo'],
  Redis: ['redis'],
  SQL: ['sql'],
  TypeORM: ['typeorm'],
  Prisma: ['prisma'],
  RabbitMQ: ['rabbitmq'],
  Kafka: ['kafka'],
  Elasticsearch: ['elasticsearch'],
  Docker: ['docker'],
  Kubernetes: ['kubernetes', 'k8s'],
  Terraform: ['terraform'],
  AWS: ['aws'],
  GCP: ['gcp', 'google cloud'],
  Azure: ['azure'],
  'CI/CD': ['ci/cd', 'cicd'],
  'GitHub Actions': ['github actions'],
  Git: ['git'],
  Linux: ['linux'],
  Python: ['python'],
  Java: ['java'],
  Go: ['golang'],
  Rust: ['rust'],
  'C#': ['c#'],
  '.NET': ['.net'],
  'C++': ['c++'],
  PHP: ['php'],
  Ruby: ['ruby'],
  Kotlin: ['kotlin'],
  Swift: ['swift'],
  Jest: ['jest'],
  Vitest: ['vitest'],
  Playwright: ['playwright'],
  Cypress: ['cypress'],
  Agile: ['agile', 'scrum'],
  Microservices: ['microservices', 'microservice'],
};

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

const MATCHERS = Object.entries(TECHNOLOGIES).map(([name, aliases]) => ({
  name,
  // not glued to letters/digits or to + # (so "java" does not match "javascript", "c" not "c++")
  regex: new RegExp(`(?<![a-z0-9+#.])(?:${aliases.map(escape).join('|')})(?![a-z0-9+#])`, 'i'),
}));

export class DictionaryExtractor implements RequirementExtractor {
  readonly source = 'dictionary';

  extract({ title, description }: VacancyText): Promise<string[]> {
    const text = `${title}\n${description}`;
    return Promise.resolve(MATCHERS.filter((m) => m.regex.test(text)).map((m) => m.name));
  }
}
