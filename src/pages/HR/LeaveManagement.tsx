import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function HrLeaveManagement() {
  return <GenericCrudPage config={moduleConfigs.leaveManagement} />;
}
