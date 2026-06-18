import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function FeeCollection() {
  return <GenericCrudPage config={moduleConfigs.feeCollection} />;
}
