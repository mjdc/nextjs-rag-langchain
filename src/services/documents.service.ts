import { JSONLoader } from 'langchain/document_loaders/fs/json';
import type { Document } from '@langchain/core/documents';

const STATES_DATA_PATH = 'src/data/states.json';
const STATES_FIELDS = [
  '/state',
  '/code',
  '/nickname',
  '/website',
  '/admission_date',
  '/admission_number',
  '/capital_city',
  '/capital_url',
  '/population',
  '/population_rank',
  '/constitution_url',
  '/twitter_url',
];

let statesLoader: JSONLoader | null = null;

function getStatesLoader(): JSONLoader {
  if (!statesLoader) {
    statesLoader = new JSONLoader(STATES_DATA_PATH, STATES_FIELDS);
  }
  return statesLoader;
}

export async function loadStatesData(): Promise<Document[]> {
  const loader = getStatesLoader();
  return loader.load();
}
