import { getCurriculumGraphDemo } from '@/modules/curriculum/curriculum.service.js';

export async function GET() {
  const data = await getCurriculumGraphDemo();
  return Response.json(data);
}
