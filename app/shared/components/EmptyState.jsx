import {
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { tw } from '../utils/tailwind';

export const EmptyState = ({
  icon = '📭',
  title = 'Nothing here',
  description = 'Try checking back later',
  action,
  style,
}) => {
  return (
    <View style={[tw('items-center justify-center py-16 px-6'), style]}>
      <View style={tw(
        'w-24 h-24 rounded-full bg-neutral-100',
        'items-center justify-center mb-6'
      )}>
        <Text style={tw('text-4xl')}>{icon}</Text>
      </View>
      
      <Text style={tw('text-2xl font-bold text-neutral-900 mb-2')}>
        {title}
      </Text>
      
      <Text style={tw('text-neutral-500 text-center mb-8 max-w-[280px]')}>
        {description}
      </Text>
      
      {action && (
        <TouchableOpacity
          onPress={action.onPress}
          style={tw('bg-primary-600 px-6 py-3 rounded-full')}
        >
          <Text style={tw('text-white font-semibold')}>
            {action.label}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );
};