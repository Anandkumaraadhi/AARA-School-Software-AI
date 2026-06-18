import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function LeaveManagement() {
  return <GenericCrudPage config={moduleConfigs.leaveManagement} />;
}
