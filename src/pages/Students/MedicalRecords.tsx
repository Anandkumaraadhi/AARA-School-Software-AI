import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function MedicalRecords() {
  return <GenericCrudPage config={moduleConfigs.medicalRecords} />;
}
