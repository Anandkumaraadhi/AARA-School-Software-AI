import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function TeacherAttendance() {
  return <GenericCrudPage config={moduleConfigs.teacherAttendance} />;
}
