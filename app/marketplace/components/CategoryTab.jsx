import {
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import tw from '../../shared/utils/tailwind';

const categories = [
  { id: 'all', label: 'All', icon: '🔥', color: 'bg-primary-600' },
  { id: 'sport', label: 'Sport Bikes', icon: '🏍️', color: 'bg-red-500' },
  { id: 'cruiser', label: 'Cruisers', icon: '🛵', color: 'bg-blue-500' },
  { id: 'offroad', label: 'Off-Road', icon: '🚵', color: 'bg-green-500' },
  { id: 'electric', label: 'Electric', icon: '⚡', color: 'bg-purple-500' },
  { id: 'vintage', label: 'Vintage', icon: '🕰️', color: 'bg-amber-600' },
  { id: 'gear', label: 'Gear', icon: '🛡️', color: 'bg-indigo-500' },
  { id: 'parts', label: 'Parts', icon: '🔧', color: 'bg-gray-600' },
  { id: 'services', label: 'Services', icon: '🔩', color: 'bg-cyan-500' },
];

export const CategoryTabs = ({ selected, onSelect }) => {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={tw('pb-2')}
    >
      <View style={tw('flex-row space-x-3 px-4')}>
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            isSelected={selected === category.id}
            onPress={() => onSelect(category.id)}
          />
        ))}
      </View>
    </ScrollView>
  );
};

export const CategoryCard = ({ category, isSelected, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      style={tw(
        'items-center justify-center px-4 py-3 rounded-2xl',
        'min-w-[80px]',
        isSelected 
          ? `${category.color} shadow-lg shadow-primary-200/50`
          : 'bg-white border border-neutral-200'
      )}
    >
      <View style={tw(
        'w-12 h-12 rounded-full items-center justify-center mb-2',
        isSelected 
          ? 'bg-white/20' 
          : 'bg-neutral-100'
      )}>
        <Text style={tw(
          'text-2xl',
          isSelected ? 'text-white' : 'text-neutral-600'
        )}>
          {category.icon}
        </Text>
      </View>
      
      <Text
        numberOfLines={1}
        style={tw(
          'text-xs font-semibold text-center',
          isSelected ? 'text-white' : 'text-neutral-700'
        )}
      >
        {category.label}
      </Text>
    </TouchableOpacity>
  );
};

export default CategoryTabs;