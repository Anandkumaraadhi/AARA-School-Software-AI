import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function Admissions() {
  return <GenericCrudPage config={moduleConfigs.admissions} />;
}
