import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function StudentDirectory() {
  return <GenericCrudPage config={moduleConfigs.studentDirectory} />;
}
