import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function LibraryBooks() {
  return <GenericCrudPage config={moduleConfigs.libraryBooks} />;
}
