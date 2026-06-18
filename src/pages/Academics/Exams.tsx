import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function Exams() {
  return <GenericCrudPage config={moduleConfigs.exams} />;
}
