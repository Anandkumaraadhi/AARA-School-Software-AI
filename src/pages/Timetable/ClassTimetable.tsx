import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function ClassTimetable() {
  return <GenericCrudPage config={moduleConfigs.classTimetable} />;
}
