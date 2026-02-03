import { Image, Text, TouchableOpacity, View } from 'react-native';
import { tw } from '../utils/tailwind';

export const Card = ({ children, style, onPress, ...props }) => {
  const CardComponent = onPress ? TouchableOpacity : View;
  
  return (
    <CardComponent
      onPress={onPress}
      style={[
        tw('bg-white rounded-3xl p-4 shadow-md'),
        style
      ]}
      {...props}
    >
      {children}
    </CardComponent>
  );
};

export const ListingCard = ({ item, onPress }) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      style={tw('bg-white rounded-3xl shadow-lg mb-4 overflow-hidden')}
    >
      <Image
        source={{ uri: item.image }}
        style={tw('w-full h-48')}
        resizeMode="cover"
      />
      <View style={tw('p-4')}>
        <View style={tw('flex-row justify-between items-start mb-2')}>
          <Text style={tw('text-lg font-bold text-neutral-900 flex-1 mr-2')}>
            {item.title}
          </Text>
          <Text style={tw('text-xl font-bold text-primary')}>
            ${item.price}/day
          </Text>
        </View>
        
        <Text style={tw('text-neutral-500 text-sm mb-3')}>
          {item.description}
        </Text>
        
        <View style={tw('flex-row items-center')}>
          <View style={tw('flex-row items-center mr-4')}>
            <Text style={tw('text-neutral-400 mr-1')}>⭐</Text>
            <Text style={tw('font-semibold text-neutral-700')}>
              {item.rating}
            </Text>
          </View>
          <Text style={tw('text-neutral-400')}>•</Text>
          <Text style={tw('text-neutral-500 ml-4')}>
            {item.distance} miles away
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};