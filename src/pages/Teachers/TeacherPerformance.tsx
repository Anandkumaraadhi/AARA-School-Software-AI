import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function TeacherPerformance() {
  return <GenericCrudPage config={moduleConfigs.teacherPerformance} />;
}
