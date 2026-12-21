import { ScreenWireframe } from './screen-wireframe';
import { getWireframe } from '@/lib/prd-wireframes';

export function PrdWireframe({ id }: { id: string }) {
  return <ScreenWireframe model={getWireframe(id)} />;
}
