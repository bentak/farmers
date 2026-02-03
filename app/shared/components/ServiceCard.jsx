import { LinearGradient } from 'expo-linear-gradient';
import {
    Dimensions,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { tw } from '../utils/tailwind';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 48) / 2; // 2 cards per row with padding

const services = [
  {
    id: 'rent',
    title: 'Rent a Bike',
    description: 'Daily & weekly rentals',
    icon: '🏍️',
    gradient: ['#3B82F6', '#2563EB'],
    action: 'Browse',
    stats: '500+ bikes',
  },
  {
    id: 'buy',
    title: 'Buy Gear',
    description: 'Helmets, jackets & more',
    icon: '🛡️',
    gradient: ['#10B981', '#059669'],
    action: 'Shop',
    stats: '200+ items',
  },
  {
    id: 'repair',
    title: 'Repair Services',
    description: 'Trusted mechanics',
    icon: '🔧',
    gradient: ['#F59E0B', '#D97706'],
    action: 'Book',
    stats: '50+ shops',
  },
  {
    id: 'community',
    title: 'Group Rides',
    description: 'Join local riders',
    icon: '👥',
    gradient: ['#8B5CF6', '#7C3AED'],
    action: 'Explore',
    stats: '100+ events',
  },
  {
    id: 'learn',
    title: 'Riding Lessons',
    description: 'Beginner to advanced',
    icon: '🎓',
    gradient: ['#EC4899', '#DB2777'],
    action: 'Learn',
    stats: 'Certified instructors',
  },
  {
    id: 'insurance',
    title: 'Bike Insurance',
    description: 'Full coverage plans',
    icon: '📄',
    gradient: ['#6366F1', '#4F46E5'],
    action: 'Quote',
    stats: 'Best rates',
  },
];

export const ServiceGrid = ({ onServicePress }) => {
  return (
    <View style={tw('px-4')}>
      <View style={tw('flex-row justify-between items-center mb-4')}>
        <Text style={tw('text-2xl font-bold text-neutral-900')}>
          Services
        </Text>
        <TouchableOpacity>
          <Text style={tw('text-primary-600 font-semibold')}>
            View all
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={tw('flex-row flex-wrap justify-between')}>
        {services.map((service) => (
          <ServiceCard
            key={service.id}
            service={service}
            onPress={() => onServicePress?.(service.id)}
            style={tw('mb-4')}
          />
        ))}
      </View>
    </View>
  );
};

export const ServiceCard = ({ service, onPress, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[
        tw(
          'rounded-3xl overflow-hidden',
          'shadow-lg shadow-neutral-300/50'
        ),
        { width: CARD_WIDTH },
        style,
      ]}
    >
      <LinearGradient
        colors={service.gradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={tw('p-4')}
      >
        {/* Icon */}
        <View style={tw(
          'w-14 h-14 rounded-2xl bg-white/20',
          'items-center justify-center mb-3'
        )}>
          <Text style={tw('text-2xl')}>{service.icon}</Text>
        </View>
        
        {/* Title & Description */}
        <Text style={tw(
          'text-lg font-bold text-white mb-1'
        )}>
          {service.title}
        </Text>
        
        <Text style={tw(
          'text-sm text-white/90 mb-3'
        )}>
          {service.description}
        </Text>
        
        {/* Stats & Action */}
        <View style={tw(
          'flex-row justify-between items-center',
          'pt-3 border-t border-white/20'
        )}>
          <Text style={tw('text-xs text-white/80')}>
            {service.stats}
          </Text>
          
          <View style={tw(
            'bg-white px-3 py-1 rounded-full'
          )}>
            <Text style={tw(
              'text-xs font-bold',
              `text-[${service.gradient[0]}]`
            )}>
              {service.action}
            </Text>
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );
};

// Alternative minimalist design
export const ServiceCardMinimal = ({ service, onPress, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[
        tw(
          'bg-white rounded-2xl p-4',
          'border border-neutral-100',
          'shadow-sm'
        ),
        { width: CARD_WIDTH },
        style,
      ]}
    >
      {/* Icon Container */}
      <View style={tw(
        'w-12 h-12 rounded-xl',
        `bg-[${service.gradient[0]}]/10`,
        'items-center justify-center mb-3'
      )}>
        <Text style={tw('text-2xl')}>
          {service.icon}
        </Text>
      </View>
      
      {/* Title */}
      <Text style={tw(
        'font-bold text-neutral-900 mb-1'
      )}>
        {service.title}
      </Text>
      
      {/* Description */}
      <Text style={tw(
        'text-sm text-neutral-500 mb-3'
      )} numberOfLines={2}>
        {service.description}
      </Text>
      
      {/* Stats */}
      <Text style={tw(
        'text-xs text-primary-600 font-medium'
      )}>
        {service.stats}
      </Text>
    </TouchableOpacity>
  );
};

// Horizontal scroll version
export const ServiceCarousel = ({ onServicePress }) => {
  return (
    <View style={tw('mb-6')}>
      <View style={tw('px-4 mb-4')}>
        <Text style={tw('text-2xl font-bold text-neutral-900')}>
          Quick Services
        </Text>
      </View>
      
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={tw('px-4')}
      >
        {services.map((service) => (
          <ServiceCardHorizontal
            key={service.id}
            service={service}
            onPress={() => onServicePress?.(service.id)}
            style={tw('mr-3')}
          />
        ))}
      </ScrollView>
    </View>
  );
};

export const ServiceCardHorizontal = ({ service, onPress, style }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.9}
      style={[
        tw(
          'bg-white rounded-2xl p-4 flex-row items-center',
          'border border-neutral-100',
          'shadow-sm',
          'min-w-[280px]'
        ),
        style,
      ]}
    >
      {/* Icon */}
      <View style={tw(
        'w-14 h-14 rounded-xl',
        `bg-[${service.gradient[0]}]/10`,
        'items-center justify-center mr-4'
      )}>
        <Text style={tw('text-2xl')}>
          {service.icon}
        </Text>
      </View>
      
      {/* Content */}
      <View style={tw('flex-1')}>
        <Text style={tw(
          'font-bold text-neutral-900 mb-1'
        )}>
          {service.title}
        </Text>
        
        <Text style={tw(
          'text-sm text-neutral-500 mb-2'
        )}>
          {service.description}
        </Text>
        
        <View style={tw('flex-row justify-between items-center')}>
          <Text style={tw(
            'text-xs text-primary-600 font-medium'
          )}>
            {service.stats}
          </Text>
          
          <View style={tw(
            'bg-primary-50 px-3 py-1 rounded-full'
          )}>
            <Text style={tw(
              'text-xs font-bold text-primary-600'
            )}>
              {service.action}
            </Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};