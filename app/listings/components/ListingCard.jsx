import { useRouter } from 'expo-router';
import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import tw from '../../shared/utils/tailwind';

export const ListingCard = ({ listing, onPress }) => {
  const router = useRouter();
  
  const handlePress = () => {
    if (onPress) {
      onPress(listing.id);
    } else {
      router.push(`/listing/details/${listing.id}`);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.9}
      style={tw(
        'bg-white rounded-3xl mb-4 overflow-hidden',
        'shadow-sm border border-neutral-100'
      )}
    >
      {/* Image */}
      <View style={tw('relative')}>
        <Image
          source={{ uri: listing.images[0] || 'https://via.placeholder.com/300' }}
          style={tw('w-full h-48')}
          resizeMode="cover"
        />
        
        {/* Favorite Button */}
        <TouchableOpacity
          style={tw(
            'absolute top-3 right-3 w-10 h-10',
            'bg-white/90 rounded-full items-center justify-center'
          )}
          onPress={(e) => {
            e.stopPropagation();
            console.log('Favorite', listing.id);
          }}
        >
          <Text style={tw('text-xl')}>🤍</Text>
        </TouchableOpacity>
        
        {/* Category Badge */}
        <View style={tw(
          'absolute bottom-3 left-3 px-3 py-1',
          'bg-primary-600 rounded-full'
        )}>
          <Text style={tw('text-white text-xs font-medium')}>
            {listing.category}
          </Text>
        </View>
      </View>

      {/* Content */}
      <View style={tw('p-4')}>
        <View style={tw('flex-row justify-between items-start mb-2')}>
          <Text style={tw('text-lg font-bold text-neutral-900 flex-1 mr-2')}>
            {listing.title}
          </Text>
          <Text style={tw('text-xl font-bold text-primary-600')}>
            ${listing.price}/day
          </Text>
        </View>
        
        <Text style={tw('text-neutral-500 text-sm mb-3')} numberOfLines={2}>
          {listing.description}
        </Text>
        
        {/* Stats */}
        <View style={tw('flex-row items-center justify-between')}>
          <View style={tw('flex-row items-center')}>
            <View style={tw('flex-row items-center mr-4')}>
              <Text style={tw('text-yellow-500 mr-1')}>⭐</Text>
              <Text style={tw('font-semibold text-neutral-700')}>
                {listing.rating || 'New'}
              </Text>
            </View>
            
            <View style={tw('flex-row items-center')}>
              <Text style={tw('text-neutral-400 mr-1')}>📍</Text>
              <Text style={tw('text-neutral-500 text-sm')}>
                {listing.distance || 'Nearby'}
              </Text>
            </View>
          </View>
          
          <View style={tw('flex-row items-center')}>
            <Text style={tw('text-neutral-400 text-sm')}>
              {listing.location}
            </Text>
          </View>
        </View>
        
        {/* Seller Info */}
        <View style={tw('flex-row items-center mt-4 pt-4 border-t border-neutral-100')}>
          <Image
            source={{ uri: listing.seller?.photoURL || 'https://via.placeholder.com/40' }}
            style={tw('w-8 h-8 rounded-full mr-2')}
          />
          <Text style={tw('text-neutral-700 font-medium')}>
            {listing.seller?.displayName}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};