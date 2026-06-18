import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function LabEquipment() {
  return <GenericCrudPage config={moduleConfigs.labEquipment} />;
}
