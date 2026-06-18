import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function AcademicHistory() {
  return <GenericCrudPage config={moduleConfigs.academicHistory} />;
}
