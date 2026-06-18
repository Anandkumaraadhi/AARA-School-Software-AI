import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function StudentAttendance() {
  return <GenericCrudPage config={moduleConfigs.studentAttendance} />;
}
