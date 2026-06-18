import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function Employees() {
  return <GenericCrudPage config={moduleConfigs.employees} />;
}
