import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function Classes() {
  return <GenericCrudPage config={moduleConfigs.classes} />;
}
