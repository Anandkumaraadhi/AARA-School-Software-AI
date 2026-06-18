import GenericCrudPage from '../../components/ui/GenericCrudPage';
import { moduleConfigs } from '../../config/crudConfigs';

export default function Payroll() {
  return <GenericCrudPage config={moduleConfigs.payroll} />;
}
