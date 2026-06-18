import PlaceholderPage from '../PlaceholderPage';
import { MapPin } from 'lucide-react';

export default function Gps() {
  return (
    <PlaceholderPage 
      title="GPS Attendance" 
      subtitle="Location-based attendance tracking" 
      icon={MapPin} 
    />
  );
}
