import { logEvent } from '@/server/events/eventLogger.js';

/**
 * Demo function: trả về 1 "graph" giả lập (PLO-PI-CLO) để bạn nối Cytoscape sau.
 * Khi làm thật: lấy từ Supabase (PLO, PI, CLO, mapping edges).
 */
export async function getCurriculumGraphDemo() {
  await logEvent('CURRICULUM_GRAPH_VIEWED', { demo: true });

  return {
    nodes: [
      { id: 'PLO_1', label: 'PLO 1' },
      { id: 'PI_1', label: 'PI 1' },
      { id: 'CLO_1', label: 'CLO 1' }
    ],
    edges: [
      { from: 'PLO_1', to: 'PI_1', type: 'maps_to' },
      { from: 'PI_1', to: 'CLO_1', type: 'maps_to' }
    ]
  };
}
