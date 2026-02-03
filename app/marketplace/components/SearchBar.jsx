import {
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import tw from '../../shared/utils/tailwind';

export const SearchBar = ({ 
  value, 
  onChangeText, 
  onFilterPress,
  placeholder = "Search bikes, gear, services..." 
}) => {
  return (
    <View style={tw('flex-row items-center')}>
      <View style={tw('flex-1 relative')}>
        <TextInput
          placeholder={placeholder}
          value={value}
          onChangeText={onChangeText}
          placeholderTextColor="#9CA3AF"
          style={tw(
            'bg-neutral-100 pl-12 pr-4 py-3 rounded-xl',
            'text-base text-neutral-900'
          )}
        />
        <Text style={tw('absolute left-4 top-3.5 text-neutral-500')}>
          🔍
        </Text>
      </View>
      
      <TouchableOpacity
        onPress={onFilterPress}
        style={tw(
          'ml-3 w-12 h-12 bg-white border border-neutral-200',
          'rounded-xl items-center justify-center'
        )}
      >
        <Text style={tw('text-xl')}>⚙️</Text>
      </TouchableOpacity>
    </View>
  );
};