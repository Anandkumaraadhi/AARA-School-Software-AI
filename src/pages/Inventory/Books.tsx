import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function Books() {
  return <GenericCrudPage config={moduleConfigs.booksInventory} />;
}
