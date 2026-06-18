import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function Recruitment() {
  return <GenericCrudPage config={moduleConfigs.recruitment} />;
}
