import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function TeacherDirectory() {
  return <GenericCrudPage config={moduleConfigs.teacherDirectory} />;
}
