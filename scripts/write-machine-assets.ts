import { writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import {
  buildSchemaGraph,
  buildEntityJson,
  buildFactsJson,
  buildFactsNdjson,
  buildLlmsTxt,
  buildAgentsTxt,
} from '../src/schema/buildGraph';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');

writeFileSync(join(dist, 'schema.jsonld'), JSON.stringify(buildSchemaGraph(), null, 2));
writeFileSync(join(dist, 'entity.json'), JSON.stringify(buildEntityJson(), null, 2));
writeFileSync(join(dist, 'facts.json'), JSON.stringify(buildFactsJson(), null, 2));
writeFileSync(join(dist, 'facts.ndjson'), buildFactsNdjson());
writeFileSync(join(dist, 'llms.txt'), buildLlmsTxt());
writeFileSync(join(dist, 'agents.txt'), buildAgentsTxt());

console.log('Machine-readable assets written to dist/');
