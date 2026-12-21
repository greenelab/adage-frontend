import { wrap } from 'comlink';

// Share one dedicated worker for calculation requests throughout the session.
let math;
export default function worker() {
  if (!math)
    math = wrap(new Worker(new URL('./math.worker.js', import.meta.url)));
  return math;
}
