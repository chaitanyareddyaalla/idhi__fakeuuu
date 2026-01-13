export const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(' ');
};

export const formatTime = (time: string): string => {
  if (!time) return '';
  const [hours, minutes] = time.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour.toString().padStart(2, '0')}:${minutes} ${ampm}`;
};

export const getDelayColor = (status: 'on-time' | 'delayed' | 'cancelled' | string) => {
  switch (status) {
    case 'on-time':
      return 'text-green-600 bg-green-50';
    case 'delayed':
      return 'text-orange-600 bg-orange-50';
    case 'cancelled':
      return 'text-red-600 bg-red-50';
    default:
      return 'text-gray-600 bg-gray-50';
  }
};

export const getDelayLabel = (status: 'on-time' | 'delayed' | 'cancelled' | string, delayMinutes?: number) => {
  if (status === 'on-time') return 'On Time';
  if (status === 'delayed' && delayMinutes) return `Delayed ${delayMinutes}m`;
  if (status === 'cancelled') return 'Cancelled';
  return status;
};

export const getCategoryIcon = (category: string) => {
  const iconMap: Record<string, string> = {
    landmark: '🏛️',
    museum: '🏛️',
    park: '🌳',
    temple: '🛕',
    shopping: '🛍️',
    restaurant: '🍽️',
    hospital: '🏥',
    school: '🎓'
  };
  return iconMap[category.toLowerCase()] || '📍';
};
